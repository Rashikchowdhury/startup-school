'use client';

import Link from 'next/link';
import { useSelectedLayoutSegments } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { MODULES } from '@/content/modules';
import { useProgress } from '@/store/useProgress';
import { decodeEntities } from '@/lib/utils';
import { cn } from '@/lib/utils';

type Props = {
  open: boolean;
  onClose: () => void;
};

export function Sidebar({ open, onClose }: Props) {
  const segments = useSelectedLayoutSegments();
  const activeId = segments[0] === 'module' ? Number(segments[1]) : null;
  const completed = useProgress((s) => s.completedModules);
  const pct = Math.round((completed.length / MODULES.length) * 100);

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-30 bg-black/60 backdrop-blur-md transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          'glass-strong fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r transition-transform lg:sticky lg:top-[56px] lg:h-[calc(100dvh-56px)] lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Progress */}
        <div className="border-b border-white/8 px-5 py-4">
          <div className="mb-2 flex items-baseline justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
              Progress
            </span>
            <span className="text-xs font-bold tabular-nums text-[var(--text)]">{pct}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'var(--accent-grad)' }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="mt-1.5 text-[11px] text-[var(--text-dim)]">
            {completed.length} of {MODULES.length} modules
          </div>
        </div>

        {/* Module list */}
        <nav className="flex-1 overflow-y-auto px-3 py-3">
          {MODULES.map((m) => {
            const isActive = activeId === m.id;
            const isDone = completed.includes(m.id);
            return (
              <Link
                key={m.id}
                href={`/module/${m.id}`}
                onClick={onClose}
                className={cn(
                  'group relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200',
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-muted)] hover:bg-white/[0.04] hover:text-[var(--text)]'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: 'var(--accent-grad)', boxShadow: 'var(--shadow-glow)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative text-base leading-none">{decodeEntities(m.icon)}</span>
                <span className="relative flex-1 truncate">{m.title}</span>
                {isDone && (
                  <CheckCircle2
                    size={14}
                    className={cn('relative', isActive ? 'text-white/80' : 'text-[var(--color-success)]')}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
