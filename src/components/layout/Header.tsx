'use client';

import { FileDown, Menu, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { AudienceSwitch } from '@/features/audience/AudienceSwitch';
import { useAudience } from '@/features/audience/audienceContext';
import { ThemeToggle } from '@/features/theme/ThemeToggle';
import { LanguageSwitch } from '@/i18n/LanguageSwitch';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onOpenCommand: () => void;
}

const navItems = [
  { href: '/', labelKey: 'nav.home' as const },
  { href: '/projetos', labelKey: 'nav.projects' as const },
  { href: '/servicos', labelKey: 'nav.services' as const },
  { href: '/sobre', labelKey: 'nav.about' as const },
  { href: '/contato', labelKey: 'nav.contact' as const },
];

export function Header({ onOpenCommand }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const { audience } = useAudience();

  const emphasizedPaths: Record<string, string[]> = {
    companies: ['/projetos', '/sobre'],
    freelance: ['/servicos', '/contato'],
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        {t('skip.content')}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label="Yuri Cardoso — início"
          className="inline-flex min-h-[44px] items-center rounded-lg pr-2 text-ink transition-opacity hover:opacity-80"
        >
          <Logo size="md" showName nameClassName="hidden whitespace-nowrap sm:inline" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={t('nav.main')} className="hidden items-center gap-1 lg:flex">
          {navItems.map(({ href, labelKey }) => {
            const active = isActive(href);
            const emphasized = emphasizedPaths[audience]?.includes(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2.5 text-sm transition-colors xl:px-3.5',
                  active
                    ? 'bg-accent-soft font-semibold text-accent'
                    : emphasized
                      ? 'font-medium text-ink hover:bg-surface'
                      : 'text-muted hover:bg-surface hover:text-ink',
                )}
              >
                {t(labelKey)}
              </Link>
            );
          })}
        </nav>

        {/* Global controls */}
        <div className="flex items-center gap-2">
          <AudienceSwitch compact idSuffix="desktop-nav" className="hidden lg:inline-flex" />

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label={t('command.trigger')}
            className="hidden min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:bg-raised hover:text-ink lg:inline-flex"
          >
            <Search size={14} aria-hidden="true" />
            <kbd className="hidden xl:inline-block rounded border border-line bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-muted">
              {t('command.shortcut')}
            </kbd>
          </button>

          <LanguageSwitch />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-raised lg:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile bottom-sheet navigation */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="bottom" className="px-5 pb-6 pt-5">
          <SheetHeader className="border-b border-line pb-4">
            <SheetTitle className="flex items-center">
              <Logo size="sm" showName />
            </SheetTitle>
          </SheetHeader>

          <nav aria-label={t('nav.main')} className="mt-4 grid gap-1.5">
            {navItems.map(({ href, labelKey }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors',
                    active
                      ? 'bg-accent-soft text-accent'
                      : 'bg-surface text-ink hover:bg-canvas',
                  )}
                >
                  <span>{t(labelKey)}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 space-y-4 border-t border-line pt-5">
            <div>
              <p className="mb-2 text-xs font-medium text-muted">{t('audience.label')}</p>
              <AudienceSwitch idSuffix="mobile-nav" className="w-full justify-between" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LanguageSwitch />
                <ThemeToggle showLabel />
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommand();
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink"
              >
                <Search size={15} aria-hidden="true" />
                <span>{t('command.trigger')}</span>
              </button>
            </div>

            <Button asChild variant="outline" className="w-full">
              <a href={resumeUrl} download>
                <FileDown size={16} aria-hidden="true" />
                <span>{t('resume.download')}</span>
              </a>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
