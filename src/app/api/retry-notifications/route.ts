import { NextRequest, NextResponse } from 'next/server';
import { getBundleById } from '@/lib/config';
import { getPendingNotificationOrders, saveOrderRecord } from '@/lib/orders';
import { sendTelegramOrderNotification } from '@/lib/telegram';

export async function POST(req: NextRequest) {
  const secret = process.env.CRON_SECRET || process.env.ADMIN_RETRY_SECRET;
  if (secret) {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${secret}`) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
  }

  const pendingOrders = await getPendingNotificationOrders();
  let sentCount = 0;
  let failedCount = 0;

  for (const order of pendingOrders) {
    const bundle = getBundleById(order.bundleId);
    if (!bundle) {
      failedCount++;
      continue;
    }

    const res = await sendTelegramOrderNotification({
      orderRef: order.orderRef,
      market: order.market,
      bundle,
      colors: order.colors,
      customer: order.customer,
      orderDate: order.orderDate,
    });

    order.retryCount += 1;
    if (res.success) {
      order.notificationStatus = 'sent';
      order.notifiedAt = new Date().toISOString();
      sentCount++;
    } else {
      order.notificationStatus = res.retryable ? 'pending' : 'failed';
      failedCount++;
    }
    await saveOrderRecord(order);
  }

  return NextResponse.json({
    success: true,
    processed: pendingOrders.length,
    sent: sentCount,
    remaining: failedCount,
  });
}
