import type { Metadata } from 'next';
import PolicyPage from '@/components/PolicyPage';
import { TRANSLATIONS } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Termos e Condições Gerais de Venda — Travéa Portugal',
};

export default function Page() {
  const policy = TRANSLATIONS['pt'].policies.terms;
  return <PolicyPage market="pt" title={policy.title} intro={policy.intro} points={policy.points} />;
}
