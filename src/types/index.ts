
import type { StaticImageData } from 'next/image';
import type { LucideIcon } from 'lucide-react';
import type { TranslationKey } from '../i18n/languageContext';

export type RoutePage = 'home' | 'projects' | 'services' | 'about' | 'contact';

export type AudienceMode = 'companies' | 'freelance';

export type HeroVisualMode = 'schematic' | 'photo';

export type ProjectCategory = 'web-fullstack' | 'ai-automation' | 'data' | 'interactive';

export type ProjectStatus = 'published' | 'coming-soon';

export type ProjectTier = 'case-study' | 'concept' | 'lab';

export type ProjectPreviewKind =
  | 'image'
  | 'portfolio-ui'
  | 'currency-ui'
  | 'weather-ui'
  | 'dashboard-ui'
  | 'blueprint-copilot'
  | 'blueprint-helpdesk'
  | 'blueprint-pulso'
  | 'blueprint-saas';

/**
 * Como o projeto foi desenvolvido em relação ao uso de IA:
 * - manual: escrito sem uso de IA;
 * - assisted: escrito manualmente com apoio pontual de IA, com domínio quase pleno do código;
 * - ai-led: codificado majoritariamente por IA, mantendo domínio da estrutura e de como modificá-la.
 */
export type ProjectAiUsage = 'manual' | 'assisted' | 'ai-led';

export type TranslatableText = { key: TranslationKey } | { text: string };

export interface SocialLink {
  id: string;
  label: TranslatableText;
  href: string;
  icon: LucideIcon;
}

export interface Project {
  slug: string;
  tier: ProjectTier;
  status: ProjectStatus;
  categories: ProjectCategory[];
  techSlugs: string[];
  titleKey: TranslationKey;
  summaryKey: TranslationKey;
  problemKey: TranslationKey;
  roleKey: TranslationKey;
  architectureNoteKey: TranslationKey;
  highlightsKeys: [TranslationKey, TranslationKey, TranslationKey];
  resultsKeys?: TranslationKey[];
  tagsKeys: TranslationKey[];
  preview: ProjectPreviewKind;
  image?: StaticImageData | string;
  altKey?: TranslationKey;
  repoUrl?: string;
  demoUrl?: string;
  liveUrl?: string;
  /** Obrigatório para projetos publicados; conceitos (coming-soon) não têm código. */
  aiUsage?: ProjectAiUsage;
  featured?: boolean;
  labFeatured?: boolean;
  year: string;
  architectureNodes: string[];
}

export interface StackItem {
  slug: string;
  name: string;
  contextKey: TranslationKey;
  filterTech?: string;
}

export interface StackGroup {
  id: 'web' | 'backend' | 'ai' | 'learning';
  titleKey: TranslationKey;
  items: StackItem[];
}

export interface ServiceOffer {
  id: 'web' | 'systems' | 'ai';
  titleKey: TranslationKey;
  forKey: TranslationKey;
  timelineKey: TranslationKey;
  startingPrice?: string;
  deliverablesKeys: [TranslationKey, TranslationKey, TranslationKey];
  relatedProjectSlugs: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company?: string;
  quote: string;
}

export interface ProcessStep {
  number: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}

export interface FaqItem {
  id: string;
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}

export type CertificateGroup = 'database' | 'networks' | 'ai' | 'support';

export interface Certificate {
  key: string;
  group?: CertificateGroup;
  name: TranslationKey;
  provider: TranslatableText;
  url?: string;
}

export type ExperienceKey = 'iprede' | 'assistant' | 'helpdesk' | 'apprentice';

export interface Experience {
  key: ExperienceKey;
  company: string;
  /** Experiência em andamento (exibe o selo "Atual"). */
  current?: boolean;
  /** Experiência em destaque (borda e selo de destaque). */
  highlight?: boolean;
}

export type EducationKey = 'degree' | 'technical';

export interface Education {
  key: EducationKey;
  institution: string;
}

