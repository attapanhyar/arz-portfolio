Arz Portfolio — Development Blueprint

This repo contains a production-ready starter for a high-end editorial-style portfolio website for a prestigious lawyer.

Contents:
- Sitemap
- Visual Style Guide
- Framer Motion interactions
- 30-day launch roadmap
- Frontend starter notes (Next.js + Tailwind)
- Backend starter (Django models, DRF)

---

Sitemap
- Home
- About
- Practice Areas
- Case Results
- Legal Insights
- Media & Speaking
- Team
- FAQs
- Contact
- Book Consultation
- Privacy Policy
- Terms of Use

Visual Style Guide
- Typography:
  - Display: Playfair Display (headlines)
  - Body: Manrope or IBM Plex Sans
  - Supporting: Cormorant Garamond (pull quotes)
  - Mono: IBM Plex Mono (citations)

- Color Palette:
  - Charcoal: #111318
  - Slate: #1C232B
  - Soft Slate: #66707A
  - Bone: #F5F1EA
  - Warm White: #FCFAF7
  - Deep Emerald: #0F5B4F
  - Gold: #B68B3D
  - Divider Gray: #D7D2C8

Component Guidance
- Sticky header with Book Consultation CTA
- Hero with strong editorial headline and trust markers
- Practice areas grid with outcome-focused descriptions
- Case Results: searchable/filterable gallery
- Authority: legal insights + media

Framer Motion Ideas
- Hero entrance reveal (staggered headline/CTA)
- Scroll-based section reveals (fade + translateY)
- Filter and layout transitions for Case Results

30-Day Roadmap
- See roadmap.md in root of DESIGN folder for details

Frontend Starter Notes
- Next.js 14+, App Router
- Tailwind CSS
- Framer Motion
- MDX for blog
- Next SEO / native metadata

Backend Starter Notes
- Django + DRF
- Admin configured for Case Results and Team Members
- Case model included in BACKEND/arz_law_api/models.py

