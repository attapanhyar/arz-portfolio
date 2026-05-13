'use client';

import { useState } from 'react';
import { submitConsultation } from '@/lib/api';

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    matter_summary: '',
    practice_area: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await submitConsultation(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', matter_summary: '', practice_area: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-5 rounded-3xl border border-divider bg-white p-8 shadow-editorial">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-charcoal">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-2 w-full rounded-lg border border-divider bg-bone px-4 py-2 text-sm text-charcoal placeholder-softSlate outline-none focus:border-emerald"
          placeholder="Your name"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-lg border border-divider bg-bone px-4 py-2 text-sm text-charcoal placeholder-softSlate outline-none focus:border-emerald"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-lg border border-divider bg-bone px-4 py-2 text-sm text-charcoal placeholder-softSlate outline-none focus:border-emerald"
            placeholder="+92..."
          />
        </div>
      </div>

      <div>
        <label htmlFor="practice_area" className="block text-sm font-medium text-charcoal">
          Practice Area (optional)
        </label>
        <select
          id="practice_area"
          name="practice_area"
          value={formData.practice_area}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg border border-divider bg-bone px-4 py-2 text-sm text-charcoal outline-none focus:border-emerald"
        >
          <option value="">Select a practice area</option>
          <option value="Civil Litigation">Civil Litigation</option>
          <option value="Constitutional Matters">Constitutional Matters</option>
          <option value="Corporate Advisory">Corporate Advisory</option>
          <option value="Family Matters">Family Matters</option>
        </select>
      </div>

      <div>
        <label htmlFor="matter_summary" className="block text-sm font-medium text-charcoal">
          Matter Summary
        </label>
        <textarea
          id="matter_summary"
          name="matter_summary"
          value={formData.matter_summary}
          onChange={handleChange}
          required
          rows={5}
          className="mt-2 w-full rounded-lg border border-divider bg-bone px-4 py-2 text-sm text-charcoal placeholder-softSlate outline-none focus:border-emerald"
          placeholder="Briefly describe your matter..."
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {submitted && <p className="text-sm text-emerald">Consultation request submitted. We'll be in touch within 24 hours.</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-emerald px-6 py-3 text-sm font-medium text-white transition hover:translate-y-[-1px] disabled:opacity-50"
      >
        {loading ? 'Submitting…' : 'Submit Consultation Request'}
      </button>
    </form>
  );
}
