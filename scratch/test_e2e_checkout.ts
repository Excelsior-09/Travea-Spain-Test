import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { NextRequest } from 'next/server';
import { POST as submitOrder } from '../src/app/api/submit-order/route';
import { getPendingNotificationOrders } from '../src/lib/orders';

const ORDERS_FILE = path.join(process.cwd(), '.travea-orders.json');

function makeReq(body: unknown): NextRequest {
  return new NextRequest('http://localhost:3000/api/submit-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

async function main() {
  // Preserve original .travea-orders.json
  const originalOrdersRaw = fs.existsSync(ORDERS_FILE)
    ? fs.readFileSync(ORDERS_FILE, 'utf-8')
    : null;

  // Ensure Telegram is NOT called during unit/failure tests by temporarily unsetting token
  // (Real Telegram test was already executed in Phase 5!)
  const origToken = process.env.TELEGRAM_BOT_TOKEN;
  const origChat = process.env.TELEGRAM_CHAT_ID;
  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;

  try {
    // 1. Invalid inputs must be rejected (400)
    const badRes1 = await submitOrder(
      makeReq({
        market: 'es',
        bundleId: 'bundle-1',
        colors: ['white'],
        customer: { fullName: '', phone: '612345678', address: 'Calle Mayor 1', city: 'Madrid', postalCode: '28001' },
      })
    );
    assert.strictEqual(badRes1.status, 400, 'Empty name should return 400');

    const badRes2 = await submitOrder(
      makeReq({
        market: 'pt',
        bundleId: 'bundle-1',
        colors: ['white'],
        customer: { fullName: 'Maria Silva', phone: '123', address: 'Rua 1', city: 'Lisboa', postalCode: '1000-001' },
      })
    );
    assert.strictEqual(badRes2.status, 400, 'Invalid PT phone should return 400');

    const badRes3 = await submitOrder(
      makeReq({
        market: 'es',
        bundleId: 'bundle-2',
        colors: ['white'], // mismatched count
        customer: { fullName: 'Ana Lopez', phone: '612345678', address: 'Calle Mayor 1', city: 'Madrid', postalCode: '28001' },
      })
    );
    assert.strictEqual(badRes3.status, 400, 'Mismatched colors count should return 400');
    console.log('✓ Invalid form submissions rejected with HTTP 400');

    // 2. Spanish & Portuguese bundles 1, 2, 3 succeed even when Telegram is unavailable (decoupled!)
    const testCases = [
      {
        name: 'ES 1-bottle',
        payload: {
          market: 'es',
          bundleId: 'bundle-1',
          colors: ['white'],
          customer: { fullName: 'TEST Ana García', phone: '612345678', address: 'Calle Gran Vía 10', city: 'Madrid', postalCode: '28013', notes: 'TEST' },
          idempotencyKey: 'test-key-es-1',
        },
        expectedQty: 1,
        expectedTotal: '20,00 €',
      },
      {
        name: 'ES 2-bottle',
        payload: {
          market: 'es',
          bundleId: 'bundle-2',
          colors: ['green', 'white'],
          customer: { fullName: 'TEST Laura Ruiz', phone: '698765432', address: 'Av. Diagonal 200', city: 'Barcelona', postalCode: '08018' },
          idempotencyKey: 'test-key-es-2',
        },
        expectedQty: 2,
        expectedTotal: '35,90 €',
      },
      {
        name: 'PT 3-bottle',
        payload: {
          market: 'pt',
          bundleId: 'bundle-3',
          colors: ['green', 'white', 'green'],
          customer: { fullName: 'TEST Sofia Mendes', phone: '912345678', address: 'Av. da Liberdade 80', city: 'Lisboa', postalCode: '1250-146' },
          idempotencyKey: 'test-key-pt-3',
        },
        expectedQty: 3,
        expectedTotal: '49,90 €',
      },
    ];

    let firstEsRef = '';
    for (const tc of testCases) {
      const res = await submitOrder(makeReq(tc.payload));
      assert.strictEqual(res.status, 200, `${tc.name} should return 200 even when Telegram fails`);
      const json = await res.json();
      assert.strictEqual(json.success, true);
      assert.strictEqual(json.bundle.quantity, tc.expectedQty);
      assert.strictEqual(json.total, tc.expectedTotal);
      assert.deepStrictEqual(json.colors, tc.payload.colors);
      if (tc.name === 'ES 1-bottle') firstEsRef = json.orderRef;
    }
    console.log('✓ ES & PT bundles (1, 2, 3) saved & confirmed even with Telegram unavailable');

    // 3. Repeated submit click (same idempotencyKey) returns same orderRef & no duplicate
    const dupRes = await submitOrder(makeReq(testCases[0].payload));
    assert.strictEqual(dupRes.status, 200);
    const dupJson = await dupRes.json();
    assert.strictEqual(dupJson.orderRef, firstEsRef, 'Duplicate submit must return same orderRef');
    console.log('✓ Idempotency prevents duplicate orders on repeated clicks:', firstEsRef);

    // 4. Verify pending notifications are retained for retry
    const pending = await getPendingNotificationOrders();
    const pendingRefs = pending.map((p) => p.orderRef);
    assert.ok(pendingRefs.includes(firstEsRef), 'Failed Telegram notification must be retained as pending');
    const savedEs1 = pending.find((p) => p.orderRef === firstEsRef)!;
    assert.strictEqual(savedEs1.paymentMethod, 'Pago contra reembolso (COD)');
    assert.strictEqual(savedEs1.shipping, 0);
    assert.strictEqual(savedEs1.totalAmount, 20);
    assert.strictEqual(savedEs1.customer.city, 'Madrid');
    console.log('✓ Saved order retains full customer, bundle, shipping, total, and COD details');
  } finally {
    if (origToken) process.env.TELEGRAM_BOT_TOKEN = origToken;
    if (origChat) process.env.TELEGRAM_CHAT_ID = origChat;

    // Restore original .travea-orders.json so test orders don't pollute local log
    if (originalOrdersRaw !== null) {
      fs.writeFileSync(ORDERS_FILE, originalOrdersRaw, 'utf-8');
    } else if (fs.existsSync(ORDERS_FILE)) {
      fs.unlinkSync(ORDERS_FILE);
    }
  }
}

main();
