# Orin Studio — Full-Stack Website

**Let's build what's next.**

Complete full-stack website and admin enquiry management system for **Orin Studio** (Ernakulam, Kerala, India), designed around the official puzzle logo and **Website Moodboard V1**.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, Lucide Icons
- **Typography:** Space Grotesk (display/headings) & Poppins (body/UI)
- **Backend:** Node.js (v24+), Express 5, Helmet, CORS, Express Rate Limit, Zod
- **Database:** SQLite (`node:sqlite` `DatabaseSync` — zero native compile dependencies)
- **Auth:** `scrypt` salted password hashing + server-side sessions with `HttpOnly`, `SameSite=Lax` cookies
- **Email:** Nodemailer (optional SMTP; database persistence works even without SMTP credentials)
- **Testing:** Node built-in test runner (`node --test`)

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your values.
   ```bash
   cp .env.example .env
   ```

3. **Create the first admin account (no hardcoded default accounts exist):**
   ```bash
   npm run setup-admin -- admin@orinstudio.in "YourStrongPassword123"
   ```
   Or set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` and run `npm run setup-admin`.

4. **Run in development:**
   - Start API server (port 3001): `npm run dev:server`
   - Start Vite frontend (port 5173): `npm run dev`

5. **Run automated backend & API tests:**
   ```bash
   npm test
   ```

6. **Build & run production:**
   ```bash
   npm run build
   npm start
   ```
   In production, Express serves both `/api/*` and the built React app from `dist/`.

## Environment Variables

| Variable | Description |
| --- | --- |
| `PORT` | HTTP port for the Express server (default `3001`) |
| `NODE_ENV` | `development` or `production` (enables `Secure` cookies in prod) |
| `DATABASE_PATH` | Path to SQLite database file (default `./data/orin.db`) |
| `CORS_ORIGIN` | Allowed frontend origin in production |
| `SESSION_SECRET` | Strong random secret (32+ chars) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Used only by `npm run setup-admin` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `NOTIFICATION_TO` | Optional email notifications for new enquiries |

## API Endpoints

- `GET /api/health` — Health check
- `GET /api/pricing` — Public packages and custom module pricing catalog
- `POST /api/pricing/calculate` — Server-side authoritative pricing calculator
- `POST /api/enquiries` — Submit a project enquiry (validated, priced server-side, stored in SQLite)
- `POST /api/admin/login` — Admin login (sets `HttpOnly` session cookie)
- `POST /api/admin/logout` — Admin logout (destroys server-side session)
- `GET /api/admin/me` — Check current admin session
- `GET /api/admin/enquiries` — Protected list with search, status filter, and counts
- `GET /api/admin/enquiries/:id` — Protected single enquiry detail
- `PATCH /api/admin/enquiries/:id` — Protected status and internal notes update
- `DELETE /api/admin/enquiries/:id` — Protected delete enquiry

## Deployment Notes (`https://orinstudio.in/`)

- Build with `npm run build`, serve with `npm start` on any Node.js 22/24 host (Render, Railway, Fly.io, VPS with Nginx/Caddy + SSL).
- Mount a persistent volume for `DATABASE_PATH` (e.g. `/var/data/orin.db`) and back it up daily.
- Configure HTTPS / SSL so `Secure` session cookies work properly in production.
- Add SMTP credentials in the host's environment variables to enable email notifications.
