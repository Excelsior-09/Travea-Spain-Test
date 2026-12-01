'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Market, CONTACT_EMAIL } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';
import Header from './Header';
import Footer from './Footer';

interface OrderConfirmationPageProps {
  market: Market;
}

interface SavedOrderInfo {
  orderRef: string;
  market: Market;
  bundleLabel: string;
  quantity: number;
  colors: string[];
  total: string;
  customerName?: string;
  city?: string;
}

export default function OrderConfirmationPage({ market }: OrderConfirmationPageProps) {
  const searchParams = useSearchParams();
  const urlRef = searchParams.get('ref') || 'TRV-CONFIRMED';
  const t = TRANSLATIONS[market].confirmation;
  const isEs = market === 'es';

  const [orderInfo, setOrderInfo] = useState<SavedOrderInfo | null>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('travea_last_order');
      if (saved) {
        const parsed: SavedOrderInfo = JSON.parse(saved);
        setOrderInfo(parsed);
      }
    } catch (e) {
      // fallback to urlRef
    }
  }, []);

  const displayRef = orderInfo?.orderRef || urlRef;

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans">
      <Header market={market} />

      <main className="flex-grow py-12 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Success Card */}
          <div className="bg-white rounded-3xl border border-borderLight p-6 sm:p-10 shadow-elevated text-center">
            {/* Green check icon */}
            <div className="w-16 h-16 rounded-full bg-sage text-olive flex items-center justify-center mx-auto mb-6 shadow-card">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-olive bg-sage/60 px-3.5 py-1.5 rounded-full inline-block font-mono mb-2">
              {isEs ? 'Pedido tramitado con éxito' : 'Encomenda registada com sucesso'}
            </span>

            <h1 className="text-3xl sm:text-4xl font-normal text-charcoal mt-2 mb-3 font-serif">
              {t.title}
            </h1>

            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed max-w-md mx-auto mb-6">
              {t.message}
            </p>

            {/* Reference Box */}
            <div className="p-4 rounded-2xl bg-ivory border border-borderLight inline-block mb-8">
              <span className="text-xs font-bold text-charcoal-muted uppercase tracking-wider block mb-1 font-mono">
                {t.orderReference}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-olive tracking-wider font-mono">
                {displayRef}
              </span>
            </div>

            {/* Delivery Alert */}
            <div className="p-4 rounded-2xl bg-peach-light border border-peach text-charcoal text-xs sm:text-sm text-left mb-8 flex items-start gap-3">
              <svg className="w-5 h-5 text-olive flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-bold text-charcoal">{t.deliveryNotice}</p>
                <p className="text-charcoal-muted mt-0.5">
                  {isEs
                    ? 'El repartidor se pondrá en contacto por teléfono antes de la entrega para coordinar el momento exacto.'
                    : 'O estafeta entrará em contacto por telefone antes da entrega para combinar a hora exata.'}
                </p>
              </div>
            </div>

            {/* Order Details Table */}
            {orderInfo && (
              <div className="border border-borderLight rounded-2xl p-5 text-left mb-8 space-y-3 bg-ivory/40">
                <h3 className="text-xs font-bold text-charcoal uppercase tracking-wider font-mono border-b border-borderLight pb-2">
                  {t.orderSummary}
                </h3>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-charcoal-muted">{t.quantity}:</span>
                  <span className="font-bold text-charcoal">{orderInfo.bundleLabel}</span>
                </div>
                {orderInfo.colors && orderInfo.colors.length > 0 && (
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-charcoal-muted">{t.bottleColors}:</span>
                    <span className="font-medium text-charcoal">
                      {orderInfo.colors.map((c) => (c === 'green' ? (isEs ? 'Verde' : 'Verde') : (isEs ? 'Blanco' : 'Branco'))).join(', ')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-charcoal-muted">{t.paymentMethod}:</span>
                  <span className="font-bold text-olive">
                    {isEs ? 'Pago contra reembolso (en efectivo)' : 'Pagamento à cobrança (em numerário)'}
                  </span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-bold border-t border-borderLight pt-2">
                  <span>{t.total}:</span>
                  <span className="text-olive font-serif text-lg">{orderInfo.total}</span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3">
              <Link
                href={`/${market}`}
                className="w-full inline-flex items-center justify-center bg-olive hover:bg-olive-hover text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-card text-sm cursor-pointer"
              >
                {t.backToHome}
              </Link>
              <p className="text-xs text-charcoal-muted pt-2">
                {t.contactSupport}{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-olive underline font-medium">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer market={market} />
    </div>
  );
}
