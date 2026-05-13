'use client';

import { useEffect, useState } from 'react';
import { fetchCases, fetchPracticeAreas } from '@/lib/api';

type CaseItem = {
  id: number;
  title: string;
  citation_number: string;
  outcome: string;
  practice_area_name?: string | null;
  date: string;
};

type PracticeArea = {
  id: number;
  name: string;
};

export default function CaseResults() {
  const [items, setItems] = useState<CaseItem[]>([]);
  const [practiceAreas, setPracticeAreas] = useState<PracticeArea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState({
    outcome: '',
    practice_area: '',
    year: '',
  });

  useEffect(() => {
    let mounted = true;
    fetchPracticeAreas()
      .then((data) => {
        if (mounted) setPracticeAreas(data);
      })
      .catch(() => {
        // Silently fail for practice areas
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchCases(filters)
      .then((data) => {
        if (mounted) setItems(data);
      })
      .catch((err) => {
        if (mounted) setError(String(err));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [filters]);

  const handleFilterChange = (field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({ outcome: '', practice_area: '', year: '' });
  };

  return (
    <section id="case-results" className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-16">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-softSlate">The Evidence</p>
        <h2 className="mt-2 font-serif text-4xl text-charcoal">Case results database</h2>
        <p className="mt-4 max-w-2xl text-slate">
          Search and filter our case results by practice area, outcome, and year to see the standard of work.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          <select
            value={filters.practice_area}
            onChange={(e) => handleFilterChange('practice_area', e.target.value)}
            className="rounded-lg border border-divider bg-white px-4 py-2 text-sm text-charcoal outline-none focus:border-emerald"
          >
            <option value="">All Practice Areas</option>
            {practiceAreas.map((pa) => (
              <option key={pa.id} value={pa.id}>
                {pa.name}
              </option>
            ))}
          </select>

          <select
            value={filters.outcome}
            onChange={(e) => handleFilterChange('outcome', e.target.value)}
            className="rounded-lg border border-divider bg-white px-4 py-2 text-sm text-charcoal outline-none focus:border-emerald"
          >
            <option value="">All Outcomes</option>
            <option value="win">Win</option>
            <option value="settlement">Settlement</option>
            <option value="relief_granted">Relief Granted</option>
            <option value="dismissed">Dismissed</option>
            <option value="partial_success">Partial Success</option>
          </select>

          <input
            type="number"
            value={filters.year}
            onChange={(e) => handleFilterChange('year', e.target.value)}
            placeholder="Year"
            min="2000"
            max={new Date().getFullYear()}
            className="rounded-lg border border-divider bg-white px-4 py-2 text-sm text-charcoal placeholder-softSlate outline-none focus:border-emerald"
          />

          {(filters.outcome || filters.practice_area || filters.year) && (
            <button
              onClick={clearFilters}
              className="rounded-lg border border-divider bg-bone px-4 py-2 text-sm font-medium text-charcoal transition hover:bg-divider"
            >
              Clear Filters
            </button>
          )}
        </div>

        {loading && <p className="text-sm text-slate">Loading cases…</p>}
        {error && <p className="text-sm text-red-600">Error: {error}</p>}
        {!loading && !error && (
          <>
            <p className="text-xs text-softSlate">Showing {items.length} result(s)</p>
            <div className="grid gap-5 lg:grid-cols-2">
              {items.map((item) => (
                <article key={item.id} className="rounded-3xl border border-divider bg-white p-6 shadow-editorial">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h3 className="font-serif text-2xl text-charcoal">{item.title}</h3>
                      <p className="mt-2 text-sm uppercase tracking-[0.22em] text-softSlate">{item.citation_number}</p>
                    </div>
                    <span className="rounded-full bg-bone px-3 py-1 text-xs font-medium text-charcoal">{item.outcome}</span>
                  </div>
                  <div className="mt-6 grid gap-3 text-sm text-slate sm:grid-cols-2">
                    <p><span className="text-softSlate">Practice:</span> {item.practice_area_name}</p>
                    <p><span className="text-softSlate">Date:</span> {item.date}</p>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
