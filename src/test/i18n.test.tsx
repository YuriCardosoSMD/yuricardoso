import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageProvider } from '../i18n/LanguageProvider';
import { LanguageSwitch } from '../i18n/LanguageSwitch';
import { enUS } from '../i18n/en-US';
import { useLanguage } from '../i18n/languageContext';
import { ptBR } from '../i18n/pt-BR';

function Consumer() {
  const { language, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="headline">{t('hero.headline.companies')}</span>
      <LanguageSwitch />
    </div>
  );
}

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('mantém paridade exata de chaves não vazias entre pt-BR e en-US', () => {
    const ptKeys = Object.keys(ptBR).sort();
    const enKeys = Object.keys(enUS).sort();
    expect(enKeys).toEqual(ptKeys);

    for (const key of ptKeys) {
      expect(ptBR[key as keyof typeof ptBR].trim().length).toBeGreaterThan(0);
      expect(enUS[key as keyof typeof enUS].trim().length).toBeGreaterThan(0);
    }
  });

  it('usa pt-BR por padrão na primeira visita e alterna para en-US com persistência', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('pt-BR');
    expect(document.documentElement.lang).toBe('pt-BR');

    await user.click(screen.getByRole('button', { name: 'English (US)' }));

    expect(screen.getByTestId('lang')).toHaveTextContent('en-US');
    expect(document.documentElement.lang).toBe('en-US');
    expect(localStorage.getItem('language')).toBe('en-US');
    expect(screen.getByTestId('headline')).toHaveTextContent(enUS['hero.headline.companies']);
  });

  it('aceita sobrescrita via ?lang=en na hash URL', () => {
    window.history.replaceState(null, '', '/#/?lang=en');
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('en-US');
  });

  it('mantém arquivos de código em UTF-8 sem BOM e sem mojibake (Ã, â€, Â)', () => {
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return walk(full);
        return /\.(ts|tsx|css|html|md)$/.test(entry.name) && entry.name !== 'i18n.test.tsx'
          ? [full]
          : [];
      });

    const targets = [
      path.resolve(process.cwd(), 'src/app/layout.tsx'),
      path.resolve(process.cwd(), 'README.md'),
      ...walk(path.resolve(process.cwd(), 'src')),
    ];

    const mojibakePattern = /(Ã|â€|Â)/;
    for (const file of targets) {
      const buf = fs.readFileSync(file);
      const hasBom = buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
      expect(hasBom, `BOM encontrado em ${file}`).toBe(false);
      const content = buf.toString('utf8');
      expect(mojibakePattern.test(content), `Mojibake encontrado em ${file}`).toBe(false);
    }
  });
});
