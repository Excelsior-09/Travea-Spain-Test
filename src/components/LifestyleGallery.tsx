'use client';

import React from 'react';
import Image from 'next/image';
import { Market } from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';

interface LifestyleGalleryProps {
  market: Market;
}

const LIFESTYLE_ITEMS = [
  {
    src: '/images/products/travea-lifestyle-interior.jpg',
    alt: 'Travéa 4-in-1 en cuarto de baño de diseño',
    colSpan: 'md:col-span-2 md:row-span-2',
    tag: { es: 'Organización para baño y hotel', pt: 'Organização para hotel e casa de banho' },
  },
  {
    src: '/images/products/travea-travel-product.png',
    alt: 'Travéa en neceser de viaje',
    colSpan: 'md:col-span-1',
    tag: { es: 'Para equipaje de viaje', pt: 'Para mala de viagem' },
  },
  {
    src: '/images/products/travea-lifestyle-use-01.jpg',
    alt: 'Uso del dispensador Travéa',
    colSpan: 'md:col-span-1',
    tag: { es: 'Fácil dosificación', pt: 'Fácil dosagem' },
  },
  {
    src: '/images/products/travea-lifestyle-use-02.jpg',
    alt: 'Detalle de la rutina de cuidado personal con Travéa',
    colSpan: 'md:col-span-1',
    tag: { es: 'Higiene diaria', pt: 'Higiene diária' },
  },
  {
    src: '/images/products/travea-lifestyle-care.jpg',
    alt: 'Champú y gel listos para llevar con Travéa',
    colSpan: 'md:col-span-1',
    tag: { es: 'Champú y gel siempre a mano', pt: 'Champô e gel sempre à mão' },
  },
];

export default function LifestyleGallery({ market }: LifestyleGalleryProps) {
  const t = TRANSLATIONS[market].gallery;

  return (
    <section className="py-20 bg-ivory border-t border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest font-mono">
            {market === 'es' ? 'Galería Lifestyle' : 'Galeria Lifestyle'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mt-2 mb-4 font-serif">
            {t.title}
          </h2>
          <p className="text-base text-charcoal/70 max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Elegant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {LIFESTYLE_ITEMS.map((item, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl bg-sand/30 border border-borderLight shadow-soft group min-h-[260px] ${
                item.colSpan.includes('row-span-2') ? 'md:min-h-[540px]' : 'h-64 sm:h-72'
              } ${item.colSpan}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <span className="text-xs font-medium text-white bg-charcoal/50 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
                  {item.tag[market]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
