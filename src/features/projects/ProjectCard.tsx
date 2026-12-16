
'use client';

import { ArrowUpRight, Code2, ExternalLink, Lock } from 'lucide-react';
import Link from 'next/link';
import type { MouseEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';
import { ProjectVisual } from './previews/ProjectVisual';

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
  visualClassName?: string;
  className?: string;
  priority?: boolean;
}

export function ProjectCard({
  project,
  compact = false,
  visualClassName,
  className,
  priority = false,
}: ProjectCardProps) {
  const { t } = useLanguage();
  const isComingSoon = project.status === 'coming-soon';

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const tierLabel =
    project.tier === 'case-study'
      ? t('projects.tier.caseStudy')
      : project.tier === 'concept'
        ? t('projects.tier.concept')
        : t('projects.tier.lab');

  return (
    <article
      onMouseMove={isComingSoon ? undefined : handleMouseMove}
      className={cn(
        'group flex flex-col justify-between rounded-2xl bg-surface p-5 transition-colors',
        isComingSoon
          ? 'border border-dashed border-line-strong hover:bg-raised'
          : 'spotlight-card border border-line hover:border-line-strong hover:bg-raised',
        className,
      )}
    >
      <div>
        <ProjectVisual
          project={project}
          priority={priority}
          className={cn(compact ? 'aspect-[16/9]' : undefined, visualClassName)}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={isComingSoon ? 'signal' : 'accent'}>
              {isComingSoon ? t('projects.status.comingSoon') : t('projects.status.published')}
            </Badge>
            <span className="text-xs font-medium text-muted">{tierLabel}</span>
            {project.aiUsage && (
              <Badge variant="secondary" title={t(`projects.aiUsage.${project.aiUsage}.desc`)}>
                {t(`projects.aiUsage.${project.aiUsage}`)}
              </Badge>
            )}
          </div>
          <span className="text-xs text-muted">{project.year}</span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
          <Link
            href={`/projetos/${project.slug}`}
            className="text-left hover:text-accent focus-visible:underline"
          >
            {t(project.titleKey)}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">{t(project.summaryKey)}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t('projects.drawer.stack')}>
          {project.tagsKeys.slice(0, compact ? 3 : 4).map((tagKey) => (
            <li
              key={tagKey}
              className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-xs text-muted"
            >
              {t(tagKey)}
            </li>
          ))}
        </ul>
      </div>

      {/* Actions always visible — never gated on hover */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <Link
          href={`/projetos/${project.slug}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:bg-accent hover:text-accent-ink"
        >
          <span>{t('projects.action.details')}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-4 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-ink"
          >
            <span>{t('projects.action.demo')}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}

        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line px-3.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <Code2 size={14} aria-hidden="true" />
            <span>{t('projects.action.code')}</span>
          </a>
        ) : (
          !isComingSoon && (
            <Badge variant="secondary" className="min-h-[32px] gap-1.5 px-3">
              <Lock size={12} aria-hidden="true" />
              <span>{t('projects.action.privateCode')}</span>
            </Badge>
          )
        )}
      </div>
    </article>
  );
}

