'use client';

import React from 'react';
import Link from 'next/link';
import { Market, CONTACT_EMAIL } from '@/lib/config';
import Header from './Header';
import Footer from './Footer';

interface PolicyPoint {
  title: string;
  content: string;
}

interface PolicyPageProps {
  market: Market;
  title: string;
  intro: string;
  points: PolicyPoint[];
}

export default function PolicyPage({ market, title, intro, points }: PolicyPageProps) {
  const isEs = market === 'es';

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans">
      <Header market={market} />

      <main className="flex-grow py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href={`/${market}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-olive hover:underline mb-3"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>{isEs ? 'Volver al inicio' : 'Voltar ao início'}</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal font-serif">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-charcoal-muted mt-3 leading-relaxed">
              {intro}
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-borderLight p-6 sm:p-10 shadow-card space-y-8">
            {points.map((point, index) => (
              <div key={index} className="border-b border-borderLight/60 pb-6 last:border-b-0 last:pb-0">
                <h2 className="text-lg sm:text-xl font-normal text-charcoal mb-2 font-serif flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-olive flex-shrink-0" />
                  <span>{point.title}</span>
                </h2>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed pl-5 font-light">
                  {point.content}
                </p>
              </div>
            ))}

            <div className="pt-6 border-t border-borderLight flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal/60">
              <p>Travéa — {CONTACT_EMAIL}</p>
              <Link href={`/${market}/contact`} className="text-olive underline font-bold">
                {isEs ? 'Contactar con atención al cliente' : 'Contactar o apoio ao cliente'}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer market={market} />
    </div>
  );
}
