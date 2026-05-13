import multiprocessing
import os

bind = f"0.0.0.0:{os.getenv('PORT', 8000)}"
workers = max(1, multiprocessing.cpu_count() // 2)
threads = 2
worker_class = "gthread"
max_requests = 1000
max_requests_jitter = 100

# Logging
accesslog = "-"
errorlog = "-"
loglevel = "info"

# Timeouts
timeout = 60
graceful_timeout = 30

# Server mechanics
daemon = False
pidfile = None
umask = 0
