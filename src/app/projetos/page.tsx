
import type { Metadata } from 'next';
import { Suspense } from 'react';
import {
  ProjectsCatalog,
  ProjectsCatalogFallback,
} from '@/components/sections/projects-catalog';

export const metadata: Metadata = {
  alternates: { canonical: '/projetos' },
  title: 'Projetos',
  description:
    'Estudos de caso, projetos conceituais em IA e dados, e laboratório de aplicações web de Yuri Cardoso.',
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<ProjectsCatalogFallback />}>
      <ProjectsCatalog />
    </Suspense>
  );
}

