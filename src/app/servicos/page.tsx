
import type { Metadata } from 'next';
import { ServicesView } from '@/components/sections/services-view';

export const metadata: Metadata = {
  alternates: { canonical: '/servicos' },
  title: 'Serviços',
  description:
    'Construo aplicações web completas, painéis de dados e automações práticas para tirar gargalos operacionais do papel.',
};

export default function ServicesPage() {
  return <ServicesView />;
}

