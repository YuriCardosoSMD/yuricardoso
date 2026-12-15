'use client';

import { FileDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { SocialLinks } from '@/components/SocialLinks';
import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';
import { cn } from '@/lib/utils';

export function Footer() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const year = new Date().getFullYear();
  const hideTopBorder = pathname === '/';

  return (
    <footer className={cn('bg-surface', !hideTopBorder && 'border-t border-line')}>
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pb-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <Logo size="sm" showName />
            <p className="max-w-md text-sm text-muted">{t('availability.status')}</p>
            <p className="text-xs text-muted">{t('footer.tagline')}</p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <SocialLinks />
            <a
              href={resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <FileDown size={16} aria-hidden="true" />
              <span>{t('resume.download')}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name} · {profile.city} · {t('footer.rights')}
          </p>
          <nav aria-label={t('nav.main')} className="flex flex-wrap gap-4">
            <Link href="/" className="hover:text-ink">
              {t('nav.home')}
            </Link>
            <Link href="/projetos" className="hover:text-ink">
              {t('nav.projects')}
            </Link>
            <Link href="/servicos" className="hover:text-ink">
              {t('nav.services')}
            </Link>
            <Link href="/sobre" className="hover:text-ink">
              {t('nav.about')}
            </Link>
            <Link href="/contato" className="hover:text-ink">
              {t('nav.contact')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
