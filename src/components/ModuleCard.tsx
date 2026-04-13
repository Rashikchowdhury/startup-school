'use client';

import Link from 'next/link';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Module } from '@/types/content';
import { decodeEntities } from '@/lib/utils';

export function ModuleCard({ mod, index }: { mod: Module; index: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(300px circle at ${mx}px ${my}px, rgba(124,124,255,0.18), transparent 40%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: (index % 9) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="group relative"
    >
      <Link
        href={`/module/${mod.id}`}
        className="gradient-border glass relative block overflow-hidden rounded-xl p-4 transition-transform duration-300 hover:-translate-y-1 sm:rounded-2xl sm:p-6"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: bg }}
        />

        <div className="relative">
          <div className="mb-4 flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xl transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--accent)]/50 sm:h-12 sm:w-12 sm:text-2xl">
              {decodeEntities(mod.icon)}
            </div>
            <div className="font-mono text-xs tracking-wider text-[var(--text-dim)]">
              {String(mod.id).padStart(2, '0')}
            </div>
          </div>

          <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-dim)]">
            {mod.tag} · {mod.readTime.beginner}
          </div>
          <h3 className="mb-2 text-lg font-semibold tracking-tight text-[var(--text)]">
            {mod.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
            {mod.summary}
          </p>

          <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[var(--accent)] opacity-0 transition-all duration-300 group-hover:-translate-y-0 group-hover:opacity-100">
            Open module
            <ArrowRight size={12} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
