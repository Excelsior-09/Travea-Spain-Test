import { Suspense } from 'react';
import type { Metadata } from 'next';
import OrderConfirmationPage from '@/components/OrderConfirmationPage';

export const metadata: Metadata = {
  title: 'Encomenda Confirmada! — Travéa Portugal',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <OrderConfirmationPage market="pt" />
    </Suspense>
  );
}
