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
      <div className="mb-4 flex items-center gap-3">
        <div className="font-mono text-xs tracking-[0.16em] text-[var(--text-dim)]">
          {String(mod.id).padStart(2, '0')}
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        <span
          className="rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
          style={{ background: 'var(--accent-grad)' }}
        >
          +{mod.xp} XP
        </span>
      </div>

      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-3xl">
          {decodeEntities(mod.icon)}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            {mod.title}
          </h1>
          <p className="mt-2 text-base text-[var(--text-muted)]">{mod.summary}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-[var(--text-dim)]">
            <span>⏱ {mod.readTime.beginner} read</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>{mod.quizzes.length} quiz questions</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>{mod.checklist.length} action items</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
