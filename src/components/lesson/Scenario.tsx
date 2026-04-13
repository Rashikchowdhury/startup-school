'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Scenario as ScenarioType, ScenarioQuality } from '@/types/content';
import { useProgress } from '@/store/useProgress';
import { cn } from '@/lib/utils';

const quality: Record<ScenarioQuality, { border: string; bg: string; label: string; emoji: string }> = {
  good: { border: 'border-emerald-500/60', bg: 'bg-emerald-500/10', label: 'Great choice', emoji: '🌟' },
  ok:   { border: 'border-amber-500/60',   bg: 'bg-amber-500/10',   label: 'Could be better', emoji: '🤔' },
  bad:  { border: 'border-rose-500/60',    bg: 'bg-rose-500/10',    label: 'Rethink this', emoji: '⚠️' },
};

export function Scenario({ scenario }: { scenario: ScenarioType }) {
  const recordChoice = useProgress((s) => s.recordScenarioChoice);
  const stored = useProgress((s) => s.scenarioChoices[scenario.id]);
  const [picked, setPicked] = useState<number | null>(stored ?? null);

  const pickChoice = (i: number) => {
    setPicked(i);
    recordChoice(scenario.id, i);
  };

  return (
    <section className="glass mt-8 overflow-hidden rounded-xl sm:mt-12 sm:rounded-2xl">
      <div
        className="border-b border-white/8 px-4 py-3 sm:px-6 sm:py-4"
        style={{ background: 'linear-gradient(135deg, rgba(124,124,255,0.08), rgba(255,126,212,0.05))' }}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
          {'// simulation'}
        </div>
        <h3 className="mt-1 text-lg font-semibold tracking-tight">{scenario.title}</h3>
      </div>
      <div className="px-4 py-4 sm:px-6 sm:py-5">
        <p className="mb-5 leading-relaxed text-[var(--text)]">{scenario.prompt}</p>

        <div className="space-y-3">
          {scenario.choices.map((choice, i) => {
            const isPicked = picked === i;
            const s = quality[choice.quality];
            return (
              <div key={i}>
                <button
                  onClick={() => pickChoice(i)}
                  disabled={picked !== null}
                  className={cn(
                    'w-full rounded-xl border-2 px-4 py-3 text-left text-sm transition-all duration-200',
                    picked === null && 'border-white/8 hover:-translate-y-0.5 hover:border-[var(--accent)]/40',
                    isPicked && `${s.border} ${s.bg}`,
                    picked !== null && !isPicked && 'opacity-40'
                  )}
                >
                  {choice.text}
                </button>
                <AnimatePresence>
                  {isPicked && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className={cn('mt-2 overflow-hidden rounded-xl border-l-4 px-4 py-3 text-sm', s.border, s.bg)}
                    >
                      <div className="mb-1 font-semibold">{s.emoji} {s.label}</div>
                      <p className="text-[var(--text-muted)]">{choice.outcome}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
