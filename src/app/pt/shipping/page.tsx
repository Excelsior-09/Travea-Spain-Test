import type { Metadata } from 'next';
import PolicyPage from '@/components/PolicyPage';
import { TRANSLATIONS } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Política de Envio — Travéa Portugal',
};

export default function Page() {
  const policy = TRANSLATIONS['pt'].policies.shipping;
  return <PolicyPage market="pt" title={policy.title} intro={policy.intro} points={policy.points} />;
}
