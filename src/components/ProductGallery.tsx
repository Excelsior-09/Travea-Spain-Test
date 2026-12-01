'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const GALLERY_ITEMS = [
  {
    src: '/images/products/travea-main-product.jpg',
    alt: 'Travéa Botella Dispensadora de Viaje para Mujer - Edición Blanco y Verde',
    tag: 'Principal',
  },
  {
    src: '/images/products/travea-lifestyle-interior.jpg',
    alt: 'Travéa en tocador y cuarto de baño de diseño',
    tag: 'Diseño',
  },
  {
    src: '/images/products/travea-travel-product.png',
    alt: 'Botellas Travéa listas en bolsa de viaje',
    tag: 'Viaje',
  },
  {
    src: '/images/products/travea-lifestyle-use-01.jpg',
    alt: 'Uso práctico y dispensación de champú en viaje',
    tag: 'Uso',
  },
  {
    src: '/images/products/travea-lifestyle-use-02.jpg',
    alt: 'Detalle de la rutina de cuidado personal con Travéa',
    tag: 'Rutina',
  },
  {
    src: '/images/products/travea-lifestyle-care.jpg',
    alt: 'Organización compacta de gel de ducha y cuidado',
    tag: 'Cuidado',
  },
];

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Large Product Image */}
      <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-white border border-borderLight shadow-card group">
        <Image
          src={GALLERY_ITEMS[activeIndex].src}
          alt={GALLERY_ITEMS[activeIndex].alt}
          fill
          priority={activeIndex === 0}
          className="object-cover object-center transition-all duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Feature Tag */}
        <div className="absolute top-4 left-4 bg-olive/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-subtle tracking-wide">
          Travéa · 3 en 1
        </div>

        {/* Arrow Controls */}
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1))}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-charcoal hover:bg-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-elevated cursor-pointer"
          aria-label="Imagen anterior"
        >
          <svg className="w-5 h-5 text-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0))}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-charcoal hover:bg-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-elevated cursor-pointer"
          aria-label="Siguiente imagen"
        >
          <svg className="w-5 h-5 text-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Mobile Swipe Dots */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 md:hidden">
          {GALLERY_ITEMS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === activeIndex ? 'bg-olive w-6' : 'bg-charcoal/30 w-2'
              }`}
              aria-label={`Ver imagen ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="grid grid-cols-6 gap-2.5 sm:gap-3">
        {GALLERY_ITEMS.map((item, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'border-olive shadow-card ring-2 ring-olive/20'
                  : 'border-borderLight bg-white/60 opacity-70 hover:opacity-100 hover:border-olive/50'
              }`}
              aria-label={`Ver foto ${index + 1}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 16vw, 8vw"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
