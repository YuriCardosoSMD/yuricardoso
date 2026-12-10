'use client';

import { createContext, useContext } from 'react';
import { enUS } from './en-US';
import { ptBR } from './pt-BR';

export const supportedLanguages = ['pt-BR', 'en-US'] as const;
export type Language = (typeof supportedLanguages)[number];
export type TranslationKey = keyof typeof ptBR;
export type Translator = (key: TranslationKey) => string;

export const translations: Record<Language, Record<TranslationKey, string>> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};

export function isLanguage(value: string | null): value is Language {
  return value === 'pt-BR' || value === 'en-US';
}

export function resolveInitialLanguage(hash?: string, search?: string): Language {
  const combined = `${search ?? ''}&${hash ?? ''}`;
  const match = /[?&]lang=(en|pt)(?:[-_][a-z]+)?(?:&|$)/i.exec(combined);
  if (match) {
    return match[1].toLowerCase() === 'en' ? 'en-US' : 'pt-BR';
  }

  try {
    const stored = localStorage.getItem('language');
    if (isLanguage(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }

  return 'pt-BR';
}

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translator;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider.');
  }
  return context;
}
