'use client';

import { motion } from 'framer-motion';
import type { Module } from '@/types/content';
import { decodeEntities } from '@/lib/utils';

export function ModuleHero({ mod }: { mod: Module }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mb-3 flex items-center gap-3 sm:mb-4">
        <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-dim)] sm:text-xs">
          {String(mod.id).padStart(2, '0')}
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        <span
          className="rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white sm:px-3 sm:text-[10px]"
          style={{ background: 'var(--accent-grad)' }}
        >
          +{mod.xp} XP
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-2xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl">
          {decodeEntities(mod.icon)}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl md:text-4xl">
            {mod.title}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-muted)] sm:mt-2 sm:text-base">{mod.summary}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-dim)] sm:mt-3 sm:gap-3 sm:text-xs">
            <span>⏱ {mod.readTime.beginner} read</span>
            <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" />
            <span>{mod.quizzes.length} quiz questions</span>
            <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" />
            <span>{mod.checklist.length} action items</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
