'use client';

import { Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { useLanguage } from '@/i18n/languageContext';

export function TestimonialsSection() {
  const { t } = useLanguage();

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="home-testimonials-heading"
      className="bg-surface py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2
            id="home-testimonials-heading"
            className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {t('testimonials.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-raised p-6"
            >
              <div>
                <Quote size={18} className="text-muted" aria-hidden="true" />
                <blockquote className="mt-3 text-sm leading-relaxed text-ink">
                  “{item.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="text-sm font-semibold text-ink">{item.author}</p>
                <p className="text-xs text-muted">
                  {item.company ? `${item.role} · ${item.company}` : item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
