
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProjectsCatalog } from '@/components/sections/projects-catalog';

export const metadata: Metadata = {
  alternates: { canonical: '/projetos' },
  title: 'Projetos',
  description:
    'Estudos de caso, projetos conceituais em IA e dados, e laboratório de aplicações web de Yuri Cardoso.',
};

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm text-muted">Carregando projetos...</p>
        </main>
      }
    >
      <ProjectsCatalog />
    </Suspense>
  );
}

