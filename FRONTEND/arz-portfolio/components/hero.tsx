export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-softSlate">2026 Editorial Legal Presence</p>
          <h1 className="max-w-4xl font-serif text-5xl leading-tight text-charcoal md:text-7xl">
            Constitutional, criminal, and civil counsel powered by strategic research and modern legal technology.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate">
            14+ years practicing across District and High Courts in Sindh. Specialized in constitutional petitions, appellate matters, and complex litigation. Leveraging AI-enhanced legal research and precise case strategy to deliver decisive outcomes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-full bg-emerald px-6 py-3 text-sm font-medium text-white transition hover:translate-y-[-1px]">
              Book Consultation
            </a>
            <a href="tel:+920000000000" className="rounded-full border border-charcoal/20 px-6 py-3 text-sm font-medium text-charcoal transition hover:border-emerald hover:text-emerald">
              Call Now
            </a>
          </div>
          <div className="mt-10 grid gap-4 border-t border-divider pt-6 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-serif text-charcoal">14+</p>
              <p className="text-sm text-softSlate">Years practicing Sindh courts</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-charcoal">2 Courts</p>
              <p className="text-sm text-softSlate">High Court & District enrollment</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-charcoal">LLM</p>
              <p className="text-sm text-softSlate">Master of Law (SBBU 2020)</p>
            </div>
          </div>
        </div>
        <div className="rounded-[28px] border border-divider bg-white p-8 shadow-editorial">
          <p className="text-xs uppercase tracking-[0.3em] text-softSlate">Unique Value Proposition</p>
          <p className="mt-4 font-serif text-3xl leading-tight text-charcoal">
            Strategic legal solutions enhanced by AI research, precise drafting, and appellate expertise.
          </p>
          <div className="mt-8 space-y-4 border-t border-divider pt-6 text-sm text-slate">
            <p>LLM-qualified counsel with 14+ years in Sindh courts (High Court and District).</p>
            <p>Specialist in constitutional petitions, writ matters, criminal defense, and complex civil litigation.</p>
            <p>Modern approach: combining traditional legal excellence with digital tools and AI-powered case research.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
