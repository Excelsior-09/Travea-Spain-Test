import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { getBundleById, Market, ColorId, BundleId, formatPrice } from '@/lib/config';
import { validatePhone, normalizePhone, validatePostalCode, generateOrderRef, getOrderTimestamp } from '@/lib/utils';
import { sendTelegramOrderNotification } from '@/lib/telegram';
import { getSupabaseAdmin } from '@/lib/supabase';

interface OrderRequestBody {
  market: Market;
  bundleId: BundleId;
  colors: ColorId[];
  customer: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  idempotencyKey?: string;
}

type NotificationStatus = 'pending' | 'sent' | 'failed';

interface StoredOrderRecord {
  orderRef: string;
  idempotencyKey?: string;
  market: Market;
  bundleId: BundleId;
  quantity: number;
  totalAmount: number;
  colors: ColorId[];
  status: 'new';
  notificationStatus: NotificationStatus;
  createdAt: string;
}

// In-memory idempotency & delivery state cache (with file-backed persistence fallback)
const orderCache = new Map<string, StoredOrderRecord>();
const ORDER_LOG_PATH = path.join(process.cwd(), '.travea-orders.json');

async function persistOrderRecord(record: StoredOrderRecord): Promise<void> {
  // 1. Optional Supabase persistence if configured
  try {
    const supabaseAdmin = getSupabaseAdmin();
    if (supabaseAdmin) {
      await supabaseAdmin.from('orders').upsert(
        {
          order_ref: record.orderRef,
          idempotency_key: record.idempotencyKey || null,
          market: record.market,
          bundle_id: record.bundleId,
          quantity: record.quantity,
          total_amount: record.totalAmount,
          colors: record.colors,
          status: record.status,
          notification_status: record.notificationStatus,
          created_at: record.createdAt,
        },
        { onConflict: 'order_ref' }
      );
    }
  } catch {
    // Continue with local fallback if Supabase table is unavailable
  }

  // 2. Local server-side file record (gitignored)
  try {
    let existing: StoredOrderRecord[] = [];
    try {
      const raw = await fs.readFile(ORDER_LOG_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    const idx = existing.findIndex((o) => o.orderRef === record.orderRef);
    if (idx >= 0) {
      existing[idx] = record;
    } else {
      existing.push(record);
    }
    await fs.writeFile(ORDER_LOG_PATH, JSON.stringify(existing.slice(-500), null, 2), 'utf-8');
  } catch {
    // Non-fatal in read-only environments
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: OrderRequestBody = await req.json();
    const { market, bundleId, colors, customer, idempotencyKey } = body;

    // 1. Validate Market
    if (market !== 'es' && market !== 'pt') {
      return NextResponse.json({ success: false, error: 'Invalid market specified.' }, { status: 400 });
    }

    // 2. Validate Customer Fields
    if (!customer?.fullName?.trim() || customer.fullName.trim().length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: market === 'es' ? 'El nombre completo es obligatorio.' : 'O nome completo é obrigatório.',
        },
        { status: 400 }
      );
    }
    if (!customer?.phone?.trim() || !validatePhone(customer.phone, market)) {
      return NextResponse.json(
        {
          success: false,
          error:
            market === 'es'
              ? 'Número de teléfono de España no válido (9 dígitos).'
              : 'Número de telefone de Portugal inválido (9 dígitos).',
        },
        { status: 400 }
      );
    }
    if (!customer?.address?.trim() || customer.address.trim().length < 5) {
      return NextResponse.json(
        {
          success: false,
          error: market === 'es' ? 'La dirección de entrega es obligatoria.' : 'A morada de entrega é obrigatória.',
        },
        { status: 400 }
      );
    }
    if (!customer?.city?.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: market === 'es' ? 'La ciudad es obligatoria.' : 'A cidade é obrigatória.',
        },
        { status: 400 }
      );
    }
    if (!customer?.postalCode?.trim() || !validatePostalCode(customer.postalCode, market)) {
      return NextResponse.json(
        {
          success: false,
          error:
            market === 'es'
              ? 'Código postal no válido (5 dígitos).'
              : 'Código postal inválido (ex: 1000-001).',
        },
        { status: 400 }
      );
    }

    // 3. Validate Bundle Offer from trusted server configuration
    const bundle = getBundleById(bundleId);
    if (!bundle) {
      return NextResponse.json({ success: false, error: 'Invalid bundle selected.' }, { status: 400 });
    }

    // 4. Validate Colors match exact bundle quantity and valid color IDs
    const validColors =
      Array.isArray(colors) &&
      colors.length === bundle.quantity &&
      colors.every((c) => c === 'white' || c === 'green');

    if (!validColors) {
      return NextResponse.json(
        {
          success: false,
          error:
            market === 'es'
              ? 'Selecciona un color válido para cada botella.'
              : 'Selecione uma cor válida para cada garrafa.',
        },
        { status: 400 }
      );
    }

    // 5. Idempotency check
    const cleanKey = typeof idempotencyKey === 'string' && idempotencyKey.trim() ? idempotencyKey.trim() : undefined;
    if (cleanKey && orderCache.has(cleanKey)) {
      const existing = orderCache.get(cleanKey)!;
      if (existing.notificationStatus === 'sent') {
        return NextResponse.json({
          success: true,
          orderRef: existing.orderRef,
          market: existing.market,
          bundle: {
            id: bundle.id,
            label: bundle.label[market],
            quantity: bundle.quantity,
            price: bundle.price,
          },
          colors: existing.colors,
          total: formatPrice(existing.totalAmount),
        });
      }
    }

    // 6. Server-side order creation (separated from notification delivery)
    const existingPending = cleanKey ? orderCache.get(cleanKey) : undefined;
    const orderRef = existingPending ? existingPending.orderRef : generateOrderRef(market);
    const orderDate = getOrderTimestamp(market);
    const normalizedPhone = normalizePhone(customer.phone, market);
    const totalAmount = bundle.price + bundle.shipping;

    const orderRecord: StoredOrderRecord = {
      orderRef,
      idempotencyKey: cleanKey,
      market,
      bundleId: bundle.id,
      quantity: bundle.quantity,
      totalAmount,
      colors,
      status: 'new',
      notificationStatus: 'pending',
      createdAt: new Date().toISOString(),
    };

    if (cleanKey) {
      orderCache.set(cleanKey, orderRecord);
    }
    await persistOrderRecord(orderRecord);

    // 7. Deliver Telegram notification from protected server-side endpoint
    const telegramResult = await sendTelegramOrderNotification({
      orderRef,
      market,
      bundle,
      colors,
      customer: {
        fullName: customer.fullName.trim(),
        phone: normalizedPhone,
        address: customer.address.trim(),
        city: customer.city.trim(),
        postalCode: customer.postalCode.trim(),
        notes: customer.notes?.trim() || undefined,
      },
      orderDate,
    });

    if (!telegramResult.success) {
      orderRecord.notificationStatus = telegramResult.retryable ? 'pending' : 'failed';
      if (cleanKey) {
        orderCache.set(cleanKey, orderRecord);
      }
      await persistOrderRecord(orderRecord);

      return NextResponse.json(
        {
          success: false,
          error:
            market === 'es'
              ? 'No hemos podido confirmar tu pedido en este momento. Por favor, inténtalo de nuevo en unos segundos.'
              : 'Não foi possível confirmar a sua encomenda neste momento. Por favor, tente novamente dentro de alguns segundos.',
        },
        { status: 502 }
      );
    }

    // 8. Mark notification as sent only after Telegram confirms ok: true
    orderRecord.notificationStatus = 'sent';
    if (cleanKey) {
      orderCache.set(cleanKey, orderRecord);
    }
    await persistOrderRecord(orderRecord);

    return NextResponse.json({
      success: true,
      orderRef,
      market,
      bundle: {
        id: bundle.id,
        label: bundle.label[market],
        quantity: bundle.quantity,
        price: bundle.price,
      },
      colors,
      total: formatPrice(totalAmount),
    });
  } catch {
    console.error('[Travéa] Order submission error.');
    return NextResponse.json(
      {
        success: false,
        error: 'An internal error occurred while processing your order.',
      },
      { status: 500 }
    );
  }
}
