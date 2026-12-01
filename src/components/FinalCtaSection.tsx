'use client';

import React from 'react';
import Link from 'next/link';
import { Market, BundleId, ColorId } from '@/lib/config';

interface FinalCtaSectionProps {
  market: Market;
  selectedBundleId: BundleId;
  selectedColors: ColorId[];
}

export default function FinalCtaSection({
  market,
  selectedBundleId,
  selectedColors,
}: FinalCtaSectionProps) {
  const isEs = market === 'es';
  const checkoutUrl = `/${market}/checkout?bundle=${selectedBundleId}&colors=${selectedColors.join(',')}`;

  return (
    <section className="py-20 sm:py-28 bg-ivory border-t border-borderLight text-center relative overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-widest text-olive bg-sage px-4 py-1.5 rounded-full inline-block mb-4 font-mono">
          Travéa Travel Smarter
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight font-serif text-charcoal mb-5 leading-tight">
          {isEs ? 'Tu próxima escapada empieza aquí' : 'A sua próxima viagem começa aqui'}
        </h2>

        <p className="text-base sm:text-xl text-charcoal-muted max-w-xl mx-auto mb-10 leading-relaxed">
          {isEs
            ? 'Organiza tus esenciales y lleva tu rutina contigo.'
            : 'Organize os seus produtos essenciais e leve a sua rotina consigo.'}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <Link
            href={checkoutUrl}
            className="w-full sm:w-auto flex-1 bg-olive hover:bg-olive-hover text-white font-bold px-8 py-4 rounded-2xl text-base shadow-elevated transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isEs ? 'Elegir mi pack' : 'Escolher o meu pack'}</span>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <Link
            href={`/${market}#offers`}
            className="w-full sm:w-auto bg-white border-2 border-olive text-olive hover:bg-sage/40 font-semibold px-6 py-4 rounded-2xl text-base transition-all"
          >
            {isEs ? 'Ver todos los packs' : 'Ver todos os packs'}
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-charcoal">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-olive flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>{isEs ? 'Envío gratuito' : 'Envio grátis'}</span>
          </span>
          <span className="text-charcoal/40">·</span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-olive flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>{isEs ? 'Pago contra reembolso' : 'Pagamento à cobrança'}</span>
          </span>
          <span className="text-charcoal/40">·</span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-olive flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>{isEs ? 'Atención al cliente dedicada' : 'Apoio ao cliente dedicado'}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
