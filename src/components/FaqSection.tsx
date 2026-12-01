'use client';

import React, { useState } from 'react';
import { Market } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';

interface FaqSectionProps {
  market: Market;
}

export default function FaqSection({ market }: FaqSectionProps) {
  const t = TRANSLATIONS[market].faq;
  const isEs = market === 'es';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white border-t border-borderLight">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-olive bg-sage/60 px-4 py-1.5 rounded-full inline-block mb-3">
            {isEs ? 'Resolvemos tus dudas' : 'Esclareça as suas dúvidas'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight">
            {t.title}
          </h2>
          <p className="text-base text-charcoal-muted max-w-xl mx-auto mt-3">
            {t.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {t.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="rounded-2xl border border-borderLight bg-ivory overflow-hidden transition-all shadow-subtle hover:border-olive/40"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full text-left px-5 sm:px-7 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-charcoal font-serif">
                    {item.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-borderLight flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-olive text-white border-olive' : 'bg-white text-charcoal'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                <div className={`faq-content px-5 sm:px-7 ${isOpen ? 'open pb-6' : ''}`}>
                  <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed pt-2 border-t border-borderLight/60">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
