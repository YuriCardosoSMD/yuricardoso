'use client';

import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import type { MouseEvent } from 'react';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import { useTheme } from './themeContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { dark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const hasCoords = event.clientX !== 0 || event.clientY !== 0;
    toggleTheme({
      x: hasCoords ? event.clientX : rect.left + rect.width / 2,
      y: hasCoords ? event.clientY : rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={dark ? t('theme.toLight') : t('theme.toDark')}
      aria-pressed={dark}
      className={cn(
        'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-raised',
        className,
      )}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={dark ? 'sun' : 'moon'}
            initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center"
          >
            {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </m.span>
        </AnimatePresence>
      </span>
      {showLabel && (
        <span>{dark ? t('theme.lightLabel') : t('theme.darkLabel')}</span>
      )}
    </button>
  );
}
