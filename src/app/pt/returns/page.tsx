import type { Metadata } from 'next';
import PolicyPage from '@/components/PolicyPage';
import { TRANSLATIONS } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Política de Devoluções e Livre Resolução — Travéa Portugal',
};

export default function Page() {
  const policy = TRANSLATIONS['pt'].policies.returns;
  return <PolicyPage market="pt" title={policy.title} intro={policy.intro} points={policy.points} />;
}
