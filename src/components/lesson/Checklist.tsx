'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { ChecklistItem } from '@/types/content';
import { useProgress } from '@/store/useProgress';
import { cn } from '@/lib/utils';

export function Checklist({
  moduleId,
  items,
}: {
  moduleId: number;
  items: ChecklistItem[];
}) {
  const checklistDone = useProgress((s) => s.checklistDone);
  const setChecklist = useProgress((s) => s.setChecklist);

  if (items.length === 0) return null;

  const doneCount = items.filter((i) => checklistDone[i.key]).length;

  return (
    <section className="glass mt-8 overflow-hidden rounded-xl sm:mt-12 sm:rounded-2xl">
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3 sm:px-6 sm:py-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="text-xl">✅</span> Action Checklist
        </h3>
        <span className="font-mono text-xs tabular-nums text-[var(--text-dim)]">
          {doneCount} / {items.length}
        </span>
      </div>
      <ul className="divide-y divide-white/[0.04] px-2 py-2">
        {items.map((item, i) => {
          const done = !!checklistDone[item.key];
          return (
            <motion.li
              key={item.key}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <label
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-xl px-4 py-3 transition-all hover:bg-white/[0.03]',
                  done && 'opacity-60'
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all',
                    done
                      ? 'border-transparent text-white'
                      : 'border-white/15 bg-white/[0.03]'
                  )}
                  style={done ? { background: 'var(--accent-grad)' } : undefined}
                >
                  {done && <Check size={13} strokeWidth={3} />}
                </span>
                <span
                  className={cn(
                    'flex-1 text-sm leading-relaxed',
                    done && 'line-through'
                  )}
                >
                  {item.label}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={done}
                  onChange={(e) => setChecklist(item.key, e.target.checked)}
                />
              </label>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
