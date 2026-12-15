'use client';

import type { CSSProperties } from 'react';
import { tools } from '@/data/tools';
import { useLanguage } from '@/i18n/languageContext';

type ToolTileStyle = CSSProperties & {
  '--tool-glow': string;
};

export function ToolsStrip() {
  const { t } = useLanguage();

  return (
    <div className="text-center">
      <h2 className="font-display text-lg font-semibold text-ink sm:text-xl">
        {t('home.tools.title.lead')}{' '}
        <span className="font-bold text-accent">{t('home.tools.title.highlight')}</span>
      </h2>

      <ul
        aria-label={t('home.tools.aria')}
        className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3 sm:gap-4"
      >
        {tools.map((tool) => {
          const displayLabel = tool.label ?? tool.name;
          const tileStyle: ToolTileStyle = {
            background: tool.background,
            '--tool-glow': tool.glow,
          };

          return (
            <li key={tool.id}>
              <span
                style={tileStyle}
                className="group relative flex h-16 w-16 flex-col items-center justify-center overflow-hidden rounded-2xl shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-110 hover:shadow-[0_10px_24px_-6px_var(--tool-glow)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:h-[72px] sm:w-[72px]"
              >
                <span className="sr-only">{tool.name}</span>
                <svg
                  viewBox={tool.viewBox}
                  aria-hidden="true"
                  className="h-8 w-8 transition-transform duration-200 ease-out group-hover:-translate-y-2.5 group-hover:scale-75 motion-reduce:transition-none sm:h-9 sm:w-9"
                  fill={tool.color}
                >
                  {tool.paths.map((d) => (
                    <path key={d.slice(0, 24)} d={d} />
                  ))}
                </svg>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1 bottom-2 translate-y-2 truncate text-center text-[10px] font-semibold leading-none tracking-tight opacity-0 transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                  style={{ color: tool.color }}
                >
                  {displayLabel}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
