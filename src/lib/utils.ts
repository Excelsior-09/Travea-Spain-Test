import { Market } from './config';

/**
 * Validates Spanish or Portuguese phone number
 * Spain: 9 digits, typically starts with 6, 7, 8, or 9
 * Portugal: 9 digits, mobile starts with 9, landline with 2
 */
export function validatePhone(phone: string, market: Market): boolean {
  const cleaned = phone.replace(/[\s\-().+]/g, '');
  if (market === 'es') {
    // Check if starts with country code 34 or 0034
    let digits = cleaned;
    if (digits.startsWith('0034')) digits = digits.slice(4);
    else if (digits.startsWith('34')) digits = digits.slice(2);
    return /^[6789]\d{8}$/.test(digits);
  } else {
    // Portugal: country code 351 or 00351
    let digits = cleaned;
    if (digits.startsWith('00351')) digits = digits.slice(5);
    else if (digits.startsWith('351')) digits = digits.slice(3);
    return /^[29]\d{8}$/.test(digits);
  }
}

/**
 * Normalizes phone number into international format (+34 or +351)
 */
export function normalizePhone(phone: string, market: Market): string {
  let cleaned = phone.replace(/[\s\-().]/g, '');
  const prefix = market === 'es' ? '+34' : '+351';
  const rawPrefix = market === 'es' ? '34' : '351';

  if (cleaned.startsWith('+')) return cleaned;
  if (cleaned.startsWith('00' + rawPrefix)) return '+' + cleaned.slice(2);
  if (cleaned.startsWith(rawPrefix)) return '+' + cleaned;
  return `${prefix} ${cleaned}`;
}

/**
 * Validates postal code:
 * Spain: 5 digits (01000 - 52999)
 * Portugal: 4 digits + hyphen + 3 digits (e.g. 1000-001) or 7 digits
 */
export function validatePostalCode(postalCode: string, market: Market): boolean {
  const cleaned = postalCode.trim();
  if (market === 'es') {
    return /^\d{5}$/.test(cleaned);
  } else {
    return /^\d{4}-\d{3}$/.test(cleaned) || /^\d{7}$/.test(cleaned);
  }
}

/**
 * Generates unique order reference: e.g. TRV-ES-2611-8492
 */
export function generateOrderRef(market: Market): string {
  const prefix = market.toUpperCase();
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randomChars = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TRV-${prefix}-${dateStr}-${randomChars}`;
}

/**
 * Returns formatted local timestamp in European format
 */
export function getOrderTimestamp(market: Market): string {
  const timeZone = market === 'es' ? 'Europe/Madrid' : 'Europe/Lisbon';
  const locale = market === 'es' ? 'es-ES' : 'pt-PT';
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());
}
