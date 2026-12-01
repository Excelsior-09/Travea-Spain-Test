// ============================================================
// TRAVÉA — Centralized Product, Pricing & Market Configuration
// Strictly verified product specifications and pricing tiers.
// ============================================================

export type Market = 'es' | 'pt';

export interface MarketInfo {
  code: Market;
  name: string;
  nativeName: string;
  flag: string;
  language: string;
  currency: string;
  currencySymbol: string;
  defaultPhonePrefix: string;
  phonePlaceholder: string;
  postalCodePlaceholder: string;
}

export const MARKETS: Record<Market, MarketInfo> = {
  es: {
    code: 'es',
    name: 'Spain',
    nativeName: 'España',
    flag: '🇪🇸',
    language: 'Español',
    currency: 'EUR',
    currencySymbol: '€',
    defaultPhonePrefix: '+34',
    phonePlaceholder: '612 345 678',
    postalCodePlaceholder: '28001',
  },
  pt: {
    code: 'pt',
    name: 'Portugal',
    nativeName: 'Portugal',
    flag: '🇵🇹',
    language: 'Português',
    currency: 'EUR',
    currencySymbol: '€',
    defaultPhonePrefix: '+351',
    phonePlaceholder: '912 345 678',
    postalCodePlaceholder: '1000-001',
  },
};

export type ColorId = 'white' | 'green';

export interface ProductColor {
  id: ColorId;
  label: Record<Market, string>;
  hex: string;
  borderClass: string;
}

export const PRODUCT_COLORS: ProductColor[] = [
  {
    id: 'green',
    label: {
      es: 'Verde',
      pt: 'Verde',
    },
    hex: '#425746',
    borderClass: 'border-[#425746]',
  },
  {
    id: 'white',
    label: {
      es: 'Blanco',
      pt: 'Branco',
    },
    hex: '#F7F3ED',
    borderClass: 'border-[#D9D3C7]',
  },
];

export interface BundleOffer {
  id: 'bundle-1' | 'bundle-2' | 'bundle-3';
  quantity: number;
  price: number;
  originalPrice: number;
  shipping: number;
  recommended: boolean;
  bestValue: boolean;
  savings: Record<Market, string | null>;
  badge: Record<Market, string | null>;
  label: Record<Market, string>;
  savingsNum: number;
}

export const BUNDLE_OFFERS: BundleOffer[] = [
  {
    id: 'bundle-1',
    quantity: 1,
    price: 20.0,
    originalPrice: 20.0,
    shipping: 0,
    recommended: false,
    bestValue: false,
    savings: {
      es: null,
      pt: null,
    },
    badge: {
      es: null,
      pt: null,
    },
    label: {
      es: '1 Botella',
      pt: '1 Garrafa',
    },
    savingsNum: 0,
  },
  {
    id: 'bundle-2',
    quantity: 2,
    price: 35.9,
    originalPrice: 40.0,
    shipping: 0,
    recommended: true,
    bestValue: false,
    savings: {
      es: 'Ahorras 4,10 €',
      pt: 'Poupança de 4,10 €',
    },
    badge: {
      es: 'Oferta recomendada',
      pt: 'Oferta recomendada',
    },
    label: {
      es: '2 Botellas (Pack Dúo)',
      pt: '2 Garrafas (Pack Duplo)',
    },
    savingsNum: 4.1,
  },
  {
    id: 'bundle-3',
    quantity: 3,
    price: 49.9,
    originalPrice: 60.0,
    shipping: 0,
    recommended: false,
    bestValue: true,
    savings: {
      es: 'Ahorras 10,10 €',
      pt: 'Poupança de 10,10 €',
    },
    badge: {
      es: 'Mejor valor',
      pt: 'Melhor valor',
    },
    label: {
      es: '3 Botellas (Pack Familiar)',
      pt: '3 Garrafas (Pack Familiar)',
    },
    savingsNum: 10.1,
  },
];

export type BundleId = (typeof BUNDLE_OFFERS)[number]['id'];

export const PRODUCT_SPEC = {
  name: 'Travéa 4-in-1 Travel Dispenser Bottle',
  dimensions: '17,3 × 6,5 × 6,5 cm',
  weight: '208 g',
  colors: ['Blanco', 'Verde'],
  use: {
    es: 'Champú y gel de ducha',
    pt: 'Champô e gel de banho',
  },
  includes: {
    es: '1 botella dispensadora 4 en 1 con 4 dispensadores interiores recargables y pegatinas identificativas en inglés.',
    pt: '1 garrafa dispensadora 4 em 1 com 4 frascos interiores recarregáveis e etiquetas adesivas em inglês.',
  },
};

export const CONTACT_EMAIL = 'admin@toumitrading.org';

export function getBundleById(id: string): BundleOffer | null {
  return BUNDLE_OFFERS.find((b) => b.id === id) ?? null;
}

export function formatPrice(amount: number): string {
  return amount.toFixed(2).replace('.', ',') + ' €';
}
