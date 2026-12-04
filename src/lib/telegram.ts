import { BundleOffer, ColorId, Market, MARKETS, PRODUCT_COLORS, PRODUCT_SPEC, formatPrice } from './config';

export interface TelegramOrderPayload {
  orderRef: string;
  market: Market;
  bundle: BundleOffer;
  colors: ColorId[];
  customer: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  orderDate: string;
  isTestOrder?: boolean;
}

export function escapeTelegramHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatTelegramOrderMessage(data: TelegramOrderPayload): string {
  const marketInfo = MARKETS[data.market];
  const unitPrice = data.bundle.price / data.bundle.quantity;
  const totalAmount = data.bundle.price + data.bundle.shipping;

  const colorLabels = data.colors.map((c, idx) => {
    const colorObj = PRODUCT_COLORS.find((pc) => pc.id === c);
    const label = colorObj ? colorObj.label[data.market] : c;
    return data.bundle.quantity > 1 ? `${idx + 1}: ${label}` : label;
  });

  const paymentMethod =
    data.market === 'es' ? 'Pago contra reembolso (COD)' : 'Pagamento à cobrança (COD)';

  const headerLine = data.isTestOrder
    ? '🧪 <b>[TEST ORDER — DO NOT FULFILL]</b>\n🛍️ <b>TRAVEA TEST ORDER</b>'
    : '🛍️ <b>NEW TRAVEA ORDER</b>';

  const lines: string[] = [
    headerLine,
    '━━━━━━━━━━━━━━━━━━',
    '<b>📦 ORDER DETAILS</b>',
    `Order ID: <code>#${escapeTelegramHtml(data.orderRef)}</code>`,
    `Product: ${escapeTelegramHtml(PRODUCT_SPEC.name)}`,
    `Selected Offer: ${escapeTelegramHtml(data.bundle.label[data.market])}`,
    `Quantity: ${data.bundle.quantity}`,
    `Color: ${escapeTelegramHtml(colorLabels.join(', '))}`,
    '<b>💰 PAYMENT SUMMARY</b>',
    `Product: ${formatPrice(data.bundle.price)}`,
    `Unit Price: ${formatPrice(unitPrice)}`,
  ];

  if (data.bundle.savingsNum > 0) {
    lines.push(`Discount: -${formatPrice(data.bundle.savingsNum)}`);
  }

  lines.push(
    `Shipping: ${formatPrice(data.bundle.shipping)}`,
    `<b>Total: ${formatPrice(totalAmount)}</b>`,
    `Currency: ${marketInfo.currency} (${marketInfo.currencySymbol})`,
    `Payment Method: ${paymentMethod}`,
    '━━━━━━━━━━━━━━━━━━',
    '<b>👤 CUSTOMER INFORMATION</b>',
    `Name: ${escapeTelegramHtml(data.customer.fullName)}`,
    `Phone: ${escapeTelegramHtml(data.customer.phone)}`,
    '<b>🚚 DELIVERY ADDRESS</b>',
    `Country: ${marketInfo.name}`,
    `City: ${escapeTelegramHtml(data.customer.city)}`,
    `Address: ${escapeTelegramHtml(data.customer.address)}`,
    `Postal Code: ${escapeTelegramHtml(data.customer.postalCode)}`
  );

  if (data.customer.notes && data.customer.notes.trim().length > 0) {
    lines.push(`Instructions: ${escapeTelegramHtml(data.customer.notes.trim())}`);
  }

  lines.push(
    '━━━━━━━━━━━━━━━━━━',
    '<b>📅 ORDER INFORMATION</b>',
    `Date: ${escapeTelegramHtml(data.orderDate)}`,
    `Market: ${marketInfo.name} (${marketInfo.language})`,
    'Status: New Order'
  );

  return lines.join('\n');
}

export async function sendTelegramOrderNotification(
  payload: TelegramOrderPayload
): Promise<{ success: boolean; retryable?: boolean; messageId?: number }> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (
    !token ||
    !chatId ||
    token.startsWith('YOUR_') ||
    chatId.startsWith('YOUR_')
  ) {
    console.error('[Travéa] Missing server-side Telegram configuration.');
    return { success: false, retryable: true };
  }

  const text = formatTelegramOrderMessage(payload);
  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const resData = await res.json().catch(() => null);
      if (res.ok && resData && resData.ok === true) {
        return { success: true, messageId: resData.result?.message_id };
      }

      const isTransient = res.status >= 500 || res.status === 429;
      console.error(`[Travéa] Telegram delivery failed (status ${res.status}, attempt ${attempt}).`);

      if (!isTransient || attempt === maxAttempts) {
        return { success: false, retryable: isTransient };
      }
    } catch {
      clearTimeout(timeoutId);
      console.error(`[Travéa] Telegram network/timeout error (attempt ${attempt}).`);
      if (attempt === maxAttempts) {
        return { success: false, retryable: true };
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 800));
  }

  return { success: false, retryable: true };
}
