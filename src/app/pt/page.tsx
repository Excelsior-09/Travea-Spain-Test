import type { Metadata } from 'next';
import StoreLandingPage from '@/components/StoreLandingPage';

export const metadata: Metadata = {
  title: 'Travéa | Garrafa Dispensadora de Viagem 4 em 1 — Portugal',
  description: 'Organize os seus produtos de cuidado pessoal e viaje com mais praticidade.',
};

export default function Page() {
  return <StoreLandingPage market="pt" />;
}
