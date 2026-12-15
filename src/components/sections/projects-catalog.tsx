
'use client';

import { X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { ProjectAiUsage, ProjectCategory, ProjectStatus } from '@/types';

const VALID_CATEGORIES = new Set<ProjectCategory>([
  'web-fullstack',
  'ai-automation',
  'data',
  'interactive',
]);

const VALID_STATUSES = new Set<ProjectStatus>(['published', 'coming-soon']);

const VALID_AI_USAGES = new Set<ProjectAiUsage>(['manual', 'assisted', 'ai-led']);

const aiUsageOptions: {
  value: ProjectAiUsage | 'all';
  labelKey:
    | 'projects.filter.ai.all'
    | 'projects.aiUsage.manual'
    | 'projects.aiUsage.assisted'
    | 'projects.aiUsage.ai-led';
}[] = [
  { value: 'all', labelKey: 'projects.filter.ai.all' },
  { value: 'manual', labelKey: 'projects.aiUsage.manual' },
  { value: 'assisted', labelKey: 'projects.aiUsage.assisted' },
  { value: 'ai-led', labelKey: 'projects.aiUsage.ai-led' },
];

const categoryOptions: {
  value: ProjectCategory | 'all';
  labelKey:
    | 'projects.filter.all'
    | 'projects.filter.cat.web'
    | 'projects.filter.cat.ai'
    | 'projects.filter.cat.data'
    | 'projects.filter.cat.interactive';
}[] = [
  { value: 'all', labelKey: 'projects.filter.all' },
  { value: 'web-fullstack', labelKey: 'projects.filter.cat.web' },
  { value: 'ai-automation', labelKey: 'projects.filter.cat.ai' },
  { value: 'data', labelKey: 'projects.filter.cat.data' },
  { value: 'interactive', labelKey: 'projects.filter.cat.interactive' },
];

const statusOptions: {
  value: ProjectStatus | 'all';
  labelKey:
    | 'projects.filter.status.all'
    | 'projects.filter.status.published'
    | 'projects.filter.status.comingSoon';
}[] = [
  { value: 'all', labelKey: 'projects.filter.status.all' },
  { value: 'published', labelKey: 'projects.filter.status.published' },
  { value: 'coming-soon', labelKey: 'projects.filter.status.comingSoon' },
];

export function ProjectsCatalog() {
  return <CatalogView searchParams={useSearchParams()} />;
}

/** Catálogo sem filtros: é o que vai no HTML estático, antes de a URL ser lida no navegador. */
export function ProjectsCatalogFallback() {
  return <CatalogView searchParams={new URLSearchParams()} />;
}

function CatalogView({ searchParams }: { searchParams: Pick<URLSearchParams, 'get'> }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [showAllLab, setShowAllLab] = useState(false);

  const rawCategory = searchParams.get('cat');
  const rawStatus = searchParams.get('status');
  const rawTech = searchParams.get('tech');
  const rawAi = searchParams.get('ia');

  const category: ProjectCategory | 'all' =
    rawCategory && VALID_CATEGORIES.has(rawCategory as ProjectCategory)
      ? (rawCategory as ProjectCategory)
      : 'all';

  const status: ProjectStatus | 'all' =
    rawStatus && VALID_STATUSES.has(rawStatus as ProjectStatus)
      ? (rawStatus as ProjectStatus)
      : 'all';

  const tech = rawTech ? rawTech.trim().toLowerCase() : null;

  const aiUsage: ProjectAiUsage | 'all' =
    rawAi && VALID_AI_USAGES.has(rawAi as ProjectAiUsage) ? (rawAi as ProjectAiUsage) : 'all';

  const updateFilters = (next: {
    category?: ProjectCategory | 'all';
    status?: ProjectStatus | 'all';
    tech?: string | null;
    aiUsage?: ProjectAiUsage | 'all';
  }) => {
    const nextCat = next.category !== undefined ? next.category : category;
    const nextStatus = next.status !== undefined ? next.status : status;
    const nextTech = next.tech !== undefined ? next.tech : tech;
    const nextAi = next.aiUsage !== undefined ? next.aiUsage : aiUsage;

    const params = new URLSearchParams();
    if (nextCat !== 'all') params.set('cat', nextCat);
    if (nextStatus !== 'all') params.set('status', nextStatus);
    if (nextTech) params.set('tech', nextTech);
    if (nextAi !== 'all') params.set('ia', nextAi);

    const qs = params.toString();
    router.replace(qs ? `/projetos?${qs}` : '/projetos', { scroll: false });
  };

  const filtered = projects.filter((project) => {
    if (category !== 'all' && !project.categories.includes(category)) {
      return false;
    }
    if (status !== 'all' && project.status !== status) {
      return false;
    }
    if (tech && !project.techSlugs.includes(tech)) {
      return false;
    }
    if (aiUsage !== 'all' && project.aiUsage !== aiUsage) {
      return false;
    }
    return true;
  });

  const publishedProjects = filtered.filter((p) => p.tier === 'case-study');
  const inProgressProjects = filtered.filter(
    (p) => p.tier === 'concept' || p.status === 'coming-soon',
  );
  const allLabProjects = filtered.filter((p) => p.tier === 'lab');

  const hasFilters =
    category !== 'all' || status !== 'all' || Boolean(tech) || aiUsage !== 'all';

  const labProjects =
    hasFilters || showAllLab
      ? allLabProjects
      : allLabProjects.filter((p) => p.labFeatured);

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {t('projects.page.title')}
        </h1>
      </header>

      {/* Filter bars — horizontally scrollable on narrow touch screens */}
      <div className="mt-8 space-y-3">
        <div
          role="group"
          aria-label={t('projects.filter.category')}
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {categoryOptions.map(({ value, labelKey }) => {
            const active = category === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => updateFilters({ category: value })}
                className={cn(
                  'inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors',
                  active
                    ? 'border-accent bg-accent text-accent-ink'
                    : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
                )}
              >
                {t(labelKey)}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={t('projects.filter.status')}
            className="flex flex-wrap gap-2"
          >
            {statusOptions.map(({ value, labelKey }) => {
              const active = status === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFilters({ status: value })}
                  className={cn(
                    'inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-xs font-medium transition-colors',
                    active
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
                  )}
                >
                  {t(labelKey)}
                </button>
              );
            })}
          </div>

          {tech && (
            <button
              type="button"
              onClick={() => updateFilters({ tech: null })}
              aria-label={t('projects.filter.clearTech')}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-3.5 font-mono text-xs font-medium text-accent hover:bg-accent hover:text-accent-ink"
            >
              <span>
                {t('projects.filter.activeTech')} #{tech}
              </span>
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label={t('projects.filter.aiUsage')}
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 text-xs font-semibold text-muted">
            {t('projects.aiUsage.label')}:
          </span>
          {aiUsageOptions.map(({ value, labelKey }) => {
            const active = aiUsage === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                title={value === 'all' ? undefined : t(`projects.aiUsage.${value}.desc`)}
                onClick={() => updateFilters({ aiUsage: value })}
                className={cn(
                  'inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-xs font-medium transition-colors',
                  active
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
                )}
              >
                {t(labelKey)}
              </button>
            );
          })}
        </div>

        {aiUsage !== 'all' && (
          <p className="max-w-3xl text-xs leading-relaxed text-muted" aria-live="polite">
            {t(`projects.aiUsage.${aiUsage}.desc`)}
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
          <p className="text-sm text-muted">{t('projects.empty')}</p>
          {hasFilters && (
            <Button
              variant="outline"
              onClick={() =>
                updateFilters({ category: 'all', status: 'all', tech: null, aiUsage: 'all' })
              }
              className="mt-4"
            >
              {t('projects.filter.reset')}
            </Button>
          )}
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {publishedProjects.length > 0 && (
            <section aria-labelledby="projects-featured-heading">
              <h2
                id="projects-featured-heading"
                className="font-display text-xl font-bold text-ink sm:text-2xl"
              >
                {t('projects.section.featured')}
              </h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {publishedProjects.map((project, index) => (
                  <ProjectCard key={project.slug} project={project} priority={index === 0} />
                ))}
              </div>
            </section>
          )}

          {inProgressProjects.length > 0 && (
            <section
              aria-labelledby="projects-in-progress-heading"
              className="border-t border-line pt-12"
            >
              <div className="rounded-3xl border border-dashed border-line-strong bg-surface/40 p-5 sm:p-7">
                <h2
                  id="projects-in-progress-heading"
                  className="font-display text-lg font-bold text-ink sm:text-xl"
                >
                  {t('projects.section.inProgress')}
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  {t('projects.section.inProgressSubtitle')}
                </p>
                <div className="mt-5 grid gap-5 opacity-95 md:grid-cols-2">
                  {inProgressProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} compact />
                  ))}
                </div>
              </div>
            </section>
          )}

          {allLabProjects.length > 0 && (
            <section aria-labelledby="projects-lab-heading" className="border-t border-line pt-12">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2
                    id="projects-lab-heading"
                    className="font-display text-xl font-bold text-ink sm:text-2xl"
                  >
                    {t('projects.section.lab')}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">{t('projects.section.labSubtitle')}</p>
                </div>

                {!hasFilters && allLabProjects.length > 5 && (
                  <div
                    role="group"
                    aria-label={t('projects.section.lab')}
                    className="inline-flex w-fit items-center gap-1 rounded-full border border-line bg-surface p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={!showAllLab}
                      onClick={() => setShowAllLab(false)}
                      className={cn(
                        'min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors',
                        !showAllLab
                          ? 'bg-accent text-accent-ink'
                          : 'text-muted hover:text-ink',
                      )}
                    >
                      {t('projects.lab.featured')} ({allLabProjects.filter((p) => p.labFeatured).length})
                    </button>
                    <button
                      type="button"
                      aria-pressed={showAllLab}
                      onClick={() => setShowAllLab(true)}
                      className={cn(
                        'min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors',
                        showAllLab
                          ? 'bg-accent text-accent-ink'
                          : 'text-muted hover:text-ink',
                      )}
                    >
                      {t('projects.lab.all')} ({allLabProjects.length})
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {labProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} compact />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}

