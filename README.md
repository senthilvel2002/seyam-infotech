# Seyam Infotech — ERP Software Website

A modern, AI-powered ERP software business website built with **Next.js 16 + shadcn/ui** frontend and **Python FastAPI** backend.

---

## Project Structure

```
Seyam_Tech/
├── frontend/          # Next.js 16 + shadcn/ui (Tailwind CSS v4)
└── backend/           # Python FastAPI REST API
```

---

## Frontend

**Tech:** Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui (base-ui) · Lucide React

### Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

### Pages / Sections

| Section | Description |
|---------|-------------|
| **Navbar** | Sticky nav with dropdown menus + mobile sheet |
| **Hero** | Full-screen hero with live dashboard preview |
| **About** | 4 pillars: AI-Driven, Security, Templates, Agility |
| **Features** | 8 benefit cards (Ease of Use, Scalability, etc.) |
| **Industries** | 12 industry cards with icons |
| **Modules** | Tabbed ERP / CRM / HCM module explorer |
| **AI Section** | 4-pillar AI capabilities + banner CTA |
| **Demo Form** | Contact/lead capture form → FastAPI backend |
| **FAQ** | Accordion FAQ section |
| **Footer** | Full footer with links, social, newsletter |

---

## Backend

**Tech:** Python 3.11+ · FastAPI · Pydantic v2 · Uvicorn

### Quick Start

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate      # Windows
# source venv/bin/activate  # macOS/Linux

pip install -r requirements.txt

uvicorn main:app --reload --port 8000
```

API runs at [http://localhost:8000](http://localhost:8000)

Interactive docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `GET` | `/health` | Service status |
| `POST` | `/api/contact` | Submit demo request |
| `GET` | `/api/leads` | View all leads (admin) |

### Environment Variables

Copy `.env.example` to `.env` and fill in SMTP details for email notifications.

---

## Customization

- **Brand colors** — update CSS variables in `frontend/app/globals.css`
- **Company info** — update phone/email/address in `Navbar.tsx` and `DemoForm.tsx`
- **Content** — each section is a standalone component in `frontend/components/`

---

## Deployment

### Frontend (Vercel)

The repo is a **monorepo**. Vercel should build only the Next.js app.

1. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → import `senthilvel2002/seyam-infotech`.
2. Under **Root Directory**, click **Edit** and set it to **`frontend`** (required).
3. Framework: Next.js (auto-detected). Build: `npm run build`, output: default.
4. **Environment variables** (Production, and Preview if needed):

   | Name | Value |
   |------|--------|
   | `BACKEND_URL` | Public FastAPI URL, e.g. `https://your-api.onrender.com` — **no trailing slash** |

   Without `BACKEND_URL`, the demo form shows a configuration error on Vercel (local dev still defaults to `http://127.0.0.1:8000`).

5. Deploy. Your site will be at `https://<project>.vercel.app`. Add a custom domain under **Project → Settings → Domains** when ready.

### Backend (Railway)

If the build says **`start.sh not found`** or **Railpack** does not support **Python**:

1. **Service → Settings → Source → Root Directory** → set to **`backend`** (not repo root).
2. **Settings → Build → Builder** → choose **Nixpacks** (not Railpack), then redeploy.  
   This repo includes **`backend/nixpacks.toml`** and **`backend/railway.toml`** so install + start are explicit.
3. **Settings → Deploy → Custom Start Command** (only if needed):  
   `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables from **`backend/.env.example`** (especially `SMTP_*`, `NOTIFY_EMAIL`).

A **`backend/start.sh`** is included for builders that expect it; **`Procfile`** is a fallback for Heroku-style hosts.

### Backend (Render, Fly.io, etc.)

Deploy the `backend` folder on **Render**, **Fly.io**, or any host that runs Python + Uvicorn. Example start command:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

On Windows hosts without `$PORT`, use `--port 8000` or your provider’s documented port.

Set env vars on the host from `backend/.env.example` (`SMTP_*`, `NOTIFY_EMAIL`, etc.). Use the service’s **public HTTPS URL** as `BACKEND_URL` in Vercel.

### Notes

- **`backend/.env`** is gitignored — recreate it on the server from `backend/.env.example`.
- Demo flow: browser → Vercel `/api/contact` → server-side `fetch` to FastAPI (no browser CORS required for the form).
