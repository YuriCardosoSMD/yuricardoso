import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getResumeUrl, profile } from '@/data/profile';
import { supportedLanguages } from '@/i18n/languageContext';

describe('currículo por idioma', () => {
  it('sempre aponta para um PDF que existe em public/', () => {
    for (const language of supportedLanguages) {
      const file = path.resolve(process.cwd(), 'public', getResumeUrl(language).slice(1));
      expect(fs.existsSync(file), `${language}: ${file}`).toBe(true);
    }
  });

  it('usa o PDF em português enquanto não houver versão em inglês', () => {
    expect(getResumeUrl('pt-BR')).toBe(profile.resumeUrl);
    expect(getResumeUrl('en-US')).toBe(profile.resumeUrlEn ?? profile.resumeUrl);
  });
});
