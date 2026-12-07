# Emerson Language Academy — v0.1

Initial testing release: email-code login, administrator-created student accounts, enable/disable, student dashboard, logout. No public signup. Next.js / TypeScript / Tailwind and FastAPI / SQLAlchemy / PostgreSQL. Database schema is initialized on startup; formal Alembic migrations are not yet implemented.

## Upload from tablet
Extract the ZIP. Upload the contents (not the ZIP itself) to the GitHub repository, preserving frontend and backend folders. If your browser cannot upload folders, use GitHub's Create new file feature with the full relative paths, or a Git client. Do not upload credentials.

## Deployment (free testing only)
1. Neon: create a free project, copy the PostgreSQL connection string (SSL required).
2. Resend: create a sending API key. Without a verified domain, use onboarding@resend.dev and only the email associated with your Resend account for testing. For real students a verified domain is required.
3. Render: create a Blueprint from this repo using render.yaml, or create a free Python web service with root backend, build `pip install -r requirements.txt`, start `uvicorn main:app --host 0.0.0.0 --port $PORT`. Set ADMIN_EMAIL=speakup709@gmail.com, DATABASE_URL, RESEND_API_KEY, EMAIL_FROM. Generate strong random AUTH_SECRET and PROXY_SECRET (at least 32 characters); Blueprint generates them. Set secrets directly in dashboard, never GitHub or chat. Check /health.
4. Vercel: import repo, set root directory frontend, Next.js preset. Set BACKEND_URL to Render HTTPS origin and PROXY_SECRET to the exact Render value. Deploy. Vercel Hobby is for personal noncommercial testing; for commercial teaching use choose a suitable hosting plan/provider before launch. Render free may sleep; retry after cold start.
5. Open frontend HTTPS URL. Request admin code, verify, add a student, sign out. Test invalid codes, protected routes, logout and disabled accounts. Student email delivery requires verified sending domain. No real student data until tested and privacy/security review completed.

Security: same-origin proxy, HttpOnly Secure session cookie, HMAC-hashed codes and session tokens, five attempts per code, 60-second per-account cooldown, ten-minute expiry, seven-day sessions, server-side role checks. Further production hardening: global/IP rate limits, audit logs, monitoring, formal migrations and privacy policy. No credentials included. Dependency ranges need resolution and review before production. This source has not been deployed or end-to-end tested.
