
'use client';

import { ArrowRight, Check, ChevronDown, Clock, Layers } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { projects } from '@/data/projects';
import { processSteps, serviceFaqs, serviceOffers } from '@/data/services';
import { useLanguage } from '@/i18n/languageContext';

export function ServicesView() {
  const { t } = useLanguage();

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {t('services.page.title')}
        </h1>
      </header>

      {/* 3 Offers */}
      <section aria-label={t('services.page.title')} className="mt-10 grid gap-6 lg:grid-cols-3">
        {serviceOffers.map((offer) => (
          <article
            key={offer.id}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-muted">
                <Layers size={18} aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-ink">
                {t(offer.titleKey)}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-muted">
                  <Clock size={12} className="text-muted" aria-hidden="true" />
                  <span>
                    {t('services.timelineLabel')}: {t(offer.timelineKey)}
                  </span>
                </span>
                {offer.startingPrice?.trim() && (
                  <span className="inline-flex items-center rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-ink">
                    {t('services.startingFromLabel')} {offer.startingPrice}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <h3 className="text-xs font-semibold text-muted">
                  {t('services.audienceLabel')}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{t(offer.forKey)}</p>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <h3 className="text-xs font-semibold text-ink">
                  {t('services.deliverablesLabel')}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-muted">
                  {offer.deliverablesKeys.map((key) => (
                    <li key={key} className="flex items-start gap-2">
                      <Check size={15} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                      <span className="leading-relaxed">{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-4">
              <p className="text-xs font-medium text-muted">{t('services.examplesLabel')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {offer.relatedProjectSlugs.map((slug) => {
                  const proj = projects.find((item) => item.slug === slug);
                  if (!proj) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/projetos/${slug}`}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-line bg-canvas px-3 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {t(proj.titleKey)}
                    </Link>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Process */}
      <section aria-labelledby="services-process-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="services-process-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('services.process.title')}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
          {t('services.process.subtitle')}
        </p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.number} className="rounded-2xl border border-line bg-surface p-6">
              <span className="font-display text-sm font-bold text-muted">{step.number}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">
                {t(step.titleKey)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(step.descKey)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section aria-labelledby="services-faq-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="services-faq-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('services.faq.title')}
        </h2>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {serviceFaqs.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-2xl border border-line bg-surface p-5 open:bg-raised"
            >
              <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink">
                <span>{t(faq.questionKey)}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-muted transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(faq.answerKey)}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-surface p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">{t('services.cta.title')}</h2>
          <p className="mt-1 text-sm text-muted">{t('contact.direct.response')}</p>
        </div>
        <Button asChild>
          <Link href="/contato">
            <span>{t('services.cta.button')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </main>
  );
}

