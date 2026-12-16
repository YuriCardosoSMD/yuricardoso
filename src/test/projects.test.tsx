
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { profile } from '@/data/profile';
import { featuredProjects, projects } from '@/data/projects';

describe('Projects showcase & real public assets', () => {
  it('garante slugs únicos e 3 projetos em destaque publicados', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(featuredProjects).toHaveLength(3);
    expect(featuredProjects.every((p) => p.status === 'published')).toBe(true);
  });

  it('mantém os 4 projetos conceituais marcados como coming-soon sem links falsos', () => {
    const concepts = projects.filter((p) => p.tier === 'concept');
    expect(concepts.map((p) => p.slug).sort()).toEqual([
      'almoxarifado-saas',
      'curadoria-copilot',
      'pulso-fortaleza',
      'triagem-helpdesk-ia',
    ]);

    for (const concept of concepts) {
      expect(concept.status).toBe('coming-soon');
      expect(concept.featured).not.toBe(true);
      expect(concept.repoUrl).toBeUndefined();
      expect(concept.demoUrl).toBeUndefined();
      expect(concept.liveUrl).toBeUndefined();
    }
  });

  it('verifica que todo demoUrl aponta para /demos/<pasta>/index.html e existe em public/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const resumeFile = path.join(publicDir, profile.resumeUrl.replace(/^\//, ''));
    expect(fs.existsSync(resumeFile)).toBe(true);

    const demoProjects = projects.filter((p) => Boolean(p.demoUrl));
    expect(demoProjects.length).toBe(10);
    for (const proj of demoProjects) {
      expect(proj.demoUrl).toMatch(/^\/demos\/[^/]+\/index\.html$/);
      const target = path.join(publicDir, proj.demoUrl!.replace(/^\//, ''));
      expect(fs.existsSync(target)).toBe(true);
    }
  });

  it('classifica o uso de IA em todos os projetos publicados (e não nos conceituais)', () => {
    for (const project of projects) {
      if (project.status === 'published') {
        expect(['manual', 'assisted', 'ai-led']).toContain(project.aiUsage);
      } else {
        expect(project.aiUsage).toBeUndefined();
      }
    }
  });

  it('inclui os três novos estudos de caso publicados com repositório e sem métricas ou liveUrl inventados', () => {
    const newSlugs = [
      'api-clientes-viacep',
      'api-inteligente-orcamento',
      'curriculoia-ats-checker',
    ];

    for (const slug of newSlugs) {
      const proj = projects.find((p) => p.slug === slug);
      expect(proj).toBeDefined();
      expect(proj!.tier).toBe('case-study');
      expect(proj!.status).toBe('published');
      expect(proj!.repoUrl).toMatch(/^https:\/\/github\.com\//);
      expect(proj!.resultsKeys).toBeUndefined();
      expect(proj!.liveUrl).toBeUndefined();
    }
  });

  it('destaca o sistema-iprede como 1º projeto em destaque privado sem links públicos', () => {
    expect(featuredProjects[0]?.slug).toBe('sistema-iprede');
    const iprede = projects.find((p) => p.slug === 'sistema-iprede');
    expect(iprede).toBeDefined();
    expect(iprede!.tier).toBe('case-study');
    expect(iprede!.status).toBe('published');
    expect(iprede!.featured).toBe(true);
    expect(iprede!.repoUrl).toBeUndefined();
    expect(iprede!.liveUrl).toBeUndefined();
    expect(iprede!.demoUrl).toBeUndefined();
    expect(iprede!.resultsKeys).toBeUndefined();
  });
});
