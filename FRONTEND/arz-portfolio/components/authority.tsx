export default function Authority() {
  return (
    <section id="legal-insights" className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-16">
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-divider bg-white p-8 shadow-editorial">
          <p className="text-sm uppercase tracking-[0.3em] text-softSlate">Legal Insights</p>
          <h2 className="mt-2 font-serif text-4xl text-charcoal">Thought leadership</h2>
          <p className="mt-4 text-slate">
            Editorial-style articles on legal developments, practical guidance, and jurisdiction-specific commentary.
          </p>
        </article>
        <article className="rounded-3xl border border-divider bg-white p-8 shadow-editorial">
          <p className="text-sm uppercase tracking-[0.3em] text-softSlate">Media & Speaking</p>
          <h2 className="mt-2 font-serif text-4xl text-charcoal">Public authority</h2>
          <p className="mt-4 text-slate">
            Press appearances, interviews, podcasts, and speaking engagements that reinforce expertise and recognition.
          </p>
        </article>
      </div>
    </section>
  );
}
