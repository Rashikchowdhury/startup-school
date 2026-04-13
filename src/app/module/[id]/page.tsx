import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MODULES } from '@/content/modules';
import { MODULE_TOOLS } from '@/content/moduleTools';
import { TOOLS } from '@/content/tools';
import { SCENARIOS } from '@/content/scenarios';
import { decodeEntities } from '@/lib/utils';
import { LessonBody } from '@/components/lesson/LessonBody';
import { Quiz } from '@/components/lesson/Quiz';
import { Checklist } from '@/components/lesson/Checklist';
import { Scenario } from '@/components/lesson/Scenario';
import { Notes } from '@/components/lesson/Notes';
import { ModuleComplete } from '@/components/lesson/ModuleComplete';
import { ToolCard } from '@/components/lesson/ToolCard';
import { ModuleHero } from '@/components/lesson/ModuleHero';

export function generateStaticParams() {
  return MODULES.map((m) => ({ id: String(m.id) }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const moduleId = Number(id);
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) notFound();

  const prev = MODULES.find((m) => m.id === moduleId - 1);
  const next = MODULES.find((m) => m.id === moduleId + 1);

  const toolSlugs = MODULE_TOOLS[moduleId] ?? [];
  const moduleTools = toolSlugs
    .map((slug) => TOOLS.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const scenario =
    mod.scenarioId != null ? SCENARIOS.find((s) => s.id === mod.scenarioId) : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-6 sm:px-5 sm:py-8 md:py-14">
      <ModuleHero mod={mod} />

      <LessonBody content={mod.content} />

      {moduleTools.length > 0 && (
        <section className="mt-8 sm:mt-12">
          <h3 className="mb-3 flex items-center gap-2 text-base font-semibold tracking-tight sm:mb-4 sm:text-lg">
            <span className="text-xl">🔧</span>
            Recommended Tools
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {moduleTools.map((t, i) => (
              <ToolCard key={t.slug} tool={t} index={i} />
            ))}
          </div>
        </section>
      )}

      <Quiz moduleId={mod.id} quizzes={mod.quizzes} />
      <Checklist moduleId={mod.id} items={mod.checklist} />
      {scenario && <Scenario scenario={scenario} />}
      <Notes moduleId={mod.id} />
      <ModuleComplete moduleId={mod.id} />

      {/* Navigation */}
      <nav className="mt-10 flex items-center justify-between gap-3 border-t border-white/8 pt-6 sm:mt-14 sm:pt-8">
        {prev ? (
          <Link
            href={`/module/${prev.id}`}
            className="glass gradient-border group inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[var(--text)] transition-transform duration-300 hover:-translate-x-0.5 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">{prev.title}</span>
            <span className="sm:hidden">Previous</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/module/${next.id}`}
            className="group inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white shadow-[var(--shadow-glow)] transition-transform duration-300 hover:translate-x-0.5 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
            style={{ background: 'var(--accent-grad)' }}
          >
            <span className="hidden sm:inline">{next.title}</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
            style={{ background: 'var(--accent-grad)' }}
          >
            🎓 Back home
          </Link>
        )}
      </nav>
    </article>
  );
}
