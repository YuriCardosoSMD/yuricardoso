
import type { Metadata } from 'next';
import { AboutView } from '@/components/sections/about-view';

export const metadata: Metadata = {
  alternates: { canonical: '/sobre' },
  title: 'Sobre',
  description:
    'Trajetória profissional, formação acadêmica (UFC / IFCE), stack técnica, certificações e eventos de Yuri Cardoso.',
};

export default function AboutPage() {
  return <AboutView />;
}

