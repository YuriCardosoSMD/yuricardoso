
'use client';

import { Award, Briefcase, CalendarDays, FileDown, Globe, GraduationCap, MapPin } from 'lucide-react';
import Image from 'next/image';
import { SocialLinks } from '@/components/SocialLinks';
import { StackSection } from '@/components/StackSection';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { certificateGroups } from '@/data/certificates';
import { education } from '@/data/education';
import { events } from '@/data/events';
import { experiences } from '@/data/experiences';
import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';
import { cn } from '@/lib/utils';

export function AboutView() {
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Editorial Bio + Photo */}
      <section className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t('about.page.title')}
          </h1>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-ink">{t('about.bio.title')}</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>{t('about.bio.p1')}</p>
              <p>{t('about.bio.p2')}</p>
              <p>{t('about.bio.p3')}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <Button asChild>
                <a href={resumeUrl} download>
                  <FileDown size={16} aria-hidden="true" />
                  <span>{t('resume.download')}</span>
                </a>
              </Button>
              <SocialLinks />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-3xl border border-line bg-surface p-3">
            <Image
              src={profile.photoUrl}
              alt={t('about.photoAlt')}
              width={400}
              height={500}
              sizes="(max-width: 1024px) 100vw, 384px"
              priority
              className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Bento quick facts */}
      <section aria-label={t('about.bio.title')} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <MapPin size={16} className="text-muted" aria-hidden="true" />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.locationLabel')}</p>
          <p className="mt-1 text-sm font-semibold text-ink">{t('about.facts.locationValue')}</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-[#22c55e] dark:bg-[#4ade80]"
            aria-hidden="true"
          />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.availabilityLabel')}</p>
          <p className="mt-1 text-sm font-semibold text-ink">{t('availability.status')}</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <Globe size={16} className="text-muted" aria-hidden="true" />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.languagesLabel')}</p>
          <ul className="mt-1 space-y-1 text-sm font-semibold text-ink">
            <li>· {t('about.facts.languages.pt')}</li>
            <li>· {t('about.facts.languages.en')}</li>
            <li>· {t('about.facts.languages.esfr')}</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <Briefcase size={16} className="text-muted" aria-hidden="true" />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.focusLabel')}</p>
          <p className="mt-1 text-sm font-semibold text-ink">{t('about.facts.focusValue')}</p>
        </div>
      </section>

      {/* Timeline: Experiences + Education */}
      <section aria-labelledby="about-timeline-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="about-timeline-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('about.timeline.title')}
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-muted">
              <Briefcase size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.work')}</span>
            </h3>
            <div className="space-y-4 border-l-2 border-line-strong pl-5">
              {experiences.map((exp) => (
                <article
                  key={exp.key}
                  className={cn(
                    'rounded-2xl border bg-surface p-5',
                    exp.highlight ? 'border-accent/40 ring-1 ring-accent/20' : 'border-line',
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="flex flex-wrap items-center gap-2 font-display text-lg font-bold text-ink">
                      <span>{t(`experience.${exp.key}.role`)}</span>
                      {exp.current && (
                        <Badge variant="accent">{t('experience.badge.current')}</Badge>
                      )}
                    </h4>
                    <span className="text-xs text-muted">
                      {t(`experience.${exp.key}.period`)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-muted">{exp.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t(`experience.${exp.key}.description`)}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-muted">
              <GraduationCap size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.education')}</span>
            </h3>
            <div className="space-y-4 border-l-2 border-line-strong pl-5">
              {education.map((edu) => (
                <article key={edu.key} className="rounded-2xl border border-line bg-surface p-5">
                  <span className="text-xs text-muted">
                    {t(`education.${edu.key}.period`)}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold text-ink">
                    {t(`education.${edu.key}.course`)}
                  </h4>
                  <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stack with practical context */}
      <section aria-labelledby="about-stack-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="about-stack-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('home.stack.title')}
        </h2>
        <div className="mt-8">
          <StackSection />
        </div>
      </section>

      {/* Certifications & Events */}
      <section aria-labelledby="about-certs-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="about-certs-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('about.certifications.title')}
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certificateGroups.map(({ key, items }) => (
            <div key={key} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-display text-base font-bold text-ink">
                {t(`certificate.${key}`)}
              </h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => {
                  const provider =
                    'key' in item.provider ? t(item.provider.key) : item.provider.text;
                  return (
                    <li
                      key={item.key}
                      className="flex items-start gap-3 rounded-xl bg-canvas/70 p-3"
                    >
                      <Award size={16} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-ink">{t(item.name)}</p>
                        <p className="mt-0.5 text-xs text-muted">{provider}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-10 font-display text-xl font-bold text-ink">
          {t('about.events.title')}
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {events.map((item) => {
            const desc = 'key' in item.provider ? t(item.provider.key) : item.provider.text;
            return (
              <div
                key={item.key}
                className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5"
              >
                <CalendarDays size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-ink">{t(item.name)}</p>
                  <p className="mt-0.5 text-xs text-muted">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

