'use client';

import { socialLinks } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className }: SocialLinksProps) {
  const { t } = useLanguage();

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {socialLinks.map(({ id, label, href, icon: Icon }) => {
        const text = 'key' in label ? t(label.key) : label.text;
        const isExternal = href.startsWith('http');
        return (
          <a
            key={id}
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={text}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-raised"
          >
            <Icon size={16} aria-hidden="true" />
            <span>{text}</span>
          </a>
        );
      })}
    </div>
  );
}
