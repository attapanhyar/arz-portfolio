# Deployment Guide — Arz Portfolio

Complete instructions for deploying the portfolio to production using Vercel (frontend) and Render (backend).

## Frontend Deployment (Vercel)

### Prerequisites
- GitHub account with the repo
- Vercel account (https://vercel.com)

### Steps

1. **Connect GitHub to Vercel**
   - Go to https://vercel.com/new
   - Import the GitHub repository
   - Select the `FRONTEND/arz-portfolio` directory as the root

2. **Configure Environment**
   - In Vercel project settings, add:
     ```
     NEXT_PUBLIC_API_BASE=https://your-backend-api-url.com/api
     ```

3. **Deploy**
   - Vercel auto-deploys on every push to main
   - Monitor builds at https://vercel.com/dashboard

4. **Custom Domain**
   - Add domain in project settings > Domains
   - Update DNS records as instructed

---

## Backend Deployment (Render)

### Prerequisites
- GitHub account
- Render account (https://render.com)
- PostgreSQL database (use Render's managed service or external provider)

### Steps

1. **Prepare Repository**
   - Create `render.yaml` in project root (see template below)
   - Push to GitHub

2. **Create PostgreSQL Database on Render**
   - Go to https://dashboard.render.com
   - Create new PostgreSQL database
   - Note the connection string (Internal Database URL for backend)

3. **Deploy Backend**
   - Create new Web Service on Render
   - Connect GitHub repository
   - Set Root Directory: `BACKEND`
   - Set Build Command: 
     ```
     pip install -r requirements.txt
     python manage.py migrate
     ```
   - Set Start Command:
     ```
     gunicorn arz_law_api.wsgi:application
     ```

4. **Configure Environment Variables**
   - In Render dashboard > Environment:
     ```
     DEBUG=False
     SECRET_KEY=<generate-a-secure-key>
     ALLOWED_HOSTS=your-domain.onrender.com,your-custom-domain.com
     DATABASE_URL=<postgresql-connection-string>
     CORS_ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app,https://your-custom-domain.com
     ```

5. **Deploy**
   - Render auto-deploys on push to main
   - Monitor at https://dashboard.render.com

---

## render.yaml Template

Create this file at the project root:

```yaml
services:
  - type: web
    name: arz-law-api
    runtime: python
    plan: free
    buildCommand: pip install -r BACKEND/requirements.txt && python BACKEND/manage.py migrate
    startCommand: cd BACKEND && gunicorn arz_law_api.wsgi:application
    envVars:
      - key: DEBUG
        value: false
      - key: SECRET_KEY
        fromDatabase:
          name: arz-db
          property: connection_string
      - key: ALLOWED_HOSTS
        value: your-domain.onrender.com
      - key: CORS_ALLOWED_ORIGINS
        value: https://your-frontend-domain.vercel.app

databases:
  - name: arz-db
    databaseName: arz_db
    user: arz_user
```

---

## Post-Deployment Checklist

### Backend
- [ ] Verify migrations ran successfully
- [ ] Create superuser: `python manage.py createsuperuser`
- [ ] Test API: `curl https://your-backend-domain/api/practice-areas/`
- [ ] Seed data: `python manage.py seed_cases` (on server or locally)
- [ ] Monitor logs for errors

### Frontend
- [ ] Test homepage loads
- [ ] Verify case results fetch and display
- [ ] Test form submission to backend
- [ ] Check mobile responsiveness
- [ ] Verify analytics are tracking

### Security
- [ ] Set SECRET_KEY to a strong random value (never commit real key)
- [ ] Set DEBUG=False on backend
- [ ] Configure CORS to allow only your domains
- [ ] Enable HTTPS (automatic on both Vercel and Render)
- [ ] Set up SSL certificate (if custom domain)

---

## Troubleshooting

### Backend API returns 404
- Verify CORS_ALLOWED_ORIGINS includes frontend domain
- Check DATABASE_URL is valid
- Review Render logs for errors

### Frontend can't reach backend
- Check NEXT_PUBLIC_API_BASE environment variable
- Verify backend is running and accessible
- Check browser console for CORS errors

### Database migrations fail
- Ensure DATABASE_URL is correct PostgreSQL connection
- Check user has correct permissions
- Try running migrations locally first

### Form submissions fail
- Check ConsultationRequest model is registered in admin
- Verify POST endpoint is accessible
- Review backend logs for validation errors

---

## Scaling Tips

- **Database**: For high traffic, upgrade PostgreSQL plan on Render
- **Backend**: Upgrade Render plan if needed (free tier has limitations)
- **Frontend**: Vercel handles scaling automatically
- **CDN**: Consider Cloudflare for edge caching

---

## Monitoring

- **Vercel**: Dashboard shows build status, deployment history, analytics
- **Render**: Dashboard shows logs, database connections, performance metrics

Set up email alerts in both platforms for deployment failures.

---

## SSL/TLS Certificates

Both Vercel and Render provide free SSL certificates. Custom domains are secured automatically.

---

## Backup & Recovery

- **Database**: Use Render's automated backups (available on paid plans)
- **Code**: GitHub is your source of truth; push regularly
- **Admin uploads**: Store in cloud storage (e.g., AWS S3) for production

---

## Next Steps After Deployment

1. Add domain name (GoDaddy, Namecheap, etc.)
2. Update DNS records to point to Vercel/Render
3. Monitor performance and user feedback
4. Set up analytics (Google Analytics, Vercel Analytics)
5. Plan ongoing content updates (case results, blog posts)
