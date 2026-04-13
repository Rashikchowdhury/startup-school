'use client';

import Link from 'next/link';
import { Moon, Sun, BookOpenText, Menu, Sparkles } from 'lucide-react';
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
  const isDark = theme === 'dark';

  return (
    <header
      className="header-glass sticky top-0 z-40 flex h-14 items-center gap-3 border-b px-4 md:h-15 md:gap-4 md:px-6"
    >
      {/* Subtle top highlight line */}
      <div className="header-highlight pointer-events-none absolute inset-x-0 top-0 h-px" />

      <button
        type="button"
        aria-label="Open navigation"
        className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] transition-all duration-200 hover:bg-[var(--surface-3)] hover:text-[var(--text)] lg:hidden"
        onClick={onOpenSidebar}
      >
        <Menu size={18} />
      </button>

      <Link href="/" className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight">
        <span className="logo-icon flex h-7 w-7 items-center justify-center rounded-lg text-xs">
          🚀
        </span>
        <span className="gradient-text font-bold transition-opacity group-hover:opacity-80">Startup School</span>
      </Link>

      <div className="ml-auto flex items-center gap-2">
        {/* Mode toggle */}
        <div className="mode-toggle hidden items-center rounded-full p-0.5 text-xs font-medium sm:flex">
          {(['beginner', 'advanced'] as const).map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => setMode(m)}
              className="relative rounded-full px-4 py-1.5 capitalize transition-all duration-200"
              style={{ color: mode === m ? '#fff' : 'var(--text-dim)' }}
            >
              {mode === m && (
                <motion.span
                  layoutId="mode-pill"
                  className="absolute inset-0 rounded-full shadow-[var(--shadow-glow)]"
                  style={{ background: 'var(--accent-grad)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                />
              )}
              <span className="relative flex items-center gap-1.5">
                {m === 'advanced' && <Sparkles size={11} />}
                {m}
              </span>
            </button>
          ))}
        </div>

        {/* Icon buttons */}
        {[
          { label: 'Glossary', icon: BookOpenText, onClick: onOpenGlossary },
          { label: 'Toggle theme', icon: isDark ? Sun : Moon, onClick: toggleTheme },
        ].map(({ label, icon: Icon, onClick }) => (
          <button
            type="button"
            key={label}
            aria-label={label}
            onClick={onClick}
            className="icon-btn relative flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-dim)] transition-all duration-200 hover:text-[var(--accent)]"
          >
            <Icon size={16} />
          </button>
        ))}
      </div>
    </header>
  );
}
