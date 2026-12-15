'use client';

import { ArrowRight, Bot, Cpu, Database, Layout } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useAudience } from '@/features/audience/audienceContext';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { ProjectCategory } from '@/types';

type NodeId = 'interface' | 'api' | 'data' | 'ai';

const nodes: {
  id: NodeId;
  code: string;
  icon: typeof Layout;
  category: ProjectCategory;
}[] = [
  { id: 'interface', code: '01 / UI', icon: Layout, category: 'web-fullstack' },
  { id: 'api', code: '02 / API', icon: Cpu, category: 'web-fullstack' },
  { id: 'data', code: '03 / DB', icon: Database, category: 'data' },
  { id: 'ai', code: '04 / AI', icon: Bot, category: 'ai-automation' },
];

export function LivingSchematic() {
  const [selected, setSelected] = useState<NodeId>('interface');
  const { audience } = useAudience();
  const { t } = useLanguage();

  const labelFor = (id: NodeId) => t(`schematic.node.${id}.${audience}` as const);
  const detailFor = (id: NodeId) => t(`schematic.node.${id}.detail.${audience}` as const);
  const activeNode = nodes.find((node) => node.id === selected) ?? nodes[0];

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className="text-xs font-semibold text-ink">{t('schematic.title')}</span>
        <span className="text-[11px] text-muted">{t('schematic.hint')}</span>
      </div>

      {/* Discreet 2x2 connected schematic — active state only, no continuous loop */}
      <div className="relative mt-3.5 rounded-xl border border-line bg-canvas/70 p-3">
        <svg viewBox="0 0 400 32" aria-hidden="true" className="mb-2.5 hidden h-5 w-full sm:block lg:hidden">
          <path
            d="M 48 16 L 152 16 L 248 16 L 352 16"
            fill="none"
            stroke="var(--border-line)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          {[48, 152, 248, 352].map((cx, i) => {
            const isSelected = nodes[i].id === selected;
            return (
              <circle
                key={cx}
                cx={cx}
                cy={16}
                r={isSelected ? 4.5 : 3}
                fill={isSelected ? 'var(--accent)' : 'var(--bg-raised)'}
                stroke={isSelected ? 'var(--accent)' : 'var(--border-line)'}
                strokeWidth="1.5"
              />
            );
          })}
        </svg>

        {/* No desktop o card fica na lateral estreita: uma coluna evita rótulos cortados. */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {nodes.map(({ id, code, icon: Icon }) => {
            const active = selected === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelected(id)}
                aria-pressed={active}
                className={cn(
                  'group flex min-h-[50px] cursor-pointer items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150',
                  active
                    ? 'border-accent bg-raised text-ink'
                    : 'border-line bg-surface/80 text-muted hover:bg-raised hover:text-ink',
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150',
                      active
                        ? 'bg-accent text-accent-ink'
                        : 'bg-canvas text-muted group-hover:text-ink',
                    )}
                  >
                    <Icon size={14} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] text-muted">{code}</span>
                    <span className="block text-xs font-semibold text-ink">
                      {labelFor(id)}
                    </span>
                  </span>
                </span>
                <span
                  className={cn(
                    'h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-150',
                    active ? 'bg-accent' : 'bg-line',
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline inspection readout */}
      <div className="mt-3.5 rounded-xl border border-line bg-canvas/80 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">{labelFor(selected)}</span>
          <span className="font-mono text-[11px] text-muted">{activeNode.code}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">{detailFor(selected)}</p>
        <div className="mt-2.5 flex flex-wrap gap-3">
          <Link
            href={`/projetos?cat=${activeNode.category}`}
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-accent hover:underline"
          >
            <span>{t('schematic.viewRelated')}</span>
            <ArrowRight size={12} aria-hidden="true" />
          </Link>
          {audience === 'freelance' && (
            <Link
              href="/servicos"
              className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-muted hover:text-ink"
            >
              <span>{t('schematic.viewServices')}</span>
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
