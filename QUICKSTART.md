# Quick Reference — Local Development

Fast commands to get the portfolio running locally for development.

## Backend (Django)

```bash
# Navigate to backend
cd BACKEND

# Create and activate virtual environment
python -m venv .venv
.venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Seed sample data
python manage.py seed_cases

# Create admin user
python manage.py createsuperuser

# Start dev server
python manage.py runserver 8000
```

**Access points:**
- API: http://localhost:8000/api/
- Admin: http://localhost:8000/admin/
- Browsable API: http://localhost:8000/api/cases/

## Frontend (Next.js)

```bash
# Navigate to frontend
cd FRONTEND/arz-portfolio

# Install dependencies
npm install

# Copy environment
copy .env.local.sample .env.local

# Start dev server
npm run dev

# Build for production
npm run build

# Start production build locally
npm start
```

**Access point:**
- App: http://localhost:3000

## Common Tasks

### Add a new practice area (via Django admin)
1. Go to http://localhost:8000/admin/
2. Login with superuser credentials
3. Click "Practice areas" → Add Practice Area
4. Enter name, save

### Add a new case (via Django admin)
1. Go to http://localhost:8000/admin/
2. Click "Cases" → Add Case
3. Fill in: title, citation_number, outcome, practice_area, date, court_or_forum, summary
4. Optionally mark as featured
5. Save

### Check consultation requests
1. Go to http://localhost:8000/admin/
2. Click "Consultation requests"
3. View submitted inquiries

### Test API directly

```bash
# Get all cases
curl http://localhost:8000/api/cases/

# Get cases filtered by practice area (id=1)
curl "http://localhost:8000/api/cases/?practice_area=1"

# Get cases by outcome
curl "http://localhost:8000/api/cases/?outcome=win"

# Filter by year
curl "http://localhost:8000/api/cases/?year=2024"

# Get practice areas
curl http://localhost:8000/api/practice-areas/

# Submit consultation (POST)
curl -X POST http://localhost:8000/api/consultations/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+92 300 1234567",
    "matter_summary": "Need legal advice on contract",
    "practice_area": "Corporate Advisory"
  }'
```

## Database

### Reset database (development only)
```bash
cd BACKEND

# Delete db
del db.sqlite3

# Re-migrate
python manage.py migrate

# Re-seed
python manage.py seed_cases
```

### Check database tables
```bash
cd BACKEND
python manage.py dbshell
```

In the SQLite prompt:
```sql
.tables  -- See all tables
SELECT * FROM arz_law_api_case;  -- Query cases
SELECT * FROM arz_law_api_consultationrequest;  -- Query consultations
.exit
```

## Debugging

### Frontend issues
- Check console in DevTools (F12)
- Verify API_BASE in .env.local
- Check Network tab for failed requests
- Review Next.js terminal output for build errors

### Backend issues
- Check Django terminal output for errors
- Review http://localhost:8000/api/ Browsable API
- Check Django logs for database errors
- Use `python manage.py shell` to test model queries

### CORS issues
- Verify CORS_ALLOWED_ORIGINS in settings.py includes http://localhost:3000
- Check API response headers for Access-Control-Allow-Origin
- Ensure django-cors-headers is installed

## Code Changes

### To modify models
1. Edit `BACKEND/arz_law_api/models.py`
2. Run `python manage.py makemigrations`
3. Run `python manage.py migrate`
4. Update serializers and views as needed

### To modify frontend components
1. Edit files in `FRONTEND/arz-portfolio/components/` or `app/`
2. Changes hot-reload automatically in dev server
3. No need to restart Next.js

### To modify API endpoints
1. Edit `BACKEND/arz_law_api/views.py` and `urls.py`
2. Restart Django dev server
3. Test via http://localhost:8000/api/

## Performance Tips

### Frontend
- Use Next.js Image component for images
- Lazy-load below-the-fold components
- Use React.memo for expensive components

### Backend
- Use select_related() for ForeignKey queries
- Use prefetch_related() for reverse relations
- Add database indexes (already configured for Case model)
- Cache practice areas on frontend

## Cleanup

### Stop dev servers
```bash
# Frontend: Ctrl+C in terminal
# Backend: Ctrl+C in terminal
```

### Deactivate virtual environment
```bash
cd BACKEND
deactivate
```

### Clear cache
```bash
# Frontend
rm -r .next node_modules  # Then npm install again

# Backend
find . -type d -name __pycache__ -delete
find . -name "*.pyc" -delete
```

## Resources

- Django docs: https://docs.djangoproject.com/
- Django REST Framework: https://www.django-rest-framework.org/
- Next.js docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs

## Need Help?

Check the main README.md or specific component READMEs for more detailed documentation.
