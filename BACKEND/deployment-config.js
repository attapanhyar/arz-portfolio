/**
 * Django API Configuration for Production
 *
 * This file documents how to configure the Django backend for different environments.
 */

// PRODUCTION SETTINGS CHECKLIST
const productionSettings = {
  DEBUG: false,
  ALLOWED_HOSTS: [
    'your-domain.onrender.com',
    'www.your-domain.com',
    'your-custom-domain.com'
  ],
  SECRET_KEY: 'generate-a-secure-key', // Never commit real key
  DATABASE_URL: 'postgresql://user:password@host:5432/dbname', // Use PostgreSQL in production
  CORS_ALLOWED_ORIGINS: [
    'https://your-frontend.vercel.app',
    'https://www.your-domain.com'
  ],
  STATIC_ROOT: '/var/www/arz-portfolio/static',
  STATIC_URL: '/static/',
  MEDIA_ROOT: '/var/www/arz-portfolio/media',
  MEDIA_URL: '/media/'
};

// LOCAL DEVELOPMENT SETTINGS
const developmentSettings = {
  DEBUG: true,
  ALLOWED_HOSTS: ['*'],
  DATABASE_URL: 'sqlite:///db.sqlite3',
  CORS_ALLOWED_ORIGINS: [
    'http://localhost:3000',
    'http://127.0.0.1:3000'
  ]
};

// ENVIRONMENT VARIABLES (.env file)
const envTemplate = `
# Django Settings
DEBUG=False
SECRET_KEY=your-secure-random-key-here
ALLOWED_HOSTS=your-domain.onrender.com,www.your-domain.com

# Database (PostgreSQL recommended for production)
DATABASE_URL=postgresql://user:password@host:5432/dbname

# CORS
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app,https://www.your-domain.com

# Email (optional, for future notifications)
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
`;

// GUNICORN CONFIGURATION (gunicorn_config.py for Render/Production)
const gunicornConfig = `
import multiprocessing

# Server Configuration
bind = "0.0.0.0:8000"
workers = multiprocessing.cpu_count() * 2 + 1
threads = 2
worker_class = "gthread"
max_requests = 1000
max_requests_jitter = 100

# Logging
accesslog = "-"  # Log to stdout
errorlog = "-"   # Log to stderr
loglevel = "info"

# Timeouts
timeout = 60
graceful_timeout = 30

# Server mechanics
daemon = False
pidfile = None
umask = 0
user = None
group = None
tmp_upload_dir = None
`;

export { productionSettings, developmentSettings, envTemplate, gunicornConfig };
