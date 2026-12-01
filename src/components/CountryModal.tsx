'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { Market } from '@/lib/config';

interface CountryModalProps {
  currentMarket?: Market;
  isOpen?: boolean;
  onClose?: () => void;
  forceShow?: boolean;
}

export default function CountryModal({
  currentMarket = 'es',
  isOpen: controlledIsOpen,
  onClose,
  forceShow = false,
}: CountryModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMarket, setSelectedMarket] = useState<Market>(currentMarket);

  useEffect(() => {
    if (controlledIsOpen !== undefined) {
      setIsOpen(controlledIsOpen);
      return;
    }

    if (forceShow) {
      setIsOpen(true);
      return;
    }

    const saved = localStorage.getItem('travea_market');
    if (!saved) {
      setIsOpen(true);
    }
  }, [controlledIsOpen, forceShow]);

  const handleConfirm = () => {
    localStorage.setItem('travea_market', selectedMarket);
    document.cookie = `travea_market=${selectedMarket}; path=/; max-age=31536000; SameSite=Lax`;
    setIsOpen(false);
    if (onClose) onClose();

    if (pathname === '/') {
      router.push(`/${selectedMarket}`);
    } else {
      const segments = pathname.split('/').filter(Boolean);
      if (segments.length > 0 && (segments[0] === 'es' || segments[0] === 'pt')) {
        segments[0] = selectedMarket;
        router.push(`/${segments.join('/')}`);
      } else {
        router.push(`/${selectedMarket}`);
      }
    }
  };

  if (!isOpen) return null;

  const isEs = selectedMarket === 'es';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg overflow-hidden bg-ivory rounded-3xl border border-borderLight shadow-elevated p-6 sm:p-8 animate-modal">
        {/* Close button if triggered from header/footer */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="absolute top-5 right-5 p-2 text-charcoal/60 hover:text-charcoal transition-colors rounded-full hover:bg-sand/40"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Official Travea Logo */}
        <div className="flex justify-center mb-5">
          <Image
            src="/images/travea-logo-removebg-preview.png"
            alt="Travéa"
            width={160}
            height={55}
            className="h-11 sm:h-12 w-auto object-contain"
            priority
          />
        </div>

        {/* Modal Titles */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-normal text-charcoal font-serif tracking-tight mb-2">
            {isEs ? '¿Desde dónde realizas tu pedido?' : 'De onde está a fazer a sua encomenda?'}
          </h2>
          <p className="text-sm text-charcoal-muted max-w-sm mx-auto leading-relaxed">
            {isEs
              ? 'Selecciona tu país para adaptar la tienda, la moneda y las condiciones de envío.'
              : 'Selecione o seu país para adaptar a loja, a moeda e as condições de envio.'}
          </p>
        </div>

        {/* Country Option Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
          {/* Spain Option */}
          <button
            type="button"
            onClick={() => setSelectedMarket('es')}
            className={`text-left p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer relative ${
              selectedMarket === 'es'
                ? 'border-olive bg-white shadow-card ring-2 ring-olive/15'
                : 'border-borderLight bg-white/70 hover:border-olive/40 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-3xl" role="img" aria-label="Bandera de España">
                🇪🇸
              </span>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedMarket === 'es' ? 'border-olive bg-olive text-white' : 'border-borderLight'
                }`}
              >
                {selectedMarket === 'es' && (
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
            <div className="font-bold text-charcoal text-base">
              España <span className="text-xs font-mono font-normal text-charcoal/60 ml-1">· ES</span>
            </div>
            <div className="text-xs text-olive font-medium mt-1">
              Envío gratuito · Pago contra reembolso
            </div>
          </button>

          {/* Portugal Option */}
          <button
            type="button"
            onClick={() => setSelectedMarket('pt')}
            className={`text-left p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer relative ${
              selectedMarket === 'pt'
                ? 'border-olive bg-white shadow-card ring-2 ring-olive/15'
                : 'border-borderLight bg-white/70 hover:border-olive/40 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-3xl" role="img" aria-label="Bandeira de Portugal">
                🇵🇹
              </span>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedMarket === 'pt' ? 'border-olive bg-olive text-white' : 'border-borderLight'
                }`}
              >
                {selectedMarket === 'pt' && (
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
            <div className="font-bold text-charcoal text-base">
              Portugal <span className="text-xs font-mono font-normal text-charcoal/60 ml-1">· PT</span>
            </div>
            <div className="text-xs text-olive font-medium mt-1">
              Envio grátis · Pagamento à cobrança
            </div>
          </button>
        </div>

        {/* Highly Visible CTA Button (Deep Olive background, crisp White text) */}
        <button
          type="button"
          onClick={handleConfirm}
          className="w-full bg-olive hover:bg-olive-hover text-white font-bold py-4 px-6 rounded-2xl shadow-elevated active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
        >
          <span>{isEs ? 'Continuar a la tienda' : 'Continuar para a loja'}</span>
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>

        <p className="text-center text-xs text-charcoal/60 mt-4">
          {isEs
            ? 'Puedes cambiar de país en cualquier momento desde la cabecera o el pie de página.'
            : 'Pode alterar o país a qualquer momento no cabeçalho ou no rodapé.'}
        </p>
      </div>
    </div>
  );
}
