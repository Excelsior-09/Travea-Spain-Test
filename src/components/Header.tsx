'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Market, MARKETS } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';
import CountryModal from './CountryModal';

interface HeaderProps {
  market: Market;
}

export default function Header({ market }: HeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[market];
  const marketInfo = MARKETS[market];

  return (
    <>
      {/* Top Announcement Bar — Light Sage with High-Contrast Charcoal Text */}
      <div className="bg-sage text-charcoal text-xs sm:text-sm font-semibold py-2.5 px-4 text-center tracking-wide border-b border-sage-border">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-olive flex-shrink-0" />
          <span>{t.announcement}</span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-borderLight transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo — New Official Travea Logo without background */}
            <div className="flex-shrink-0">
              <Link href={`/${market}`} className="flex items-center">
                <Image
                  src="/images/travea-logo-removebg-preview.png"
                  alt="Travéa"
                  width={150}
                  height={50}
                  className="h-10 sm:h-12 w-auto object-contain"
                  priority
                />
              </Link>
            </div>

            {/* Desktop Navigation Links — Manrope */}
            <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-charcoal">
              <Link href={`/${market}#product`} className="hover:text-olive transition-colors">
                {t.nav.shop}
              </Link>
              <Link href={`/${market}#benefits`} className="hover:text-olive transition-colors">
                {market === 'es' ? 'Beneficios' : 'Vantagens'}
              </Link>
              <Link href={`/${market}#video`} className="hover:text-olive transition-colors">
                {market === 'es' ? 'Vídeo' : 'Vídeo'}
              </Link>
              <Link href={`/${market}#how-to-use`} className="hover:text-olive transition-colors">
                {t.nav.howToUse}
              </Link>
              <Link href={`/${market}#specifications`} className="hover:text-olive transition-colors">
                {t.nav.specs}
              </Link>
              <Link href={`/${market}#reviews`} className="hover:text-olive transition-colors">
                {market === 'es' ? 'Opiniones' : 'Opiniões'}
              </Link>
              <Link href={`/${market}#faq`} className="hover:text-olive transition-colors">
                {t.nav.faq}
              </Link>
              <Link href={`/${market}/contact`} className="hover:text-olive transition-colors">
                {t.nav.contact}
              </Link>
            </nav>

            {/* Right Controls: Country Switcher & Main CTA */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Country Selector Button */}
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-borderLight bg-white hover:border-olive/50 text-xs sm:text-sm font-semibold text-charcoal transition-all cursor-pointer shadow-subtle"
                aria-label={t.footer.changeCountry}
              >
                <span>{marketInfo.flag}</span>
                <span className="hidden sm:inline">{marketInfo.nativeName}</span>
                <span className="sm:hidden">{market.toUpperCase()}</span>
                <svg className="w-3.5 h-3.5 text-charcoal/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Header CTA Button — Deep Olive */}
              <Link
                href={`/${market}#offers`}
                className="hidden sm:inline-flex items-center justify-center bg-olive text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-olive-hover active:scale-95 transition-all shadow-subtle cursor-pointer"
              >
                {t.nav.shop}
              </Link>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-charcoal hover:text-olive rounded-xl focus:outline-none"
                aria-label="Abrir menú"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-borderLight bg-ivory px-5 pt-4 pb-6 space-y-3 animate-fade-in shadow-xl">
            <Link
              href={`/${market}#product`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {t.nav.shop}
            </Link>
            <Link
              href={`/${market}#benefits`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {market === 'es' ? 'Beneficios' : 'Vantagens'}
            </Link>
            <Link
              href={`/${market}#video`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {market === 'es' ? 'Vídeo demostrativo' : 'Vídeo demonstrativo'}
            </Link>
            <Link
              href={`/${market}#how-to-use`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {t.nav.howToUse}
            </Link>
            <Link
              href={`/${market}#specifications`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {t.nav.specs}
            </Link>
            <Link
              href={`/${market}#reviews`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {market === 'es' ? 'Opiniones de clientas' : 'Opiniões de clientes'}
            </Link>
            <Link
              href={`/${market}#faq`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {t.nav.faq}
            </Link>
            <Link
              href={`/${market}/contact`}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-olive"
            >
              {t.nav.contact}
            </Link>

            <div className="pt-3 border-t border-borderLight">
              <Link
                href={`/${market}#offers`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center bg-olive text-white font-bold py-3.5 rounded-xl text-center shadow-card cursor-pointer"
              >
                {t.nav.shop}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Country Selection Modal */}
      <CountryModal
        currentMarket={market}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
