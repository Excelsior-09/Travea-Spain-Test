'use client';

import React from 'react';
import Link from 'next/link';
import { Market, CONTACT_EMAIL } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';
import Header from './Header';
import Footer from './Footer';

interface ContactPageProps {
  market: Market;
}

export default function ContactPage({ market }: ContactPageProps) {
  const t = TRANSLATIONS[market].policies.contact;
  const isEs = market === 'es';

  const inquiryTopics = isEs
    ? [
        'Dudas sobre el producto',
        'Asistencia con pedidos',
        'Consultas de envío',
        'Soporte general',
      ]
    : [
        'Dúvidas sobre o produto',
        'Assistência com encomendas',
        'Informações de envio',
        'Apoio geral',
      ];

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans">
      <Header market={market} />

      <main className="flex-grow py-12 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Link
              href={`/${market}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-olive hover:underline mb-4"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>{isEs ? 'Volver al inicio' : 'Voltar ao início'}</span>
            </Link>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal font-serif">
              {t.title}
            </h1>

            <p className="text-sm sm:text-base text-charcoal-muted mt-4 leading-relaxed max-w-xl mx-auto">
              {isEs
                ? 'Estaremos encantados de ayudarte. Escríbenos directamente por correo electrónico para consultas sobre el producto, asistencia con tu pedido, dudas sobre el envío o cualquier soporte general.'
                : 'Teremos todo o gosto em ajudar. Escreva-nos diretamente por email para esclarecer dúvidas sobre o produto, obter assistência com a sua encomenda, informações de envio ou apoio geral.'}
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-borderLight p-8 sm:p-10 shadow-card text-center space-y-7">
            <div className="w-14 h-14 rounded-2xl bg-sage text-olive flex items-center justify-center mx-auto">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted font-mono block">
                {t.emailLabel}
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-xl sm:text-2xl font-serif text-olive hover:underline break-all inline-block"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2.5 bg-olive hover:bg-olive-hover text-white font-bold px-8 py-4 rounded-2xl shadow-elevated transition-all active:scale-95 text-sm sm:text-base"
              >
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>{isEs ? 'Envíanos un correo' : 'Envie-nos um email'}</span>
              </a>
            </div>

            <div className="pt-6 border-t border-borderLight">
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted font-mono mb-3">
                {isEs ? '¿En qué podemos ayudarte?' : 'Como podemos ajudar?'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {inquiryTopics.map((topic) => (
                  <span
                    key={topic}
                    className="text-xs font-medium text-charcoal bg-ivory border border-borderLight px-3.5 py-1.5 rounded-full"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sage/40 border border-sage-border text-xs text-charcoal leading-relaxed">
              {isEs
                ? 'Si tu consulta está relacionada con un pedido existente, incluye tu número de referencia en el correo para agilizar la respuesta.'
                : 'Se o seu contacto estiver relacionado com uma encomenda existente, inclua a referência da encomenda no email para agilizar a resposta.'}
            </div>
          </div>
        </div>
      </main>

      <Footer market={market} />
    </div>
  );
}
