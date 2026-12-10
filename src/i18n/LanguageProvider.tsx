'use client';

import { useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import {
  LanguageContext,
  resolveInitialLanguage,
  translations,
  type Language,
  type LanguageContextValue,
  type Translator,
} from './languageContext';

const LANGUAGE_CHANGE_EVENT = 'portfolio-language-change';

function subscribeLanguage(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  return resolveInitialLanguage(window.location.hash, window.location.search);
}

function getLanguageServerSnapshot(): Language {
  return 'pt-BR';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    try {
      localStorage.setItem('language', nextLanguage);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = nextLanguage;
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }, []);

  const t = useMemo<Translator>(() => {
    const dictionary = translations[language];
    return (key) => dictionary[key];
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
