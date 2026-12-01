'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Market } from '@/lib/config';
import CountryModal from '@/components/CountryModal';

export default function RootPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Check if user already has a saved country preference
    const saved = localStorage.getItem('travea_market') as Market | null;
    if (saved === 'es' || saved === 'pt') {
      router.replace(`/${saved}`);
    } else {
      setReady(true);
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sand/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-lightSage/60 rounded-full blur-3xl -z-10" />

      {/* Brand Presentation */}
      <div className="text-center max-w-md mx-auto space-y-6">
        <div className="flex justify-center mb-4">
          <Image
            src="/images/travea-logo-removebg-preview.png"
            alt="Travéa Logo"
            width={180}
            height={56}
            className="h-12 w-auto object-contain"
            priority
          />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-charcoal font-serif">
          Travel smarter. Feel beautiful.
        </h1>
        <p className="text-sm text-charcoal/70">
          Dispensador de viaje para productos de cuidado personal.
        </p>
      </div>

      {/* Country Selection Modal */}
      <CountryModal forceShow={ready} />
    </div>
  );
}
