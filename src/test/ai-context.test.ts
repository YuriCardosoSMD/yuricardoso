import { describe, expect, it } from 'vitest';
import { buildPortfolioContext, PORTFOLIO_SYSTEM_PROMPT } from '@/data/ai-context';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

describe('ai-context', () => {
  it('consolida perfil, projetos e regras estritas no system prompt', () => {
    const context = buildPortfolioContext();

    expect(context).toContain(profile.name);
    expect(context).toContain(profile.email);
    expect(context).toContain(profile.resumeUrl);

    for (const project of projects) {
      expect(context).toContain(`/projetos/${project.slug}`);
    }

    expect(PORTFOLIO_SYSTEM_PROMPT).toContain('Responda APENAS com base nos dados factuais');
  });
});
