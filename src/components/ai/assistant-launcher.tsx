'use client';

import { Sparkles } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';

function subscribeScroll(callback: () => void): () => void {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

/** Botão flutuante separado do painel, para o painel só ser baixado quando for usado. */
export function AssistantLauncher({ onIntent }: { onIntent: () => void }) {
  const { openAssistant } = useAssistant();
  const { language } = useLanguage();
  const isEn = language === 'en-US';
  // No celular o botão só aparece após rolar, para não cobrir os links do hero.
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 160,
    () => false,
  );

  return (
    <button
      type="button"
      onClick={openAssistant}
      onPointerEnter={onIntent}
      onFocus={onIntent}
      aria-label={isEn ? 'Open AI Portfolio Assistant' : 'Abrir Assistente de IA do Portfólio'}
      className={cn(
        'fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-line-strong bg-raised text-xs font-semibold text-ink shadow-lg transition-all hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 sm:py-2.5',
        !scrolled && 'max-sm:invisible max-sm:opacity-0',
      )}
    >
      <Sparkles size={15} className="text-accent" aria-hidden="true" />
      <span className="hidden sm:inline">{isEn ? 'Ask AI' : 'Assistente IA'}</span>
    </button>
  );
}
