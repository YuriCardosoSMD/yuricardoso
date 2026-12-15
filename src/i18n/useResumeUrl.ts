'use client';

import { getResumeUrl } from '@/data/profile';
import { useLanguage } from './languageContext';

/** Endereço do currículo no idioma atual. */
export function useResumeUrl(): string {
  return getResumeUrl(useLanguage().language);
}
