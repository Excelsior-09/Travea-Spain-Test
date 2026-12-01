'use client';

import React from 'react';
import Image from 'next/image';
import { Market, PRODUCT_SPEC } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';

interface SpecsSectionProps {
  market: Market;
}

export default function SpecsSection({ market }: SpecsSectionProps) {
  const t = TRANSLATIONS[market].specs;
  const isEs = market === 'es';

  const specRows = [
    { label: t.nameLabel, value: PRODUCT_SPEC.name },
    { label: t.colorLabel, value: t.colorValue },
    { label: t.useLabel, value: PRODUCT_SPEC.use[market] },
    { label: t.dimensionsLabel, value: PRODUCT_SPEC.dimensions },
    { label: t.weightLabel, value: PRODUCT_SPEC.weight },
    { label: t.includesLabel, value: PRODUCT_SPEC.includes[market] },
  ];

  return (
    <section id="specifications" className="py-20 sm:py-28 bg-sage/30 border-t border-borderLight">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-olive bg-white px-4 py-1.5 rounded-full inline-block mb-3 shadow-subtle">
            {isEs ? 'Detalles técnicos' : 'Pormenores técnicos'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight">
            {t.title}
          </h2>
          <p className="text-base text-charcoal-muted max-w-xl mx-auto mt-3">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-borderLight p-6 sm:p-10 shadow-elevated">
          {/* Image */}
          <div className="md:col-span-5 relative aspect-square rounded-2xl overflow-hidden bg-ivory border border-borderLight">
            <Image
              src="/images/products/travea-travel-product.png"
              alt="Especificaciones Travéa"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>

          {/* Table */}
          <div className="md:col-span-7">
            <div className="divide-y divide-borderLight">
              {specRows.map((row, idx) => (
                <div key={idx} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-xs sm:text-sm font-bold text-charcoal sm:w-2/5">
                    {row.label}
                  </span>
                  <span className="text-sm font-medium text-charcoal-muted sm:w-3/5">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-borderLight flex items-center gap-2 text-xs text-charcoal/60">
              <svg className="w-4 h-4 text-olive flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                {isEs
                  ? 'Especificaciones verificadas. Diseñado para optimizar tu equipaje de mano sin complicaciones.'
                  : 'Especificações verificadas. Concebido para simplificar a sua bagagem de mão sem complicações.'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
