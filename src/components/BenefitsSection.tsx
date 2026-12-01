'use client';

import React from 'react';
import { Market } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';

interface BenefitsSectionProps {
  market: Market;
}

const BENEFIT_ICONS = [
  // 1: Organization
  <svg key="org" className="w-6 h-6 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>,
  // 2: 4-in-1 Compact
  <svg key="compact" className="w-6 h-6 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>,
  // 3: Refillable
  <svg key="refill" className="w-6 h-6 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>,
  // 4: Daily & Trips
  <svg key="trip" className="w-6 h-6 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
];

export default function BenefitsSection({ market }: BenefitsSectionProps) {
  const t = TRANSLATIONS[market].benefits;

  return (
    <section className="py-20 bg-ivory border-t border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest font-mono">
            {market === 'es' ? 'Beneficios clave' : 'Principais vantagens'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mt-2 mb-4 font-serif">
            {t.title}
          </h2>
          <p className="text-base text-charcoal/70 max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-borderLight shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-lightSage flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {BENEFIT_ICONS[index]}
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-2 font-serif">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-borderLight/50 flex items-center gap-1.5 text-xs font-semibold text-forest">
                <span>Travéa 4 en 1</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
