
import type { Metadata } from 'next';
import { ContactView } from '@/components/sections/contact-view';

export const metadata: Metadata = {
  alternates: { canonical: '/contato' },
  title: 'Contato',
  description:
    'Entre em contato com Yuri Cardoso por formulário, e-mail, LinkedIn ou WhatsApp para vagas e projetos.',
};

export default function ContactPage() {
  return <ContactView />;
}

