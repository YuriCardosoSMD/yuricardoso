
'use client';

import { Check, Clock, Copy, FileDown, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { SocialLinks } from '@/components/SocialLinks';
import { ContactForm } from '@/components/sections/contact-form';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';

export function ContactView() {
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {t('contact.page.title')}
        </h1>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-display text-xl font-bold text-ink">
              {t('contact.direct.title')}
            </h2>

            <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Mail size={14} aria-hidden="true" />
                <span>{t('social.email')}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-sm font-medium text-ink hover:text-accent"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {copiedEmail ? (
                    <Check size={14} className="text-accent" aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{t('social.copyEmail')}</span>
                </button>
              </div>
              <p
                role="status"
                aria-live="polite"
                className="mt-2 min-h-[1rem] text-xs font-medium text-accent"
              >
                {copiedEmail ? t('social.copied') : ''}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-muted">{t('contact.direct.alternatives')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp · {profile.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-muted">
              <p className="flex items-center gap-2.5">
                <MapPin size={15} className="shrink-0 text-muted" aria-hidden="true" />
                <span>{profile.city}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock size={15} className="shrink-0 text-muted" aria-hidden="true" />
                <span>{t('contact.direct.timezone')}</span>
              </p>
              <p className="text-xs">{t('contact.direct.response')}</p>
            </div>

            <div className="mt-6 space-y-4 border-t border-line pt-5">
              <SocialLinks />
              <Button asChild variant="outline" className="w-full">
                <a href={resumeUrl} download>
                  <FileDown size={15} aria-hidden="true" />
                  <span>{t('resume.download')}</span>
                </a>
              </Button>
            </div>
          </div>
        </aside>

        {/* Full Stack Contact Form (React 19 useActionState + Zod + Server Action + Resend) */}
        <section
          aria-labelledby="contact-form-heading"
          className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
        >
          <h2 id="contact-form-heading" className="font-display text-xl font-bold text-ink">
            {t('contact.form.title')}
          </h2>

          <ContactForm />
        </section>
      </div>
    </main>
  );
}

