'use client';

import { ArrowLeftRight, CloudSun, Film } from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

interface ProjectVisualProps {
  project: Project;
  className?: string;
  priority?: boolean;
}

function BlueprintSvg({
  nodes,
  codeTag,
}: {
  nodes: string[];
  codeTag: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-line-strong bg-canvas/70 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium text-signal-ink">
          {codeTag}
        </span>
        <span className="font-mono text-[10px] text-muted">SPEC // SVG</span>
      </div>

      <svg
        viewBox="0 0 360 110"
        role="img"
        aria-hidden="true"
        className="my-2 h-24 w-full text-ink"
      >
        <defs>
          <marker
            id="bp-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" className="text-accent" />
          </marker>
        </defs>

        {nodes.slice(0, 4).map((label, idx) => {
          const positions = [
            { x: 10, y: 12 },
            { x: 194, y: 12 },
            { x: 10, y: 66 },
            { x: 194, y: 66 },
          ];
          const pos = positions[idx];
          return (
            <g key={label} transform={`translate(${pos.x}, ${pos.y})`}>
              <rect
                width="156"
                height="32"
                rx="8"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeDasharray="4 3"
                strokeWidth="1.2"
              />
              <circle
                cx="14"
                cy="16"
                r="3.5"
                fill={idx === 3 ? 'var(--signal)' : 'var(--accent)'}
              />
              <text
                x="26"
                y="20"
                fill="var(--fg-ink)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Connection lines */}
        <line
          x1="166"
          y1="28"
          x2="190"
          y2="28"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          markerEnd="url(#bp-arrow)"
        />
        <line
          x1="272"
          y1="44"
          x2="272"
          y2="62"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          markerEnd="url(#bp-arrow)"
        />
        <line
          x1="194"
          y1="82"
          x2="170"
          y2="82"
          stroke="var(--signal-ink)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          markerEnd="url(#bp-arrow)"
        />
      </svg>

      <div className="flex items-center justify-between font-mono text-[10px] text-muted">
        <span>01 → 04</span>
        <span>ARCHITECTURE DRAFT</span>
      </div>
    </div>
  );
}

export function ProjectVisual({ project, className, priority = false }: ProjectVisualProps) {
  const { t } = useLanguage();

  if (project.preview === 'image' && project.image) {
    return (
      <div
        className={cn(
          'relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-canvas',
          className,
        )}
      >
        <Image
          src={project.image}
          alt={project.altKey ? t(project.altKey) : t(project.titleKey)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    );
  }

  if (project.preview === 'portfolio-ui') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas p-4',
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-line pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-brand-700 font-logo text-[10px] leading-none tracking-[-0.04em] text-white dark:bg-brand-600">
              YC
            </span>
            <span className="font-mono text-[11px] text-muted">yuricardososmd.github.io</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px]">
            <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-ink">
              PT / EN
            </span>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent">
              Light / Dark
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 py-2">
          <div className="rounded-lg border border-line bg-surface p-2.5">
            <span className="block h-1.5 w-10 rounded-full bg-accent" />
            <span className="mt-2 block font-display text-xs font-semibold text-ink">
              {t('audience.companies')}
            </span>
            <span className="mt-1 block h-1.5 w-4/5 rounded-full bg-line-strong" />
          </div>
          <div className="rounded-lg border border-line bg-[#110f17] p-2.5 text-[#ece9f5]">
            <span className="block h-1.5 w-10 rounded-full bg-brand-400" />
            <span className="mt-2 block font-display text-xs font-semibold">
              {t('audience.freelance')}
            </span>
            <span className="mt-1 block h-1.5 w-4/5 rounded-full bg-white/20" />
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span>React · TypeScript · Motion</span>
          <span>Ctrl+K</span>
        </div>
      </div>
    );
  }

  if (project.preview === 'currency-ui') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas p-4',
          className,
        )}
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-muted">
          <span>open.er-api.com/v6</span>
          <span className="rounded bg-surface border border-line px-1.5 py-0.5 text-muted">ratesCache</span>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3">
          <div>
            <span className="block font-mono text-[10px] text-muted">USD</span>
            <span className="font-display text-lg font-bold text-ink">100.00</span>
          </div>
          <ArrowLeftRight size={16} className="text-muted" />
          <div className="text-right">
            <span className="block font-mono text-[10px] text-muted">BRL</span>
            <span className="font-display text-lg font-bold text-ink">578.40</span>
          </div>
        </div>
        <div className="flex justify-between font-mono text-[10px] text-muted">
          <span>fetch() async/await</span>
          <span>EUR · GBP · JPY</span>
        </div>
      </div>
    );
  }

  if (project.preview === 'weather-ui') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas p-4',
          className,
        )}
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-muted">
          <span>api.open-meteo.com</span>
          <span>Fortaleza, BR</span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
          <div className="flex items-center gap-3">
            <CloudSun size={24} className="text-muted" />
            <div>
              <span className="block font-display text-xl font-bold text-ink">29°C</span>
              <span className="block text-[11px] text-muted">72% · 18 km/h</span>
            </div>
          </div>
          <span className="rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink">
            live
          </span>
        </div>
        <div className="font-mono text-[10px] text-muted">
          geocoding → forecast · DOM update
        </div>
      </div>
    );
  }

  if (project.preview === 'dashboard-ui') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas p-4',
          className,
        )}
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-muted">
          <span className="flex items-center gap-1.5">
            <Film size={13} className="text-muted" />
            catalog.filter()
          </span>
          <span>8.6 ★</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Drama', 'Sci-Fi', 'Action'].map((genre, idx) => (
            <div key={genre} className="rounded-lg border border-line bg-surface p-2">
              <span
                className={cn(
                  'block h-7 rounded',
                  idx === 0 ? 'bg-accent-soft' : 'bg-line',
                )}
              />
              <span className="mt-1.5 block font-mono text-[10px] text-ink">{genre}</span>
            </div>
          ))}
        </div>
        <div className="font-mono text-[10px] text-muted">
          cards · genres · responsive grid
        </div>
      </div>
    );
  }

  const codeTags: Record<string, string> = {
    'blueprint-copilot': 'LLM + PGVECTOR',
    'blueprint-helpdesk': 'RAG WORKER',
    'blueprint-pulso': 'POLARS + DUCKDB',
    'blueprint-saas': 'TRPC + DRIZZLE',
  };

  return (
    <div className={cn('aspect-[16/10] w-full', className)}>
      <BlueprintSvg
        nodes={project.architectureNodes}
        codeTag={codeTags[project.preview] ?? 'BLUEPRINT'}
      />
    </div>
  );
}
