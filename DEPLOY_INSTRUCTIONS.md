# Deploy to Vercel + Render — Step-by-Step

This guide will deploy the Arz portfolio to production in ~15 minutes.

---

## Prerequisites

- GitHub account with the project repo
- Vercel account (free): https://vercel.com/signup
- Render account (free): https://dashboard.render.com

---

## Step 1: Push to GitHub

```bash
cd "g:\My Drive\Python Projects\Arz Portfolio website"
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/YOUR_USERNAME/arz-portfolio.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

### 2a. Create Render Service

1. Go to https://dashboard.render.com
2. Click **New** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `arz-law-api`
   - **Root Directory**: `BACKEND`
   - **Runtime**: Python
   - **Build Command**: `pip install -r requirements.txt && python manage.py migrate`
   - **Start Command**: `gunicorn arz_law_api.wsgi:application --bind 0.0.0.0:$PORT`
   - **Plan**: Free

### 2b. Add Database

1. In Render dashboard, click **New** → **PostgreSQL**
2. Configure:
   - **Name**: `arz-db`
   - **Plan**: Free
3. Copy the **Internal Database URL** (you'll need this)

### 2c. Set Environment Variables

In the Web Service settings → **Environment**, add:

```
DEBUG=False
SECRET_KEY=<generate-a-random-key>
ALLOWED_HOSTS=arz-law-api.onrender.com,arz-portfolio.vercel.app
DATABASE_URL=<paste-internal-database-url-from-step-2b>
CORS_ALLOWED_ORIGINS=https://arz-portfolio.vercel.app,https://your-custom-domain.com
```

### 2d. Deploy

1. Click **Deploy**
2. Monitor the logs (should take 2-3 minutes)
3. Once deployed, note the backend URL: `https://arz-law-api.onrender.com`

**Test the backend:**
```
https://arz-law-api.onrender.com/api/cases/
```

Should return `[]` (empty array) or seeded data if you ran migrations.

---

## Step 3: Deploy Frontend to Vercel

### 3a. Import Project

1. Go to https://vercel.com/new
2. Click **Import Git Repository**
3. Select your GitHub repo
4. Configure:
   - **Project Name**: `arz-portfolio`
   - **Root Directory**: `FRONTEND/arz-portfolio`
   - **Framework Preset**: `Next.js`

### 3b. Set Environment Variables

Under **Environment Variables**, add:

```
NEXT_PUBLIC_API_BASE=https://arz-law-api.onrender.com/api
```

### 3c. Deploy

1. Click **Deploy**
2. Wait for build to complete (2-3 minutes)
3. Once deployed, note the frontend URL: `https://arz-portfolio.vercel.app`

**Test the frontend:**
```
https://arz-portfolio.vercel.app
```

---

## Step 4: Seed Database (Backend)

Once both are deployed, seed the backend database with sample cases:

### Option A: Via SSH (Render)

1. In Render dashboard, select the `arz-law-api` web service
2. Click the **Shell** tab
3. Run:
   ```bash
   python manage.py seed_cases
   ```

### Option B: Create Superuser

```bash
python manage.py createsuperuser
```

Then visit `https://arz-law-api.onrender.com/admin/` to manage cases manually.

---

## Step 5: Verify Everything Works

1. **Frontend homepage**: https://arz-portfolio.vercel.app
   - Should load the hero, practice areas, case results (empty or seeded)
   
2. **Backend API**: https://arz-law-api.onrender.com/api/
   - Should return a browsable API interface
   
3. **Case Results**: https://arz-portfolio.vercel.app#case-results
   - Try filtering by practice area or outcome
   
4. **Consultation Form**: https://arz-portfolio.vercel.app#contact
   - Submit a test consultation request
   - Check backend admin: https://arz-law-api.onrender.com/admin/

---

## Step 6: Add Custom Domain (Optional)

### Frontend Custom Domain

1. In Vercel project settings → **Domains**
2. Add your domain (e.g., `arzmuhamm ad.com`)
3. Update DNS records as shown in Vercel
4. Update `CORS_ALLOWED_ORIGINS` in Render to include your domain

### Backend Custom Domain

1. In Render Web Service settings → **Custom Domain**
2. Add your domain (e.g., `api.arzmuhamm ad.com`)
3. Update DNS records as shown in Render
4. Update `ALLOWED_HOSTS` in environment variables

---

## Troubleshooting

### Frontend shows "Cannot fetch cases"

**Cause**: `NEXT_PUBLIC_API_BASE` is not set or incorrect  
**Fix**: 
1. Go to Vercel project settings → Environment Variables
2. Ensure `NEXT_PUBLIC_API_BASE=https://arz-law-api.onrender.com/api`
3. Redeploy

### Backend returns 500 error

**Cause**: Database not migrated or SECRET_KEY not set  
**Fix**:
1. In Render, check the deploy logs
2. Manually run: `python manage.py migrate`
3. Ensure `SECRET_KEY` env var is set

### CORS error in browser console

**Cause**: `CORS_ALLOWED_ORIGINS` doesn't include frontend domain  
**Fix**:
1. In Render Web Service → Environment
2. Update `CORS_ALLOWED_ORIGINS` to include your frontend domain
3. Redeploy

### "502 Bad Gateway" on Render

**Cause**: App crashed or didn't start  
**Fix**:
1. Check Render logs
2. Ensure `START_COMMAND` is correct
3. Ensure database URL is valid

---

## Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Render Web Service created
- [ ] Render PostgreSQL database created
- [ ] Backend environment variables set
- [ ] Backend deployed and tested (`/api/cases/`)
- [ ] Vercel project created
- [ ] Frontend environment variables set
- [ ] Frontend deployed and tested (homepage loads)
- [ ] Database seeded (`python manage.py seed_cases`)
- [ ] Case results display on frontend
- [ ] Form submission works
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (optional)

---

## Post-Deployment

### Monitor Logs

- **Vercel**: https://vercel.com/dashboard → Project → Deployments
- **Render**: https://dashboard.render.com → Web Service → Logs

### Scale When Needed

- **Vercel**: Free tier scales automatically
- **Render**: Free tier has limits; upgrade to Production tier for 24/7 uptime

### Add Content

1. Go to `https://arz-law-api.onrender.com/admin/`
2. Login with superuser credentials
3. Add cases, practice areas, team members

### Update DNS (for custom domains)

After adding custom domains, point your registrar's DNS records to Vercel/Render as instructed.

---

## Quick Reference

| Service | URL | Type |
|---------|-----|------|
| Frontend | `https://arz-portfolio.vercel.app` | Next.js |
| Backend API | `https://arz-law-api.onrender.com/api/` | Django REST |
| Admin Panel | `https://arz-law-api.onrender.com/admin/` | Django Admin |
| GitHub Repo | `https://github.com/YOUR_USERNAME/arz-portfolio` | Source |

---

## Need Help?

- Vercel docs: https://vercel.com/docs
- Render docs: https://render.com/docs
- Django docs: https://docs.djangoproject.com/
- Next.js docs: https://nextjs.org/docs
