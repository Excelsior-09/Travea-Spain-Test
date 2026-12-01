'use client';

import React, { useState } from 'react';
import { Market, BundleId, ColorId, BUNDLE_OFFERS, formatPrice } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';
import Header from './Header';
import Footer from './Footer';
import ProductGallery from './ProductGallery';
import BundleSelector from './BundleSelector';
import TrustStrip from './TrustStrip';
import StorytellingSections from './StorytellingSections';
import VideoSection from './VideoSection';
import HowToUseSection from './HowToUseSection';
import SpecsSection from './SpecsSection';
import ReviewsSection from './ReviewsSection';
import FaqSection from './FaqSection';
import FinalCtaSection from './FinalCtaSection';
import StickyMobileCta from './StickyMobileCta';

interface StoreLandingPageProps {
  market: Market;
}

export default function StoreLandingPage({ market }: StoreLandingPageProps) {
  const t = TRANSLATIONS[market];
  const isEs = market === 'es';

  // Global bundle selection state shared across Hero, Bundles Section, and Sticky CTA
  // Default is bundle-2 (2 bottles, recommended offer) with Green + White
  const [selectedBundleId, setSelectedBundleId] = useState<BundleId>('bundle-2');
  const [selectedColors, setSelectedColors] = useState<ColorId[]>(['green', 'white']);

  const handleBundleChange = (newBundleId: BundleId) => {
    setSelectedBundleId(newBundleId);
    const bundle = BUNDLE_OFFERS.find((b) => b.id === newBundleId);
    const qty = bundle ? bundle.quantity : 2;

    setSelectedColors((prev) => {
      const next: ColorId[] = [];
      for (let i = 0; i < qty; i++) {
        if (prev[i]) {
          next.push(prev[i]);
        } else {
          next.push(i % 2 === 0 ? 'green' : 'white');
        }
      }
      return next;
    });
  };

  const handleColorChange = (index: number, color: ColorId) => {
    setSelectedColors((prev) => {
      const updated = [...prev];
      updated[index] = color;
      return updated;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans">
      {/* Header with Announcement bar */}
      <Header market={market} />

      <main className="flex-grow">
        {/* ==============================================================
            HERO PRODUCT SECTION — Clean High-Contrast First Screen
        ============================================================== */}
        <section id="product" className="pt-6 sm:pt-10 pb-16 sm:pb-24 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Product Gallery */}
              <div className="lg:col-span-6 lg:sticky lg:top-24">
                <ProductGallery />
              </div>

              {/* Right Column: Product Presentation & Offer Selection */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sage text-olive text-xs font-bold uppercase tracking-wider mb-3">
                    <span className="w-2 h-2 rounded-full bg-olive animate-pulse" />
                    <span>{isEs ? 'Botella de viaje 3 en 1 para mujer' : 'Garrafa de viagem 3 em 1 para mulher'}</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal font-serif leading-[1.15]">
                    {t.hero.headline}
                  </h1>

                  <p className="text-base sm:text-lg text-charcoal-muted mt-3 leading-relaxed">
                    {t.hero.description}
                  </p>

                  {/* Rating Highlight */}
                  <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-borderLight/60">
                    <div className="flex text-amber-500 text-sm">★★★★★</div>
                    <span className="text-xs sm:text-sm font-bold text-charcoal">4.9 / 5</span>
                    <span className="text-xs text-charcoal-muted">
                      ({isEs ? '+1.400 viajeras satisfechas en España' : '+1.400 clientes satisfechas em Portugal'})
                    </span>
                  </div>
                </div>

                {/* Trust Badges in Hero */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-olive bg-white border border-borderLight px-3 py-1.5 rounded-full shadow-subtle">
                    <svg className="w-4 h-4 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t.hero.freeShippingBadge}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal bg-white border border-borderLight px-3 py-1.5 rounded-full shadow-subtle">
                    <svg className="w-4 h-4 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>{t.hero.codBadge}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs text-charcoal/70 px-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-olive" />
                    <span>{t.hero.inStock}</span>
                  </span>
                </div>

                {/* Bundle Selector with per-bottle colors */}
                <div className="pt-1">
                  <BundleSelector
                    market={market}
                    selectedBundleId={selectedBundleId}
                    selectedColors={selectedColors}
                    onSelectBundle={handleBundleChange}
                    onColorChange={handleColorChange}
                    showCheckoutButton={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST AND PAYMENT STRIP */}
        <TrustStrip market={market} />

        {/* STORYTELLING SECTIONS (A: Travel, B: Organization, C: Details, D: Real Life) */}
        <StorytellingSections market={market} />

        {/* HOW TO USE SECTION */}
        <HowToUseSection market={market} />

        {/* PRODUCT SPECIFICATIONS */}
        <SpecsSection market={market} />

        {/* REPEATED BUNDLE OFFERS SECTION */}
        <section id="offers" className="py-20 sm:py-28 bg-sage/30 border-t border-borderLight">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-olive bg-white px-4 py-1.5 rounded-full inline-block mb-3 shadow-subtle">
                {isEs ? 'Selección de ofertas' : 'Seleção de ofertas'}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight">
                {t.bundles.title}
              </h2>
              <p className="text-base text-charcoal-muted max-w-xl mx-auto mt-3">
                {t.bundles.subtitle}
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-borderLight p-6 sm:p-10 shadow-elevated">
              <BundleSelector
                market={market}
                selectedBundleId={selectedBundleId}
                selectedColors={selectedColors}
                onSelectBundle={handleBundleChange}
                onColorChange={handleColorChange}
                showCheckoutButton={true}
              />
            </div>

            {/* THREE PRODUCT VIDEOS DIRECTLY BELOW PACK SELECTION */}
            <VideoSection market={market} />
          </div>
        </section>

        {/* CUSTOMER REVIEWS (Near the end before FAQ and Footer) */}
        <ReviewsSection market={market} />

        {/* ACCORDION FAQ */}
        <FaqSection market={market} />

        {/* FINAL CONVERSION SECTION (Deep Olive Background) */}
        <FinalCtaSection
          market={market}
          selectedBundleId={selectedBundleId}
          selectedColors={selectedColors}
        />
      </main>

      {/* Sticky Mobile CTA */}
      <StickyMobileCta
        market={market}
        selectedBundleId={selectedBundleId}
        selectedColors={selectedColors}
      />

      {/* Footer */}
      <Footer market={market} />
    </div>
  );
}
