'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { stackGroups } from '@/data/stack';
import { useLanguage } from '@/i18n/languageContext';

export function StackSection() {
  const { t } = useLanguage();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stackGroups.map((group) => (
        <div
          key={group.id}
          className="flex flex-col rounded-2xl border border-line bg-raised p-5"
        >
          <h3 className="font-display text-base font-bold text-ink">{t(group.titleKey)}</h3>
          <ul className="mt-4 space-y-3">
            {group.items.map((item) => {
              const content = (
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                      {t(item.contextKey)}
                    </span>
                  </div>
                  {item.filterTech && (
                    <ArrowUpRight
                      size={14}
                      className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );

              return (
                <li key={item.slug}>
                  {item.filterTech ? (
                    <Link
                      href={`/projetos?tech=${encodeURIComponent(item.filterTech)}`}
                      title={t('stack.filterHint')}
                      className="group block w-full rounded-xl border border-transparent bg-canvas/70 px-3 py-2 text-left transition-colors hover:border-line hover:bg-raised"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="rounded-xl bg-canvas/70 px-3 py-2">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
