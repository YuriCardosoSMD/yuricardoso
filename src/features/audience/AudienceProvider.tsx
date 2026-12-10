'use client';

import { useCallback, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import type { AudienceMode } from '../../types';
import {
  AudienceContext,
  resolveInitialAudience,
  type AudienceContextValue,
} from './audienceContext';

const AUDIENCE_CHANGE_EVENT = 'portfolio-audience-change';

function subscribeAudience(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(AUDIENCE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(AUDIENCE_CHANGE_EVENT, callback);
  };
}

function getAudienceSnapshot(): AudienceMode {
  return resolveInitialAudience(window.location.hash, window.location.search);
}

function getAudienceServerSnapshot(): AudienceMode {
  return 'companies';
}

export function AudienceProvider({ children }: { children: ReactNode }) {
  const audience = useSyncExternalStore(
    subscribeAudience,
    getAudienceSnapshot,
    getAudienceServerSnapshot,
  );

  const setAudience = useCallback((nextAudience: AudienceMode) => {
    try {
      localStorage.setItem('audience', nextAudience);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(AUDIENCE_CHANGE_EVENT));
  }, []);

  const toggleAudience = useCallback(() => {
    setAudience(audience === 'companies' ? 'freelance' : 'companies');
  }, [audience, setAudience]);

  const value = useMemo<AudienceContextValue>(
    () => ({ audience, setAudience, toggleAudience }),
    [audience, setAudience, toggleAudience],
  );

  return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
}
