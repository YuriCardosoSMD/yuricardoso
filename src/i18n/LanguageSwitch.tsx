'use client';

import { cn } from '@/lib/utils';
import { useLanguage } from './languageContext';

interface LanguageSwitchProps {
  className?: string;
}

export function LanguageSwitch({ className }: LanguageSwitchProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('language.selector')}
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-surface p-0.5 text-xs font-medium',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage('pt-BR')}
        aria-pressed={language === 'pt-BR'}
        aria-label={t('language.ptFull')}
        className={cn(
          'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 transition-colors',
          language === 'pt-BR'
            ? 'bg-ink text-canvas'
            : 'text-muted hover:text-ink',
        )}
      >
        {t('language.pt')}
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en-US')}
        aria-pressed={language === 'en-US'}
        aria-label={t('language.enFull')}
        className={cn(
          'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 transition-colors',
          language === 'en-US'
            ? 'bg-ink text-canvas'
            : 'text-muted hover:text-ink',
        )}
      >
        {t('language.en')}
      </button>
    </div>
  );
}
