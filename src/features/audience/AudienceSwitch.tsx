'use client';

import { Briefcase, Sparkles } from 'lucide-react';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { AudienceMode } from '@/types';
import { useAudience } from './audienceContext';

interface AudienceSwitchProps {
  className?: string;
  idSuffix?: string;
  compact?: boolean;
}

const options: {
  id: AudienceMode;
  icon: typeof Briefcase;
  labelKey: 'audience.companies' | 'audience.freelance';
  shortLabelKey: 'audience.companies.short' | 'audience.freelance.short';
}[] = [
  {
    id: 'companies',
    icon: Briefcase,
    labelKey: 'audience.companies',
    shortLabelKey: 'audience.companies.short',
  },
  {
    id: 'freelance',
    icon: Sparkles,
    labelKey: 'audience.freelance',
    shortLabelKey: 'audience.freelance.short',
  },
];

export function AudienceSwitch({
  className,
  compact = false,
}: AudienceSwitchProps) {
  const { audience, setAudience } = useAudience();
  const { t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('audience.label')}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1',
        compact ? 'whitespace-nowrap' : 'flex-wrap',
        className,
      )}
    >
      {options.map(({ id, icon: Icon, labelKey, shortLabelKey }) => {
        const active = audience === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setAudience(id)}
            aria-pressed={active}
            aria-label={compact ? t(labelKey) : undefined}
            className={cn(
              'inline-flex cursor-pointer items-center rounded-full font-medium transition-colors duration-150',
              compact
                ? 'min-h-[36px] gap-1.5 px-2.5 py-1 text-xs'
                : 'min-h-[44px] gap-2 px-4 py-2 text-sm',
              active
                ? 'bg-accent text-accent-ink'
                : 'text-muted hover:text-ink',
            )}
          >
            <Icon size={compact ? 13 : 15} className="shrink-0" aria-hidden="true" />
            <span>{t(compact ? shortLabelKey : labelKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
