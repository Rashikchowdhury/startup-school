'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useEffect } from 'react';

export function Hero() {
  const mx = useMotionValue(50);
  const my = useMotionValue(20);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 100);
      my.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  const glow = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(124,124,255,0.18), transparent 40%)`;

  return (
    <section className="relative isolate overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Grid background */}
      <div className="bg-grid absolute inset-0 -z-10 animate-[grid-fade_6s_ease-in-out_infinite]" />
      {/* Mouse-follow glow */}
      <motion.div className="absolute inset-0 -z-10" style={{ background: glow }} />

      <div className="relative mx-auto max-w-5xl px-5 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-[var(--text-muted)] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          Free · 16 modules · Interactive
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl lg:text-[5.5rem]"
        >
          Build a startup.
          <br />
          <span className="gradient-text">From zero.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-muted)] md:text-xl"
        >
          The open-source curriculum that takes a first-time founder from IT basics all the
          way to go-to-market — with quizzes, real scenarios, and action checklists.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/module/1"
            className="group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-transform duration-300 hover:-translate-y-0.5"
            style={{ background: 'var(--accent-grad)' }}
          >
            <Sparkles size={16} />
            Start learning
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#curriculum"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-[var(--text)] backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.06]"
          >
            View curriculum
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4"
        >
          {[
            { k: '16', v: 'modules' },
            { k: '80+', v: 'quiz questions' },
            { k: '50+', v: 'action items' },
          ].map((s) => (
            <div
              key={s.v}
              className="glass rounded-2xl px-4 py-5 text-center"
            >
              <div className="text-2xl font-bold tracking-tight text-[var(--text)] md:text-3xl">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-[var(--text-dim)]">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
