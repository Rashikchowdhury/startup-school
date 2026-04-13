'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, PartyPopper } from 'lucide-react';
import { useProgress } from '@/store/useProgress';

export function ModuleComplete({ moduleId }: { moduleId: number }) {
  const completed = useProgress((s) => s.completedModules);
  const complete = useProgress((s) => s.completeModule);
  const isDone = completed.includes(moduleId);

  return (
    <section className="mt-8 sm:mt-12">
      <AnimatePresence mode="wait">
        {isDone ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 backdrop-blur-md"
          >
            <CheckCircle2 className="text-emerald-400" size={28} />
            <div>
              <div className="font-semibold text-emerald-300">Module completed!</div>
              <div className="text-sm text-emerald-400/70">Great work. Keep going.</div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => complete(moduleId)}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-shadow sm:gap-2.5 sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base"
            style={{ background: 'var(--accent-grad)' }}
          >
            <PartyPopper size={20} />
            Mark module as complete
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
