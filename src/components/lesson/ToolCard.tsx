'use client';

import { motion } from 'framer-motion';
import type { Tool } from '@/types/content';
import { decodeEntities } from '@/lib/utils';

export function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="glass gradient-border group rounded-xl p-4 transition-transform duration-300 hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">{decodeEntities(tool.icon)}</span>
        <span className="font-semibold text-sm text-[var(--text)]">{tool.name}</span>
        <span className="ml-auto rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--text-dim)]">
          {tool.cat}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{tool.desc}</p>
      <p className="mt-2 text-xs text-[var(--accent)]">💡 {tool.how}</p>
    </motion.div>
  );
}
