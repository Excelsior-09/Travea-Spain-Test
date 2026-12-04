import fs from 'fs';
import path from 'path';
import { getBundleById } from '../src/lib/config';
import { formatTelegramOrderMessage, sendTelegramOrderNotification } from '../src/lib/telegram';

// Load .env.local without printing secrets
const envPath = path.join(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');
for (const line of envContent.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const idx = trimmed.indexOf('=');
  if (idx > 0) {
    const key = trimmed.slice(0, idx).trim();
    const val = trimmed.slice(idx + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  const hasToken = Boolean(process.env.TELEGRAM_BOT_TOKEN && !process.env.TELEGRAM_BOT_TOKEN.startsWith('YOUR_'));
  const hasChatId = Boolean(process.env.TELEGRAM_CHAT_ID && !process.env.TELEGRAM_CHAT_ID.startsWith('YOUR_'));
  console.log('1. Env vars present (values hidden):', { hasToken, hasChatId });

  if (!hasToken || !hasChatId) {
    console.error('Missing Telegram credentials in .env.local');
    process.exit(1);
  }

  const bundle = getBundleById('bundle-2')!;
  const payload = {
    orderRef: 'TEST-TRV-00001',
    market: 'es' as const,
    bundle,
    colors: ['green' as const, 'white' as const],
    customer: {
      fullName: 'TEST ORDER <No Fulfill & Verify>',
      phone: '+34 600 000 000',
      address: 'Calle de Prueba 123, 1º A',
      city: 'Madrid',
      postalCode: '28001',
      notes: 'TEST ORDER — Do not ship or fulfill',
    },
    orderDate: '04/12/2026 01:57:00',
    isTestOrder: true,
  };

  const formatted = formatTelegramOrderMessage(payload);
  if (!formatted.includes('&lt;No Fulfill &amp; Verify&gt;')) {
    throw new Error('HTML escaping check failed!');
  }
  console.log('2. HTML escaping and formatting verified.');

  const result = await sendTelegramOrderNotification(payload);
  console.log('3. Real Telegram API send result:', result);

  if (!result.success) {
    process.exit(1);
  }
}

main();
