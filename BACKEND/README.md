Arz Law API — Backend

Django + Django REST Framework API for the lawyer portfolio.

Setup

1. Create virtual environment:
```bash
python -m venv .venv
.venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Seed sample data:
```bash
python manage.py seed_cases
```

5. Create superuser for admin:
```bash
python manage.py createsuperuser
```

6. Start dev server:
```bash
python manage.py runserver 8000
```

API Endpoints

- GET /api/practice-areas/ — List practice areas
- GET /api/cases/ — List cases (filterable)
- GET /api/cases/?practice_area=1&outcome=win&year=2024 — Filter cases
- POST /api/cases/ — Create case (admin only)
- GET /api/cases/{id}/ — Get case detail
- POST /api/consultations/ — Submit consultation request
- GET /api/consultations/ — List consultations (admin only)
- POST /api/team-members/ — Manage team
- GET /api/team-members/ — List team members

Models

Case
- title: CharField (max 255)
- citation_number: CharField (max 120)
- outcome: ChoiceField (win, settlement, relief_granted, etc.)
- practice_area: ForeignKey to PracticeArea
- date: DateField
- court_or_forum: CharField
- summary: TextField
- searchable_notes: TextField
- featured: BooleanField
- created_at / updated_at: DateTimeField

PracticeArea
- name: CharField (max 120, unique)

ConsultationRequest
- name: CharField
- email: EmailField
- phone: CharField
- matter_summary: TextField
- practice_area: CharField
- created_at: DateTimeField
- is_read: BooleanField

Admin

Access Django admin at http://localhost:8000/admin/

Features:
- Full CRUD for Cases, PracticeAreas, ConsultationRequests
- Filtering by outcome, date, practice area
- Search by title, citation, matter summary
- Mark consultations as read

Configuration

Edit arz_law_api/settings.py for:
- DEBUG (set to False in production)
- ALLOWED_HOSTS
- DATABASES (use PostgreSQL for production)
- CORS_ALLOWED_ORIGINS (for frontend domain)

Production Notes

For deployment (Render, Heroku, etc.):
- Use PostgreSQL database
- Set DEBUG=False
- Configure ALLOWED_HOSTS with your domain
- Use environment variables for SECRET_KEY, database URL
- Run migrations during deploy

CORS

The API currently allows all origins in development.
For production, set CORS_ALLOWED_ORIGINS in settings.py to your frontend domain only.
