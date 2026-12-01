import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';

export const metadata: Metadata = {
  title: 'Apoio ao Cliente e Contacto — Travéa Portugal',
};

export default function Page() {
  return <ContactPage market="pt" />;
}
