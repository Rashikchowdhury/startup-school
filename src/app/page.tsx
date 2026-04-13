import { MODULES } from '@/content/modules';
import { Hero } from '@/components/Hero';
import { ModuleCard } from '@/components/ModuleCard';
import { FeatureGrid } from '@/components/FeatureGrid';

export default function Home() {
  return (
    <>
      <Hero />

      <FeatureGrid />

      <section id="curriculum" className="relative mx-auto max-w-6xl px-5 pb-24 pt-12">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <div className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              {'// curriculum'}
            </div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Everything you need,
              <br />
              <span className="gradient-text">in the right order.</span>
            </h2>
          </div>
          <div className="hidden text-right text-sm text-[var(--text-muted)] md:block">
            {MODULES.length} modules<br />
            Free forever
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m, i) => (
            <ModuleCard key={m.id} mod={m} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
