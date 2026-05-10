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

- **Frontend** → Vercel (connect GitHub repo, set root directory to `frontend`)
- **Backend** → Railway / Render / any Python host (set `ENVIRONMENT=production`)
