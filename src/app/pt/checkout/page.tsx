import { Suspense } from 'react';
import type { Metadata } from 'next';
import CheckoutPage from '@/components/CheckoutPage';

export const metadata: Metadata = {
  title: 'Concluir Encomenda à Cobrança — Travéa Portugal',
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <CheckoutPage market="pt" />
    </Suspense>
  );
}
