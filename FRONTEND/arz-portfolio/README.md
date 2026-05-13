Arz Portfolio — Frontend

Next.js 14+ editorial-style lawyer portfolio.

Tech Stack
- Next.js 14 (App Router, server components)
- Tailwind CSS for styling
- Framer Motion for animations
- TypeScript

Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment:
```bash
copy .env.local.sample .env.local
```

3. Start dev server:
```bash
npm run dev
```

Open http://localhost:3000

Components
- Header: Sticky navigation with CTA
- Hero: Editorial headline + trust markers
- PracticeAreas: Outcome-focused service grid
- CaseResults: Filterable case gallery
- Authority: Legal Insights + Media section
- ConsultationForm: Client inquiry form
- Footer: Contact info

Styling
- Colors defined in tailwind.config.ts
- Charcoal, Slate, Emerald, Gold palette
- Typography: Playfair Display (headlines), Manrope (body)

Building
```bash
npm run build
npm start
```

Environment Variables
- NEXT_PUBLIC_API_BASE: Backend API URL (defaults to http://localhost:8000/api)
