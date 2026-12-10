'use client';

import { createContext, useContext } from 'react';
import type { AudienceMode } from '../../types';

export interface AudienceContextValue {
  audience: AudienceMode;
  setAudience: (mode: AudienceMode) => void;
  toggleAudience: () => void;
}

export const AudienceContext = createContext<AudienceContextValue | null>(null);

export function isAudienceMode(value: string | null): value is AudienceMode {
  return value === 'companies' || value === 'freelance';
}

export function resolveInitialAudience(hash?: string, search?: string): AudienceMode {
  const combined = `${search ?? ''}&${hash ?? ''}`;
  const match = /[?&](?:modo|mode)=(freelance|empresas|companies)(?:&|$)/i.exec(combined);
  if (match) {
    return match[1].toLowerCase() === 'freelance' ? 'freelance' : 'companies';
  }

  try {
    const stored = localStorage.getItem('audience');
    if (isAudienceMode(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }

  return 'companies';
}

export function useAudience(): AudienceContextValue {
  const context = useContext(AudienceContext);
  if (!context) {
    throw new Error('useAudience must be used within AudienceProvider.');
  }
  return context;
}
