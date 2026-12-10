import fs from 'node:fs';
import path from 'node:path';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { domMax, LazyMotion } from 'motion/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../features/theme/ThemeProvider';
import { ThemeToggle } from '../features/theme/ThemeToggle';
import { LanguageProvider } from '../i18n/LanguageProvider';

describe('ThemeProvider & ThemeToggle', () => {
  let changeListener: ((event: MediaQueryListEvent) => void) | null = null;
  let prefersDark = false;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.head.innerHTML =
      '<meta name="theme-color" content="#f6f5fa" media="(prefers-color-scheme: light)" />' +
      '<meta name="theme-color" content="#110f17" media="(prefers-color-scheme: dark)" />';
    changeListener = null;
    prefersDark = false;

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('dark') ? prefersDark : false,
        media: query,
        addEventListener: (_: string, cb: (event: MediaQueryListEvent) => void) => {
          if (query.includes('dark')) changeListener = cb;
        },
        removeEventListener: vi.fn(),
      })),
    );
  });

  function renderThemeToggle() {
    return render(
      <LazyMotion features={domMax}>
        <LanguageProvider>
          <ThemeProvider>
            <ThemeToggle />
          </ThemeProvider>
        </LanguageProvider>
      </LazyMotion>,
    );
  }

  it('detecta prefers-color-scheme quando não há preferência salva', () => {
    prefersDark = true;
    renderThemeToggle();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#110f17',
    );
  });

  it('migra a chave legada darkMode do localStorage', () => {
    localStorage.setItem('darkMode', 'ativado');
    renderThemeToggle();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('alterna tema ao clicar, persiste em localStorage("theme") e ignora mudança do sistema depois disso', async () => {
    const user = userEvent.setup();
    renderThemeToggle();

    const btn = screen.getByRole('button', { name: 'Ativar modo escuro' });
    await user.click(btn);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#110f17',
    );

    // System preference change should be ignored once explicit preference is saved
    changeListener?.({ matches: false } as MediaQueryListEvent);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('acompanha prefers-color-scheme em tempo real quando não há preferência salva', () => {
    renderThemeToggle();
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    prefersDark = true;
    act(() => {
      changeListener?.({ matches: true } as MediaQueryListEvent);
    });
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('define tokens de paleta roxa e --font-logo no @theme de src/app/globals.css', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/app/globals.css'), 'utf8');
    for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
      expect(css).toContain(`--color-brand-${step}:`);
    }
    expect(css).toContain('--font-logo:');
    expect(css).toContain('--font-space-grotesk');
    expect(css).not.toContain('Bricolage');
    expect(css).toContain('--accent: var(--color-brand-700)');
    expect(css).toContain('--accent: var(--color-brand-400)');
  });
});
