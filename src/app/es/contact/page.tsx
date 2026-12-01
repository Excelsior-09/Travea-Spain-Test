import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';

export const metadata: Metadata = {
  title: 'Atención al Cliente y Contacto — Travéa España',
};

export default function Page() {
  return <ContactPage market="es" />;
}
