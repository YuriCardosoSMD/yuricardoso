'use client';

import { ArrowLeftRight } from 'lucide-react';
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

  const codeTags: Record<string, string> = {
    'blueprint-copilot': 'LLM + PGVECTOR',
    'blueprint-helpdesk': 'RAG WORKER',
    'blueprint-pulso': 'POLARS + DUCKDB',
    'blueprint-saas': 'TRPC + DRIZZLE',
    'blueprint-viacep': 'SPRING + FEIGN',
    'blueprint-curriculoia': 'NEXT + PRISMA',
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
