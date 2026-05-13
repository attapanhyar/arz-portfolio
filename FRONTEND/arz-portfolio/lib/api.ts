export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000/api';

export async function fetchCases(filters?: { outcome?: string; practice_area?: string; year?: string }) {
  const params = new URLSearchParams();
  if (filters?.outcome) params.append('outcome', filters.outcome);
  if (filters?.practice_area) params.append('practice_area', filters.practice_area);
  if (filters?.year) params.append('year', filters.year);

  const query = params.toString();
  const url = query ? `${API_BASE}/cases/?${query}` : `${API_BASE}/cases/`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch cases');
  return res.json();
}

export async function fetchPracticeAreas() {
  const res = await fetch(`${API_BASE}/practice-areas/`);
  if (!res.ok) throw new Error('Failed to fetch practice areas');
  return res.json();
}

export async function submitConsultation(data: {
  name: string;
  email: string;
  phone: string;
  matter_summary: string;
  practice_area?: string;
}) {
  const res = await fetch(`${API_BASE}/consultations/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to submit consultation');
  return res.json();
}
