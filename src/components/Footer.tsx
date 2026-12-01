'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Market, MARKETS, CONTACT_EMAIL } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';
import CountryModal from './CountryModal';

interface FooterProps {
  market: Market;
}

export default function Footer({ market }: FooterProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = TRANSLATIONS[market];
  const marketInfo = MARKETS[market];
  const isEs = market === 'es';

  return (
    <>
      <footer className="bg-olive text-ivory pt-16 pb-28 md:pb-12 border-t border-olive-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-12 mb-14">
            {/* Brand Column */}
            <div className="space-y-4 md:col-span-1">
              <Link href={`/${market}`}>
                <Image
                  src="/images/travea-logo-removebg-preview.png"
                  alt="Travéa"
                  width={150}
                  height={50}
                  className="h-10 sm:h-11 w-auto object-contain brightness-0 invert opacity-95"
                />
              </Link>
              <p className="text-sm text-ivory/80 leading-relaxed max-w-sm font-light">
                {t.footer.tagline}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ivory/30 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white shadow-subtle transition-colors cursor-pointer"
                >
                  <span>{marketInfo.flag}</span>
                  <span>{marketInfo.nativeName}</span>
                  <span className="text-ivory/40">·</span>
                  <span className="text-peach underline underline-offset-2">{t.footer.changeCountry}</span>
                </button>
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-peach mb-4 font-mono">
                {t.footer.linksTitle}
              </h4>
              <ul className="space-y-2.5 text-sm text-ivory/80 font-light">
                <li>
                  <Link href={`/${market}#product`} className="hover:text-white transition-colors">
                    {t.nav.shop}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}#benefits`} className="hover:text-white transition-colors">
                    {isEs ? 'Beneficios' : 'Vantagens'}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}#video`} className="hover:text-white transition-colors">
                    {isEs ? 'Vídeo demostración' : 'Vídeo demonstração'}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}#how-to-use`} className="hover:text-white transition-colors">
                    {t.nav.howToUse}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}#specifications`} className="hover:text-white transition-colors">
                    {t.nav.specs}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}#reviews`} className="hover:text-white transition-colors">
                    {isEs ? 'Opiniones de clientas' : 'Avaliações de clientes'}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}#faq`} className="hover:text-white transition-colors">
                    {t.nav.faq}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-peach mb-4 font-mono">
                {t.footer.legalTitle}
              </h4>
              <ul className="space-y-2.5 text-sm text-ivory/80 font-light">
                <li>
                  <Link href={`/${market}/shipping`} className="hover:text-white transition-colors">
                    {t.footer.shipping}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}/returns`} className="hover:text-white transition-colors">
                    {t.footer.returns}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}/privacy`} className="hover:text-white transition-colors">
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}/terms`} className="hover:text-white transition-colors">
                    {t.footer.terms}
                  </Link>
                </li>
                <li>
                  <Link href={`/${market}/contact`} className="hover:text-white transition-colors">
                    {t.footer.contact}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Care Column */}
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-peach mb-4 font-mono">
                {t.footer.contactTitle}
              </h4>
              <div className="space-y-3.5 text-sm text-ivory/85">
                <p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium text-peach underline underline-offset-2"
                  >
                    <svg className="w-4 h-4 text-peach" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </p>

                <p className="text-xs text-ivory/70 leading-relaxed font-light">
                  {isEs
                    ? 'Atención al cliente de lunes a viernes de 09:00 a 18:00.'
                    : 'Apoio ao cliente de segunda a sexta-feira, das 09:00 às 18:00.'}
                </p>

                <div className="pt-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/15 rounded-xl text-xs font-medium text-ivory">
                    <svg className="w-4 h-4 text-peach" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>
                      {isEs ? 'Pago seguro contra reembolso en efectivo' : 'Pagamento seguro à cobrança na entrega'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/70 gap-4">
            <p>© 2026 {t.footer.rightsReserved}</p>
            <div className="flex items-center gap-4 text-ivory/60">
              <span>{marketInfo.nativeName}</span>
              <span>·</span>
              <span>EUR (€)</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Country Selection Modal */}
      <CountryModal
        currentMarket={market}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
