'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import type { Quiz as QuizType } from '@/types/content';
import { useProgress } from '@/store/useProgress';
import { cn } from '@/lib/utils';

export function Quiz({ moduleId, quizzes }: { moduleId: number; quizzes: QuizType[] }) {
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  if (quizzes.length === 0) return null;

  const q = quizzes[index];
  const isLast = index === quizzes.length - 1;
  const showFinal = picked !== null && isLast;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    const correct = i === q.correct;
    recordQuiz(correct);
    if (correct) setScore((s) => s + 1);
  };

  const nextQ = () => { setPicked(null); setIndex((i) => i + 1); };
  const restart = () => { setPicked(null); setIndex(0); setScore(0); };

  return (
    <section className="glass mt-8 overflow-hidden rounded-xl sm:mt-12 sm:rounded-2xl">
      {/* Section header */}
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3 sm:px-6 sm:py-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="text-xl">🧠</span> Quick Quiz
        </h3>
        <span className="font-mono text-xs tabular-nums text-[var(--text-dim)]">
          {index + 1} / {quizzes.length}
        </span>
      </div>

      <div className="px-4 py-4 sm:px-6 sm:py-5">
        {showFinal ? (
          <motion.div
            key={`done-${moduleId}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl p-8 text-center"
            style={{ background: 'var(--accent-grad)' }}
          >
            <div className="text-5xl font-bold tracking-tight text-white">
              {score + (picked === q.correct ? 1 : 0)}/{quizzes.length}
            </div>
            <p className="mt-2 text-sm text-white/70">Quiz complete!</p>
            <button
              onClick={restart}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              <RotateCcw size={14} /> Try again
            </button>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-5 font-medium text-[var(--text)]">{q.question}</p>
              <div className="space-y-2.5">
                {q.options.map((opt, i) => {
                  const isCorrect = picked !== null && i === q.correct;
                  const isWrong = picked === i && i !== q.correct;
                  return (
                    <button
                      key={i}
                      onClick={() => pick(i)}
                      disabled={picked !== null}
                      className={cn(
                        'group flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200',
                        picked === null
                          ? 'border-white/8 bg-white/[0.02] hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/5 hover:translate-x-1'
                          : 'border-white/8',
                        isCorrect && 'border-emerald-500/60 bg-emerald-500/10 text-emerald-400',
                        isWrong && 'border-rose-500/60 bg-rose-500/10 text-rose-400'
                      )}
                    >
                      <span className="flex-1">{opt}</span>
                      {isCorrect && <CheckCircle2 size={16} />}
                      {isWrong && <XCircle size={16} />}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-xl border border-white/8 bg-white/[0.03] p-4 text-sm"
                >
                  <span className="font-semibold text-[var(--accent)]">Explanation: </span>
                  <span className="text-[var(--text-muted)]">{q.explanation}</span>
                </motion.div>
              )}

              {picked !== null && !isLast && (
                <button
                  onClick={nextQ}
                  className="mt-5 rounded-full px-5 py-2 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
                  style={{ background: 'var(--accent-grad)' }}
                >
                  Next question →
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
