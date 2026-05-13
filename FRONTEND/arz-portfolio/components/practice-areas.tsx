import { practiceAreas } from '@/lib/content';

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-softSlate">Practice Areas</p>
          <h2 className="mt-2 font-serif text-4xl text-charcoal">Outcome-focused services</h2>
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {practiceAreas.map((area) => (
          <article key={area.title} className="rounded-3xl border border-divider bg-white p-6 shadow-editorial">
            <div className="mb-6 h-11 w-11 rounded-full bg-emerald/10" />
            <h3 className="font-serif text-2xl text-charcoal">{area.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate">{area.summary}</p>
            <p className="mt-4 border-t border-divider pt-4 text-sm font-medium text-emerald">{area.outcome}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
