import { ArrowLeft, FolderGit2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-base text-muted">
        O endereço acessado não existe ou foi movido para uma nova rota.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Voltar para o início</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projetos">
            <FolderGit2 size={15} aria-hidden="true" />
            <span>Ver projetos</span>
          </Link>
        </Button>
      </div>
    </main>
  );
}
