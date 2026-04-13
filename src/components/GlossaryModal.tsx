'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { GLOSSARY } from '@/content/glossary';
import { useProgress } from '@/store/useProgress';

type Props = { open: boolean; onClose: () => void };

export function GlossaryModal({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const markOpened = useProgress((s) => s.markGlossaryOpened);

  useEffect(() => {
    if (open) markOpened();
  }, [open, markOpened]);

  const filtered = useMemo(() => {
    if (!query.trim()) return GLOSSARY;
    const q = query.toLowerCase();
    return GLOSSARY.filter(
      (g) => g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl"
          style={{ background: 'rgba(5,6,15,0.7)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-strong flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl"
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/8 px-5 py-4">
              <h2 className="text-lg font-semibold tracking-tight">📚 Glossary</h2>
              <button
                aria-label="Close"
                onClick={onClose}
                className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-dim)] hover:bg-white/[0.06]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="border-b border-white/8 px-5 py-3">
              <div className="flex items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2">
                <Search size={14} className="text-[var(--text-dim)]" />
                <input
                  placeholder="Search terms…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-dim)] outline-none"
                />
              </div>
            </div>

            <div className="overflow-y-auto px-5 py-4">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--text-dim)]">
                  No matches for &quot;{query}&quot;
                </p>
              ) : (
                <dl className="space-y-5">
                  {filtered.map((g) => (
                    <div key={g.term}>
                      <dt className="font-semibold text-[var(--accent)]">{g.term}</dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {g.def}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
