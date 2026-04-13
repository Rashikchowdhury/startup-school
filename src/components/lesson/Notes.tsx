'use client';

import { useProgress } from '@/store/useProgress';

export function Notes({ moduleId }: { moduleId: number }) {
  const notes = useProgress((s) => s.notes);
  const setNotes = useProgress((s) => s.setNotes);
  const words = notes.trim() ? notes.trim().split(/\s+/).length : 0;

  return (
    <section className="glass mt-8 overflow-hidden rounded-xl sm:mt-12 sm:rounded-2xl">
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3 sm:px-6 sm:py-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="text-xl">📝</span> Your Notes
        </h3>
        <span className="font-mono text-xs tabular-nums text-[var(--text-dim)]">
          {words} {words === 1 ? 'word' : 'words'}
        </span>
      </div>
      <div className="p-5">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write your thoughts, ideas, or takeaways…"
          className="min-h-[140px] w-full resize-y rounded-xl border border-white/8 bg-white/[0.02] p-4 text-sm text-[var(--text)] placeholder:text-[var(--text-dim)] outline-none transition-colors focus:border-[var(--accent)]/50"
        />
      </div>
    </section>
  );
}
