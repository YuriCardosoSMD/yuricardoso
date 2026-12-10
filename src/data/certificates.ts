import type { Certificate, CertificateGroup } from '../types';

export const certificates: Certificate[] = [
  {
    key: 'oracle',
    group: 'database',
    name: 'certificate.oracle.name',
    provider: { text: 'Udemy' },
  },
  {
    key: 'linux',
    group: 'support',
    name: 'certificate.linux.name',
    provider: { text: 'Udemy' },
  },
  {
    key: 'blip',
    group: 'ai',
    name: 'certificate.blip.name',
    provider: { text: 'Udemy' },
  },
  {
    key: 'genai',
    group: 'ai',
    name: 'certificate.genai.name',
    provider: { text: 'Geração Tech 3.0 IEL Ceará' },
  },
  {
    key: 'itil',
    group: 'support',
    name: 'certificate.itil.name',
    provider: { key: 'certificate.itil.provider' },
  },
  {
    key: 'networks',
    group: 'networks',
    name: 'certificate.networks.name',
    provider: { text: 'Coursera Google + CIEE' },
  },
  {
    key: 'support',
    group: 'support',
    name: 'certificate.support.name',
    provider: { text: 'Coursera Google + CIEE' },
  },
  {
    key: 'apprentice',
    group: 'support',
    name: 'certificate.apprentice.name',
    provider: { text: 'Centro de Integração Empresa-Escola - CIEE' },
  },
];

const groupOrder: CertificateGroup[] = ['database', 'networks', 'ai', 'support'];

export const certificateGroups = groupOrder.map((key) => ({
  key,
  items: certificates.filter((certificate) => certificate.group === key),
}));
