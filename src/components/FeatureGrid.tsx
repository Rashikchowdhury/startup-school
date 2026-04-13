'use client';

import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Trophy, Zap, Target, Users } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Structured curriculum',
    desc: '16 modules taking you from zero to ready-to-launch — each one builds on the last.',
  },
  {
    icon: Sparkles,
    title: 'Interactive quizzes',
    desc: 'Check your understanding with 80+ questions across the course.',
  },
  {
    icon: Trophy,
    title: 'Action checklists',
    desc: 'Real tasks to complete after each lesson. No theory without application.',
  },
  {
    icon: Zap,
    title: 'Real scenarios',
    desc: 'Decision-making simulations based on actual startup failures and wins.',
  },
  {
    icon: Target,
    title: 'Tool recommendations',
    desc: 'Curated picks for every stage — from idea validation to scaling.',
  },
  {
    icon: Users,
    title: 'Beginner-friendly',
    desc: 'Zero prior knowledge assumed. Every term is explained in plain English.',
  },
];

export function FeatureGrid() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-5 md:py-20">
      <div className="mx-auto mb-8 max-w-2xl text-center md:mb-14">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] sm:mb-3 sm:text-xs">
          {'// why this course'}
        </div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-5xl">
          Learn by <span className="gradient-text">doing</span>, not just reading.
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="glass gradient-border group relative rounded-xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:rounded-2xl sm:p-6"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)]/10 group-hover:text-[var(--accent-2)]">
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight">{f.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{f.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
