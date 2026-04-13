'use client';

import Link from 'next/link';
import { Moon, Sun, BookOpenText, Menu } from 'lucide-react';
import { useProgress } from '@/store/useProgress';
import { motion } from 'framer-motion';

type Props = {
  onOpenSidebar?: () => void;
  onOpenGlossary?: () => void;
};

export function Header({ onOpenSidebar, onOpenGlossary }: Props) {
  const mode = useProgress((s) => s.mode);
  const setMode = useProgress((s) => s.setMode);
  const theme = useProgress((s) => s.theme);
  const toggleTheme = useProgress((s) => s.toggleTheme);

  return (
    <header className="glass-strong sticky top-0 z-40 flex h-[56px] items-center gap-3 border-b px-5">
      <button
        aria-label="Open navigation"
        className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-white/[0.06] hover:text-[var(--text)] lg:hidden"
        onClick={onOpenSidebar}
      >
        <Menu size={18} />
      </button>

      <Link href="/" className="flex items-center gap-2.5 font-semibold text-sm tracking-tight">
        <span className="text-lg">🚀</span>
        <span className="gradient-text font-bold">Startup School</span>
      </Link>

      <div className="ml-auto flex items-center gap-1.5">
        {/* Mode toggle */}
        <div className="hidden items-center rounded-full border border-white/8 bg-white/[0.03] p-0.5 text-xs font-medium sm:flex">
          {(['beginner', 'advanced'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="relative rounded-full px-3.5 py-1 capitalize transition-colors"
              style={{ color: mode === m ? '#fff' : 'var(--text-dim)' }}
            >
              {mode === m && (
                <motion.span
                  layoutId="mode-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'var(--accent-grad)', boxShadow: 'var(--shadow-glow)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                />
              )}
              <span className="relative">{m}</span>
            </button>
          ))}
        </div>

        <button
          aria-label="Glossary"
          onClick={onOpenGlossary}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-dim)] transition-colors hover:bg-white/[0.06] hover:text-[var(--accent)]"
        >
          <BookOpenText size={16} />
        </button>

        <button
          aria-label="Toggle theme"
          onClick={toggleTheme}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-dim)] transition-colors hover:bg-white/[0.06] hover:text-[var(--accent)]"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
