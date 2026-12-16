
'use client';

import { ArrowLeft, ArrowRight, Code2, ExternalLink, Info, Lock, Target } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProjectVisual } from '@/features/projects/previews/ProjectVisual';
import { useLanguage } from '@/i18n/languageContext';
import type { Project } from '@/types';

interface ProjectDetailViewProps {
  project: Project;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const { t } = useLanguage();
  const isComingSoon = project.status === 'coming-soon';

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/projetos"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>{t('nav.projects')}</span>
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={isComingSoon ? 'signal' : 'accent'}>
            {isComingSoon ? t('projects.status.comingSoon') : t('projects.status.published')}
          </Badge>
          {project.aiUsage && (
            <Badge variant="secondary">{t(`projects.aiUsage.${project.aiUsage}`)}</Badge>
          )}
          <span className="text-xs text-muted">{project.year}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {t(project.titleKey)}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-muted">{t(project.summaryKey)}</p>
      </header>

      <div className="mt-8">
        <ProjectVisual project={project} priority />
      </div>

      {isComingSoon && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-dashed border-signal-ink/40 bg-signal-soft p-4 text-sm text-ink">
          <Info size={18} className="mt-0.5 shrink-0 text-signal-ink" aria-hidden="true" />
          <p className="leading-relaxed">{t('projects.drawer.comingSoonNotice')}</p>
        </div>
      )}

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-display text-lg font-bold text-ink">
            {isComingSoon ? t('projects.drawer.proposal') : t('projects.drawer.problem')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t(project.problemKey)}
          </p>
        </section>

        {project.aiUsage && (
          <section className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-display text-lg font-bold text-ink">
              {t('projects.aiUsage.label')}: {t(`projects.aiUsage.${project.aiUsage}`)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {t(`projects.aiUsage.${project.aiUsage}.desc`)}
            </p>
          </section>
        )}

        <section>
          <h2 className="font-display text-lg font-bold text-ink">{t('projects.drawer.role')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t(project.roleKey)}
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink">
            {t('projects.drawer.architecture')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t(project.architectureNoteKey)}
          </p>

          {/* Architecture node flow */}
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface p-4">
            {project.architectureNodes.map((node, index) => (
              <div key={node} className="flex items-center gap-2">
                <span className="rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink">
                  {node}
                </span>
                {index < project.architectureNodes.length - 1 && (
                  <ArrowRight size={13} className="text-muted" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink">
            {t('projects.drawer.highlights')}
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-muted sm:text-base">
            {project.highlightsKeys.map((key) => (
              <li key={key} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{t(key)}</span>
              </li>
            ))}
          </ul>
        </section>

        {project.resultsKeys && project.resultsKeys.length > 0 && (
          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Target size={16} className="text-accent" aria-hidden="true" />
              <span>{t('projects.drawer.results')}</span>
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted sm:text-base">
              {project.resultsKeys.map((key) => (
                <li key={key} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{t(key)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="font-display text-lg font-bold text-ink">{t('projects.drawer.stack')}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techSlugs.map((techSlug) => (
              <Link
                key={techSlug}
                href={`/projetos?tech=${encodeURIComponent(techSlug)}`}
                className="inline-flex min-h-[36px] items-center rounded-full border border-line bg-surface px-3.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
              >
                #{techSlug}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        {project.demoUrl && (
          <Button asChild>
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} aria-hidden="true" />
              <span>{t('projects.action.demo')}</span>
            </a>
          </Button>
        )}

        {project.liveUrl && !project.demoUrl && (
          <Button asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} aria-hidden="true" />
              <span>{t('projects.action.demo')}</span>
            </a>
          </Button>
        )}

        {project.repoUrl ? (
          <Button asChild variant="outline">
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <Code2 size={15} aria-hidden="true" />
              <span>{t('projects.action.code')}</span>
            </a>
          </Button>
        ) : (
          !isComingSoon && (
            <Badge variant="secondary" className="min-h-[36px] gap-1.5 px-3.5 text-xs">
              <Lock size={13} aria-hidden="true" />
              <span>{t('projects.action.privateCode')}</span>
            </Badge>
          )
        )}

        {isComingSoon && (
          <Button asChild>
            <Link href="/contato">
              <span>{t('projects.drawer.discussIdea')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        )}
      </footer>
    </main>
  );
}

