'use client';

import './globals.css';
import { resolveInitialLanguage, translations } from '@/i18n/languageContext';

/** Substitui o layout raiz quando ele mesmo falha, por isso não há providers aqui. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const language =
    typeof window === 'undefined'
      ? 'pt-BR'
      : resolveInitialLanguage(window.location.hash, window.location.search);
  const dictionary = translations[language];

  return (
    <html lang={language} className="dark">
      <body className="bg-canvas text-ink">
        <title>{dictionary['error.title']}</title>
        <main className="mx-auto max-w-2xl px-4 py-24">
          <h1 className="text-3xl font-bold">{dictionary['error.title']}</h1>
          <p className="mt-3 text-muted">{dictionary['error.description']}</p>
          <button
            type="button"
            onClick={() => retry()}
            className="mt-8 min-h-[44px] cursor-pointer rounded-full bg-accent px-5 text-sm font-medium text-accent-ink"
          >
            {dictionary['error.reload']}
          </button>
        </main>
      </body>
    </html>
  );
}
