# Arz Muhammad — Editorial Legal Portfolio

A high-end, production-ready portfolio website for a prestigious lawyer featuring:

- **Editorial Design**: Oversized serif typography (Playfair Display), refined color palette, premium whitespace
- **Dynamic Case Results**: Filterable gallery of past victories with PLD/SCMR citations
- **Consultation System**: Client inquiry form with admin tracking
- **Mobile-Optimized**: Fully responsive Next.js frontend
- **SEO-Ready**: Server-side rendering, semantic HTML, structured data

## Project Structure

```
.
├── DESIGN/                 # Design documentation and visual guide
│   ├── BLUEPRINT.md
│   ├── STYLE_GUIDE.md
│   └── roadmap.md
├── FRONTEND/               # Next.js 14+ app
│   └── arz-portfolio/
│       ├── app/            # App router pages
│       ├── components/     # React components
│       ├── lib/            # Utilities, API client
│       ├── package.json
│       └── tailwind.config.ts
├── BACKEND/                # Django REST API
│   ├── arz_law_api/        # Django app
│   │   ├── models.py       # Case, PracticeArea, ConsultationRequest
│   │   ├── views.py        # DRF ViewSets
│   │   ├── urls.py         # API routes
│   │   └── admin.py        # Django admin
│   ├── manage.py
│   └── requirements.txt
└── README.md
```

## Quick Start

### Backend Setup

1. **Create Python environment** (venv):
```bash
cd BACKEND
python -m venv .venv
.venv\Scripts\activate
```

2. **Install dependencies**:
```bash
pip install -r requirements.txt
```

3. **Run migrations**:
```bash
python manage.py migrate
```

4. **Seed sample data**:
```bash
python manage.py seed_cases
```

5. **Start Django dev server**:
```bash
python manage.py runserver 8000
```

The API will be available at `http://localhost:8000/api/`.
Django admin: `http://localhost:8000/admin/` (create superuser with `python manage.py createsuperuser`)

### Frontend Setup

1. **Install Node dependencies**:
```bash
cd FRONTEND/arz-portfolio
npm install
```

2. **Copy environment file**:
```bash
copy .env.local.sample .env.local
```
Ensure `NEXT_PUBLIC_API_BASE=http://localhost:8000/api` is set.

3. **Start Next.js dev server**:
```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## API Endpoints

- `GET /api/practice-areas/` — List all practice areas
- `GET /api/cases/?practice_area=1&outcome=win&year=2024` — Filter cases
- `POST /api/consultations/` — Submit consultation request
- `GET /api/team-members/` — List team members

## Features

### Frontend Components

- **Header**: Sticky navigation with Book Consultation CTA and phone link
- **Hero**: Editorial headline, trust markers, value proposition
- **Practice Areas**: Outcome-focused grid of service offerings
- **Case Results**: Searchable/filterable case database with PLD citations
- **Authority**: Legal Insights and Media Appearances section
- **Consultation Form**: Client inquiry with email validation
- **Footer**: Contact info and social links

### Backend API

- **Case Model**: Title, citation, outcome, practice area, date, featured flag
- **PracticeArea Model**: Name and related cases
- **ConsultationRequest Model**: Name, email, phone, matter summary, practice area
- **Filtering**: Cases filterable by outcome, practice area, and year
- **Admin**: Full Django admin for managing all entities

## Styling

Colors:
- Charcoal: `#111318`
- Slate: `#1C232B`
- Emerald (accent): `#0F5B4F`
- Gold (accent alt): `#B68B3D`

Typography:
- Display: Playfair Display
- Body: Manrope or IBM Plex Sans
- Mono: IBM Plex Mono (for citations)

## Deployment

### Frontend (Vercel)

1. Push to GitHub
2. Connect repo to Vercel
3. Set environment: `NEXT_PUBLIC_API_BASE=<backend_url>`
4. Deploy

### Backend (Render)

1. Push to GitHub
2. Create new Web Service on Render
3. Set environment:
   - `DEBUG=False`
   - `ALLOWED_HOSTS=<your-domain>`
   - Database URL (PostgreSQL recommended for production)
4. Run `python manage.py migrate` in post-deploy command
5. Deploy

## Development Roadmap (30 Days)

- **Days 1–3**: Content strategy, SEO targets, case data
- **Days 4–7**: Design direction, typography, palette lock
- **Days 8–12**: High-fidelity designs and prototype
- **Days 13–16**: Frontend scaffold (Next.js setup, components)
- **Days 17–20**: Practice areas, case results UI, filters
- **Days 21–23**: Django models, admin, API endpoints
- **Days 24–26**: Frontend-backend integration, SEO, optimization
- **Days 27–28**: Testing, accessibility, responsive checks
- **Days 29–30**: Deploy frontend to Vercel, backend to Render, final QA

## Notes

- **SEO**: The site uses semantic HTML, Next.js metadata API for dynamic titles/descriptions, and server-side rendering for quick indexing.
- **Local Development**: CORS is not enabled by default; the frontend expects the backend to be on `localhost:8000`.
- **Admin Access**: Django admin at `/admin/` allows manage of cases, practice areas, and consultation requests.
- **Database**: SQLite by default (development). Use PostgreSQL for production.

For detailed design guidance, see [DESIGN/BLUEPRINT.md](DESIGN/BLUEPRINT.md) and [DESIGN/STYLE_GUIDE.md](DESIGN/STYLE_GUIDE.md).
