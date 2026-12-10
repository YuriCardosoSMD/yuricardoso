'use client';

import { createContext, useContext } from 'react';

export interface ThemeOrigin {
  x: number;
  y: number;
}

export interface ThemeContextValue {
  dark: boolean;
  setDark: (dark: boolean) => void;
  toggleTheme: (origin?: ThemeOrigin) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function readStoredThemePreference(): 'light' | 'dark' | null {
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'light' || theme === 'dark') {
      return theme;
    }
    const legacy = localStorage.getItem('darkMode');
    if (legacy === 'ativado') return 'dark';
    if (legacy === 'desativado') return 'light';
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function resolveInitialDark(): boolean {
  const stored = readStoredThemePreference();
  if (stored !== null) {
    return stored === 'dark';
  }
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return true;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider.');
  }
  return context;
}
