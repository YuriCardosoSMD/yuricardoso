'use client';

import {
  ArrowRight,
  Bot,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Globe,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { useAudience } from '@/features/audience/audienceContext';
import { useTheme } from '@/features/theme/themeContext';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const pageRoutes = [
  { href: '/', labelKey: 'nav.home' as const },
  { href: '/projetos', labelKey: 'nav.projects' as const },
  { href: '/servicos', labelKey: 'nav.services' as const },
  { href: '/sobre', labelKey: 'nav.about' as const },
  { href: '/contato', labelKey: 'nav.contact' as const },
];

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const { dark, toggleTheme } = useTheme();
  const { toggleAudience } = useAudience();
  const { openAssistant } = useAssistant();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const runAndClose = (fn: () => void) => {
    fn();
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title={t('command.trigger')}>
      <CommandInput placeholder={t('command.placeholder')} />
      <CommandList>
        <CommandEmpty>{t('command.empty')}</CommandEmpty>

        <CommandGroup heading="IA">
          <CommandItem
            value="assistente ai ia chat perguntas"
            onSelect={() => runAndClose(() => openAssistant())}
          >
            <span className="flex items-center gap-2.5">
              <Bot className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                {language === 'pt-BR'
                  ? 'Abrir Assistente de IA'
                  : 'Open AI Portfolio Assistant'}
              </span>
            </span>
            <CommandShortcut>AI</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t('command.group.pages')}>
          {pageRoutes.map(({ href, labelKey }) => (
            <CommandItem
              key={href}
              value={`${t(labelKey)} ${href}`}
              onSelect={() => runAndClose(() => router.push(href))}
            >
              <span className="flex items-center gap-2.5">
                <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{t(labelKey)}</span>
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t('command.group.projects')}>
          {projects.map((project) => {
            const title = t(project.titleKey);
            const meta =
              project.status === 'coming-soon'
                ? t('projects.status.comingSoon')
                : project.year;
            return (
              <CommandItem
                key={project.slug}
                value={`${title} ${project.slug} ${meta}`}
                onSelect={() =>
                  runAndClose(() => router.push(`/projetos/${project.slug}`))
                }
              >
                <span className="flex items-center gap-2.5">
                  <FolderGit2 className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>{title}</span>
                </span>
                <span className="text-xs text-muted">{meta}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t('command.group.actions')}>
          <CommandItem
            value={t('command.action.toggleTheme')}
            onSelect={() => runAndClose(() => toggleTheme())}
          >
            <span className="flex items-center gap-2.5">
              {dark ? (
                <Sun className="h-4 w-4 text-muted" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-muted" aria-hidden="true" />
              )}
              <span>{t('command.action.toggleTheme')}</span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.toggleLang')}
            onSelect={() =>
              runAndClose(() =>
                setLanguage(language === 'pt-BR' ? 'en-US' : 'pt-BR'),
              )
            }
          >
            <span className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>{t('command.action.toggleLang')}</span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.toggleAudience')}
            onSelect={() => runAndClose(() => toggleAudience())}
          >
            <span className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>{t('command.action.toggleAudience')}</span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.copyEmail')}
            onSelect={() => {
              navigator.clipboard?.writeText(profile.email).catch(() => {});
              setCopiedEmail(true);
              window.setTimeout(() => setCopiedEmail(false), 2000);
            }}
          >
            <span className="flex items-center gap-2.5">
              {copiedEmail ? (
                <Check className="h-4 w-4 text-accent" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
              )}
              <span>
                {copiedEmail ? t('social.copied') : t('command.action.copyEmail')}
              </span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.downloadCv')}
            onSelect={() =>
              runAndClose(() => {
                const link = document.createElement('a');
                link.href = resumeUrl;
                link.download = '';
                link.click();
              })
            }
          >
            <span className="flex items-center gap-2.5">
              <FileDown className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>{t('command.action.downloadCv')}</span>
            </span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
