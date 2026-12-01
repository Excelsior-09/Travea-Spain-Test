import type { Metadata } from 'next';
import PolicyPage from '@/components/PolicyPage';
import { TRANSLATIONS } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Términos y Condiciones Generales — Travéa España',
};

export default function Page() {
  const policy = TRANSLATIONS['es'].policies.terms;
  return <PolicyPage market="es" title={policy.title} intro={policy.intro} points={policy.points} />;
}
