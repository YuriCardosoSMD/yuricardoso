import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yuricardososmd.github.io';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${siteUrl}/projetos`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/servicos`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/sobre`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/contato`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/projetos/${project.slug}`,
    changeFrequency: 'monthly',
    priority: project.featured ? 0.8 : 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
