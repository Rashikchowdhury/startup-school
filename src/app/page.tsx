import { MODULES } from '@/content/modules';
import { Hero } from '@/components/Hero';
import { ModuleCard } from '@/components/ModuleCard';
import { FeatureGrid } from '@/components/FeatureGrid';

export default function Home() {
  return (
    <>
      <Hero />

      <FeatureGrid />

      <section id="curriculum" className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-5 md:pb-24 md:pt-12">
        <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
              {'// curriculum'}
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-5xl">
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

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {MODULES.map((m, i) => (
            <ModuleCard key={m.id} mod={m} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
