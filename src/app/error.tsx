'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/languageContext';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const { t } = useLanguage();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="mx-auto flex max-w-2xl flex-col items-start px-4 py-24 sm:px-6"
    >
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {t('error.title')}
      </h1>
      <p className="mt-3 text-base text-muted">{t('error.description')}</p>
      <Button onClick={() => retry()} className="mt-8">
        {t('error.reload')}
      </Button>
    </main>
  );
}
