import { Suspense } from 'react';
import type { Metadata } from 'next';
import CheckoutPage from '@/components/CheckoutPage';

export const metadata: Metadata = {
  title: 'Finalizar Pedido Contra Reembolso — Travéa España',
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <CheckoutPage market="es" />
    </Suspense>
  );
}
