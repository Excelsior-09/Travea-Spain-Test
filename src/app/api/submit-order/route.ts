import { NextRequest, NextResponse } from 'next/server';
import { getBundleById, MARKETS, Market, ColorId, BundleId, PRODUCT_SPEC, formatPrice } from '@/lib/config';
import { validatePhone, normalizePhone, validatePostalCode, generateOrderRef, getOrderTimestamp } from '@/lib/utils';
import { sendTelegramOrderNotification } from '@/lib/telegram';
import { findOrderByIdempotencyKey, saveOrderRecord, StoredOrderRecord } from '@/lib/orders';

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

export async function POST(req: NextRequest) {
  try {
    let body: OrderRequestBody;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid request body.' }, { status: 400 });
    }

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

    // 5. Idempotency check across memory + persisted order store
    const cleanKey =
      typeof idempotencyKey === 'string' && idempotencyKey.trim()
        ? idempotencyKey.trim()
        : undefined;

    if (cleanKey) {
      const existingOrder = await findOrderByIdempotencyKey(cleanKey);
      if (existingOrder) {
        // If notification is still pending, safely retry delivery without creating a duplicate order
        if (existingOrder.notificationStatus === 'pending') {
          const retryResult = await sendTelegramOrderNotification({
            orderRef: existingOrder.orderRef,
            market: existingOrder.market,
            bundle,
            colors: existingOrder.colors,
            customer: existingOrder.customer,
            orderDate: existingOrder.orderDate,
          });

          existingOrder.retryCount += 1;
          if (retryResult.success) {
            existingOrder.notificationStatus = 'sent';
            existingOrder.notifiedAt = new Date().toISOString();
          } else {
            existingOrder.notificationStatus = retryResult.retryable ? 'pending' : 'failed';
          }
          await saveOrderRecord(existingOrder);
        }

        return NextResponse.json({
          success: true,
          orderRef: existingOrder.orderRef,
          market: existingOrder.market,
          bundle: {
            id: bundle.id,
            label: bundle.label[market],
            quantity: bundle.quantity,
            price: bundle.price,
          },
          colors: existingOrder.colors,
          total: formatPrice(existingOrder.totalAmount),
        });
      }
    }

    // 6. Create and persist the order FIRST (decoupled from Telegram notification)
    const orderRef = generateOrderRef(market);
    const orderDate = getOrderTimestamp(market);
    const normalizedPhone = normalizePhone(customer.phone, market);
    const unitPrice = Number((bundle.price / bundle.quantity).toFixed(2));
    const totalAmount = Number((bundle.price + bundle.shipping).toFixed(2));
    const marketInfo = MARKETS[market];

    const orderRecord: StoredOrderRecord = {
      orderRef,
      idempotencyKey: cleanKey,
      market,
      productName: PRODUCT_SPEC.name,
      bundleId: bundle.id,
      bundleLabel: bundle.label[market],
      quantity: bundle.quantity,
      colors,
      unitPrice,
      bundlePrice: bundle.price,
      discount: bundle.savingsNum,
      shipping: bundle.shipping,
      totalAmount,
      currency: marketInfo.currency,
      paymentMethod: market === 'es' ? 'Pago contra reembolso (COD)' : 'Pagamento à cobrança (COD)',
      customer: {
        fullName: customer.fullName.trim(),
        phone: normalizedPhone,
        address: customer.address.trim(),
        city: customer.city.trim(),
        postalCode: customer.postalCode.trim(),
        notes: customer.notes?.trim() || undefined,
      },
      status: 'new',
      notificationStatus: 'pending',
      retryCount: 0,
      orderDate,
      createdAt: new Date().toISOString(),
    };

    const isSaved = await saveOrderRecord(orderRecord);
    if (!isSaved) {
      return NextResponse.json(
        {
          success: false,
          error:
            market === 'es'
              ? 'No hemos podido guardar tu pedido en este momento. Por favor, inténtalo de nuevo.'
              : 'Não foi possível guardar a sua encomenda neste momento. Por favor, tente novamente.',
        },
        { status: 500 }
      );
    }

    // 7. Trigger Telegram notification — failure MUST NOT fail a saved customer order
    const telegramResult = await sendTelegramOrderNotification({
      orderRef: orderRecord.orderRef,
      market: orderRecord.market,
      bundle,
      colors: orderRecord.colors,
      customer: orderRecord.customer,
      orderDate: orderRecord.orderDate,
    });

    if (telegramResult.success) {
      orderRecord.notificationStatus = 'sent';
      orderRecord.notifiedAt = new Date().toISOString();
    } else {
      orderRecord.notificationStatus = telegramResult.retryable ? 'pending' : 'failed';
      orderRecord.retryCount += 1;
    }
    await saveOrderRecord(orderRecord);

    // 8. Return confirmation to customer once order is safely saved
    return NextResponse.json({
      success: true,
      orderRef: orderRecord.orderRef,
      market: orderRecord.market,
      bundle: {
        id: bundle.id,
        label: bundle.label[market],
        quantity: bundle.quantity,
        price: bundle.price,
      },
      colors: orderRecord.colors,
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
