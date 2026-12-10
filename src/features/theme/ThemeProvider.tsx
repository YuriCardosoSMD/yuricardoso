'use client';

import { useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext, resolveInitialDark, type ThemeContextValue } from './themeContext';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => void;
};

const THEME_CHANGE_EVENT = 'portfolio-theme-change';

function applyThemeToDom(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.style.colorScheme = dark ? 'dark' : 'light';
  const themeColor = dark ? '#110f17' : '#f6f5fa';
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', themeColor);
  });
}

function persistTheme(dark: boolean) {
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors
  }
}

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);

  const mediaQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;
  mediaQuery?.addEventListener('change', callback);

  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    mediaQuery?.removeEventListener('change', callback);
  };
}

function getThemeServerSnapshot(): boolean {
  return false;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const dark = useSyncExternalStore(subscribeTheme, resolveInitialDark, getThemeServerSnapshot);

  useEffect(() => {
    applyThemeToDom(dark);
  }, [dark]);

  const setDark = useCallback((nextDark: boolean) => {
    persistTheme(nextDark);
    applyThemeToDom(nextDark);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const nextDark = !dark;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as DocumentWithViewTransition;

    if (!doc.startViewTransition || prefersReducedMotion) {
      setDark(nextDark);
      return;
    }

    doc.startViewTransition(() => {
      flushSync(() => {
        setDark(nextDark);
      });
    });
  }, [dark, setDark]);

  const value = useMemo<ThemeContextValue>(
    () => ({ dark, setDark, toggleTheme }),
    [dark, setDark, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
