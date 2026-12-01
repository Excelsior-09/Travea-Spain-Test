import type { Metadata } from 'next';
import StoreLandingPage from '@/components/StoreLandingPage';

export const metadata: Metadata = {
  title: 'Travéa | Botella Dispensadora de Viaje 4 en 1 — España',
  description: 'Organiza tus productos de cuidado personal y viaja con total comodidad.',
};

export default function Page() {
  return <StoreLandingPage market="es" />;
}
