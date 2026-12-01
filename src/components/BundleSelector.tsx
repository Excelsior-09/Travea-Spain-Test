'use client';

import React from 'react';
import Link from 'next/link';
import { Market, BUNDLE_OFFERS, BundleId, ColorId, PRODUCT_COLORS, formatPrice } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';

interface BundleSelectorProps {
  market: Market;
  selectedBundleId: BundleId;
  selectedColors: ColorId[];
  onSelectBundle: (bundleId: BundleId) => void;
  onColorChange: (index: number, color: ColorId) => void;
  showCheckoutButton?: boolean;
}

export default function BundleSelector({
  market,
  selectedBundleId,
  selectedColors,
  onSelectBundle,
  onColorChange,
  showCheckoutButton = true,
}: BundleSelectorProps) {
  const t = TRANSLATIONS[market];
  const selectedBundle = BUNDLE_OFFERS.find((b) => b.id === selectedBundleId) || BUNDLE_OFFERS[1];
  const checkoutUrl = `/${market}/checkout?bundle=${selectedBundleId}&colors=${selectedColors.join(',')}`;

  // Calculated per bottle prices
  const unitPrices: Record<BundleId, string> = {
    'bundle-1': '20,00 € / ud',
    'bundle-2': '17,95 € / ud',
    'bundle-3': '16,63 € / ud',
  };

  return (
    <div className="space-y-6">
      {/* 3 Offer Cards */}
      <div className="space-y-3.5">
        {BUNDLE_OFFERS.map((bundle) => {
          const isSelected = bundle.id === selectedBundleId;
          const isRecommended = bundle.recommended;
          const badge = bundle.badge[market];
          const savings = bundle.savings[market];

          return (
            <div
              key={bundle.id}
              onClick={() => onSelectBundle(bundle.id)}
              className={`relative rounded-2xl p-4 sm:p-5 border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'border-olive bg-white shadow-card ring-2 ring-olive/20'
                  : 'border-borderLight bg-white/70 hover:border-olive/50 hover:bg-white'
              }`}
            >
              {/* Badge for Recommended or Best Value */}
              {badge && (
                <div
                  className={`absolute -top-3 right-4 px-3 py-0.5 rounded-full text-xs font-bold tracking-wide shadow-subtle ${
                    isRecommended
                      ? 'bg-olive text-white'
                      : 'bg-peach text-charcoal border border-borderLight'
                  }`}
                >
                  {badge}
                </div>
              )}

              <div className="flex items-center justify-between gap-4">
                {/* Radio + Title + Savings */}
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected ? 'border-olive bg-olive text-white' : 'border-borderLight bg-white'
                    }`}
                  >
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-charcoal text-base sm:text-lg">
                        {bundle.label[market]}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-charcoal-muted mt-0.5">
                      <span className="text-olive font-semibold">
                        ✓ {t.hero.freeShippingBadge}
                      </span>
                      <span>·</span>
                      <span className="text-charcoal/60">{unitPrices[bundle.id]}</span>
                      {savings && (
                        <>
                          <span>·</span>
                          <span className="bg-sage text-olive font-bold px-2 py-0.5 rounded">
                            {savings}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pricing info */}
                <div className="text-right flex-shrink-0">
                  <div className="text-xl sm:text-2xl font-bold text-olive font-serif">
                    {formatPrice(bundle.price)}
                  </div>
                  {bundle.originalPrice > bundle.price && (
                    <div className="text-xs text-charcoal/40 line-through">
                      {formatPrice(bundle.originalPrice)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Individual Bottle Color Selection */}
      <div className="p-4 sm:p-5 rounded-2xl bg-sage/30 border border-sage-border space-y-3.5">
        <div className="flex items-center justify-between">
          <label className="text-xs sm:text-sm font-bold text-charcoal flex items-center gap-2">
            <svg className="w-4 h-4 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            <span>{t.bundles.colorCustomization}</span>
          </label>
          <span className="text-xs text-charcoal/60">
            {selectedColors.length} {selectedColors.length === 1 ? (market === 'es' ? 'botella' : 'garrafa') : (market === 'es' ? 'botellas' : 'garrafas')}
          </span>
        </div>

        <div className="space-y-2.5">
          {Array.from({ length: selectedBundle.quantity }).map((_, index) => {
            const currentColor = selectedColors[index] || 'green';

            return (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-borderLight"
              >
                <span className="text-xs sm:text-sm font-semibold text-charcoal">
                  {market === 'es' ? 'Botella' : 'Garrafa'} {index + 1}:
                </span>

                <div className="flex items-center gap-2">
                  {PRODUCT_COLORS.map((color) => {
                    const isActive = currentColor === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => onColorChange(index, color.id)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'border-olive bg-olive text-white shadow-subtle'
                            : 'border-borderLight bg-ivory text-charcoal hover:bg-sand/30'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 inline-block"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.label[market]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main High-Conversion CTA */}
      {showCheckoutButton && (
        <div className="pt-2">
          <Link
            href={checkoutUrl}
            className="w-full bg-olive hover:bg-olive-hover text-white font-bold py-4 px-6 rounded-2xl shadow-elevated active:scale-[0.99] transition-all flex items-center justify-between text-base group cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span>{t.hero.cta}</span>
              <span className="text-white/60">·</span>
              <span className="font-normal text-sm text-ivory">
                {t.trustStrip.codTitle}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-lg font-bold font-serif">{formatPrice(selectedBundle.price)}</span>
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </Link>

          <p className="text-center text-xs text-charcoal/60 mt-3 flex items-center justify-center gap-1.5">
            <svg className="w-4 h-4 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>
              {market === 'es'
                ? 'Envío gratis en España · Pagas en efectivo al repartidor en la entrega'
                : 'Envio grátis em Portugal · Pagamento em numerário na entrega'}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
