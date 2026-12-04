import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';
import { BundleId, ColorId, Market } from './config';
import { getSupabaseAdmin } from './supabase';

export type NotificationStatus = 'pending' | 'sent' | 'failed';

export interface StoredOrderRecord {
  orderRef: string;
  idempotencyKey?: string;
  market: Market;
  productName: string;
  bundleId: BundleId;
  bundleLabel: string;
  quantity: number;
  colors: ColorId[];
  unitPrice: number;
  bundlePrice: number;
  discount: number;
  shipping: number;
  totalAmount: number;
  currency: string;
  paymentMethod: string;
  customer: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  status: 'new';
  notificationStatus: NotificationStatus;
  retryCount: number;
  orderDate: string;
  createdAt: string;
  notifiedAt?: string;
}

const memoryOrders = new Map<string, StoredOrderRecord>();
const memoryIdempotency = new Map<string, string>();

const PRIMARY_ORDER_LOG_PATH = path.join(process.cwd(), '.travea-orders.json');
const FALLBACK_ORDER_LOG_PATH = path.join(os.tmpdir(), 'travea-orders.json');

async function readLocalOrders(): Promise<StoredOrderRecord[]> {
  for (const filePath of [PRIMARY_ORDER_LOG_PATH, FALLBACK_ORDER_LOG_PATH]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed as StoredOrderRecord[];
      }
    } catch {
      // Try next path
    }
  }
  return [];
}

async function writeLocalOrders(records: StoredOrderRecord[]): Promise<boolean> {
  const payload = JSON.stringify(records.slice(-500), null, 2);
  for (const filePath of [PRIMARY_ORDER_LOG_PATH, FALLBACK_ORDER_LOG_PATH]) {
    try {
      await fs.writeFile(/*turbopackIgnore: true*/ filePath, payload, 'utf-8');
      return true;
    } catch {
      // Fall back to os.tmpdir() on read-only serverless filesystems
    }
  }
  return false;
}

export async function findOrderByIdempotencyKey(
  idempotencyKey: string
): Promise<StoredOrderRecord | null> {
  const cachedRef = memoryIdempotency.get(idempotencyKey);
  if (cachedRef && memoryOrders.has(cachedRef)) {
    return memoryOrders.get(cachedRef)!;
  }

  try {
    const supabaseAdmin = getSupabaseAdmin();
    if (supabaseAdmin) {
      const { data } = await supabaseAdmin
        .from('orders')
        .select('*')
        .eq('idempotency_key', idempotencyKey)
        .maybeSingle();

      if (data && data.order_ref) {
        return {
          orderRef: data.order_ref,
          idempotencyKey: data.idempotency_key || undefined,
          market: data.market,
          productName: data.product_name || 'Travéa 4-in-1 Travel Dispenser Bottle',
          bundleId: data.bundle_id,
          bundleLabel: data.bundle_label || data.bundle_id,
          quantity: data.quantity,
          colors: data.colors || [],
          unitPrice: Number(data.unit_price || 0),
          bundlePrice: Number(data.bundle_price || data.total_amount || 0),
          discount: Number(data.discount || 0),
          shipping: Number(data.shipping || 0),
          totalAmount: Number(data.total_amount || 0),
          currency: data.currency || 'EUR',
          paymentMethod: data.payment_method || 'COD',
          customer: data.customer || {
            fullName: data.customer_name || '',
            phone: data.customer_phone || '',
            address: data.customer_address || '',
            city: data.customer_city || '',
            postalCode: data.customer_postal_code || '',
            notes: data.customer_notes || undefined,
          },
          status: 'new',
          notificationStatus: data.notification_status || 'pending',
          retryCount: Number(data.retry_count || 0),
          orderDate: data.order_date || data.created_at,
          createdAt: data.created_at,
          notifiedAt: data.notified_at || undefined,
        };
      }
    }
  } catch {
    // Fall back to local store
  }

  const localOrders = await readLocalOrders();
  const match = localOrders.find((o) => o.idempotencyKey === idempotencyKey);
  if (match) {
    memoryOrders.set(match.orderRef, match);
    memoryIdempotency.set(idempotencyKey, match.orderRef);
    return match;
  }

  return null;
}

export async function saveOrderRecord(record: StoredOrderRecord): Promise<boolean> {
  memoryOrders.set(record.orderRef, record);
  if (record.idempotencyKey) {
    memoryIdempotency.set(record.idempotencyKey, record.orderRef);
  }

  let supabaseSaved = false;
  try {
    const supabaseAdmin = getSupabaseAdmin();
    if (supabaseAdmin) {
      const { error } = await supabaseAdmin.from('orders').upsert(
        {
          order_ref: record.orderRef,
          idempotency_key: record.idempotencyKey || null,
          market: record.market,
          product_name: record.productName,
          bundle_id: record.bundleId,
          bundle_label: record.bundleLabel,
          quantity: record.quantity,
          colors: record.colors,
          unit_price: record.unitPrice,
          bundle_price: record.bundlePrice,
          discount: record.discount,
          shipping: record.shipping,
          total_amount: record.totalAmount,
          currency: record.currency,
          payment_method: record.paymentMethod,
          customer: record.customer,
          status: record.status,
          notification_status: record.notificationStatus,
          retry_count: record.retryCount,
          order_date: record.orderDate,
          created_at: record.createdAt,
          notified_at: record.notifiedAt || null,
        },
        { onConflict: 'order_ref' }
      );
      if (!error) {
        supabaseSaved = true;
      }
    }
  } catch {
    supabaseSaved = false;
  }

  const existing = await readLocalOrders();
  const idx = existing.findIndex((o) => o.orderRef === record.orderRef);
  if (idx >= 0) {
    existing[idx] = record;
  } else {
    existing.push(record);
  }
  const localSaved = await writeLocalOrders(existing);

  return supabaseSaved || localSaved || memoryOrders.has(record.orderRef);
}

export async function getPendingNotificationOrders(): Promise<StoredOrderRecord[]> {
  const localOrders = await readLocalOrders();
  const pendingMap = new Map<string, StoredOrderRecord>();

  for (const order of localOrders) {
    if (order.notificationStatus === 'pending' || order.notificationStatus === 'failed') {
      pendingMap.set(order.orderRef, order);
    }
  }
  for (const order of memoryOrders.values()) {
    if (order.notificationStatus === 'pending' || order.notificationStatus === 'failed') {
      pendingMap.set(order.orderRef, order);
    }
  }

  return Array.from(pendingMap.values());
}
