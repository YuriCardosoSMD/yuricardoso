import type { FaqItem, ProcessStep, ServiceOffer } from '../types';

export const serviceOffers: ServiceOffer[] = [
  {
    id: 'web',
    titleKey: 'services.offer.web.title',
    forKey: 'services.offer.web.for',
    timelineKey: 'services.offer.web.timeline',
    startingPrice: '', // TODO: definir valor inicial opcional (ex.: '1.500')
    deliverablesKeys: [
      'services.offer.web.d1',
      'services.offer.web.d2',
      'services.offer.web.d3',
    ],
    relatedProjectSlugs: ['portfolio-pessoal', 'mandacaru-games', 'landing-pocket-script'],
  },
  {
    id: 'systems',
    titleKey: 'services.offer.systems.title',
    forKey: 'services.offer.systems.for',
    timelineKey: 'services.offer.systems.timeline',
    startingPrice: '', // TODO: definir valor inicial opcional (ex.: '3.500')
    deliverablesKeys: [
      'services.offer.systems.d1',
      'services.offer.systems.d2',
      'services.offer.systems.d3',
    ],
    relatedProjectSlugs: ['sistema-iprede', 'sistema-de-estoque', 'api-clientes-viacep', 'almoxarifado-saas', 'pulso-fortaleza'],
  },
  {
    id: 'ai',
    titleKey: 'services.offer.ai.title',
    forKey: 'services.offer.ai.for',
    timelineKey: 'services.offer.ai.timeline',
    startingPrice: '', // TODO: definir valor inicial opcional
    deliverablesKeys: [
      'services.offer.ai.d1',
      'services.offer.ai.d2',
      'services.offer.ai.d3',
    ],
    relatedProjectSlugs: ['api-inteligente-orcamento', 'curriculoia-ats-checker', 'curadoria-copilot', 'triagem-helpdesk-ia'],
  },
];

export const processSteps: ProcessStep[] = [
  { number: '01', titleKey: 'services.process.s1.title', descKey: 'services.process.s1.desc' },
  { number: '02', titleKey: 'services.process.s2.title', descKey: 'services.process.s2.desc' },
  { number: '03', titleKey: 'services.process.s3.title', descKey: 'services.process.s3.desc' },
  { number: '04', titleKey: 'services.process.s4.title', descKey: 'services.process.s4.desc' },
];

export const serviceFaqs: FaqItem[] = [
  { id: 'q1', questionKey: 'services.faq.q1.q', answerKey: 'services.faq.q1.a' },
  { id: 'q2', questionKey: 'services.faq.q2.q', answerKey: 'services.faq.q2.a' },
  { id: 'q3', questionKey: 'services.faq.q3.q', answerKey: 'services.faq.q3.a' },
  { id: 'q4', questionKey: 'services.faq.q4.q', answerKey: 'services.faq.q4.a' },
];
