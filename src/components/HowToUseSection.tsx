'use client';

import React from 'react';
import Image from 'next/image';
import { Market } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';

interface HowToUseSectionProps {
  market: Market;
}

const STEP_IMAGES = [
  {
    src: '/images/products/travea-lifestyle-care.jpg',
    alt: 'Paso 1: Rellenar los dispensadores Travéa',
  },
  {
    src: '/images/products/travea-main-product.jpg',
    alt: 'Paso 2: Cerrar y ajustar el cabezal giratorio',
  },
  {
    src: '/images/products/travea-travel-product.png',
    alt: 'Paso 3: Listo para llevar en tu equipaje',
  },
];

export default function HowToUseSection({ market }: HowToUseSectionProps) {
  const t = TRANSLATIONS[market].howToUse;
  const isEs = market === 'es';

  return (
    <section id="how-to-use" className="py-20 sm:py-28 bg-white border-t border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-olive bg-sage/60 px-4 py-1.5 rounded-full inline-block mb-3">
            {isEs ? 'Simplicidad de uso' : 'Simplicidade de utilização'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-charcoal-muted mt-3">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.steps.map((step, index) => (
            <div
              key={index}
              className="bg-ivory rounded-3xl border border-borderLight overflow-hidden shadow-card flex flex-col group hover:shadow-elevated transition-all"
            >
              <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-sand/20">
                <Image
                  src={STEP_IMAGES[index]?.src || '/images/products/travea-main-product.jpg'}
                  alt={STEP_IMAGES[index]?.alt || step.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-olive text-white font-bold text-sm flex items-center justify-center shadow-elevated font-mono">
                  {step.stepNumber}
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-normal text-charcoal font-serif mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
