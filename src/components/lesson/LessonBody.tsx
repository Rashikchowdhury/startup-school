'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useProgress } from '@/store/useProgress';
import type { LessonContent } from '@/types/content';

export function LessonBody({ content }: { content: LessonContent }) {
  const mode = useProgress((s) => s.mode);
  const html = useMemo(
    () => content[mode] ?? content.beginner,
    [content, mode]
  );

  return (
    <motion.div
      key={mode}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className="lesson-prose mt-8 text-[var(--text)]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
