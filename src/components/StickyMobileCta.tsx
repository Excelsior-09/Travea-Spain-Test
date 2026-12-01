'use client';

import React from 'react';
import Link from 'next/link';
import { Market, BundleId, ColorId, BUNDLE_OFFERS, formatPrice } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';

interface StickyMobileCtaProps {
  market: Market;
  selectedBundleId: BundleId;
  selectedColors: ColorId[];
}

export default function StickyMobileCta({
  market,
  selectedBundleId,
  selectedColors,
}: StickyMobileCtaProps) {
  const t = TRANSLATIONS[market];
  const bundle = BUNDLE_OFFERS.find((b) => b.id === selectedBundleId) || BUNDLE_OFFERS[1];
  const checkoutUrl = `/${market}/checkout?bundle=${selectedBundleId}&colors=${selectedColors.join(',')}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-borderLight px-4 py-3 shadow-elevated md:hidden">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        {/* Selected Bundle Info */}
        <div className="flex flex-col">
          <span className="text-xs text-charcoal font-bold truncate max-w-[140px]">
            {bundle.label[market]}
          </span>
          <span className="text-xs text-olive font-semibold">
            {t.hero.freeShippingBadge}
          </span>
        </div>

        {/* CTA Button */}
        <Link
          href={checkoutUrl}
          className="flex-1 bg-olive hover:bg-olive-hover text-white font-bold py-3.5 px-5 rounded-xl text-center text-sm shadow-card active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>{t.stickyCta.cta}</span>
          <span>·</span>
          <span>{formatPrice(bundle.price)}</span>
        </Link>
      </div>
    </div>
  );
}
