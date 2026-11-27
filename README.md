# ResumeFlow — AI CV Builder (MVP 1.0)

A full-stack SaaS platform for building, customizing, and exporting professional A4 resumes with live preview, autosave, multi-template switching, bilingual EN/UZ support, and optional server-side AI writing assistance.

## Architecture

```text
.
├── packages/shared/   # Shared TypeScript types, Zod schemas, template metadata & defaults
├── backend/           # Express.js + TypeScript + Prisma ORM (PostgreSQL / Neon) + Puppeteer PDF + AI service
├── frontend/          # Next.js (App Router) + TypeScript + Tailwind CSS + Zustand + TanStack Query
├── docker-compose.yml # Local PostgreSQL + Backend + Frontend orchestration
└── package.json       # npm workspaces root
```

## Features

- **Secure Authentication**: Registration, login, logout, password reset flow, bcrypt password hashing (12 rounds), HttpOnly session cookies, origin-based CSRF check, and strict per-user ownership enforcement on all CV routes.
- **User Dashboard**: Live-scaled CV card thumbnails, status badges, search/management, create blank or guided wizard, rename, duplicate, and delete with confirmation.
- **8-Step Guided Wizard & Split-Screen Editor**: Personal Info (with optional photo upload), Professional Summary, Work Experience (with achievement bullets and reordering), Education, Skills (with levels), Languages, Projects, and Certifications.
- **6 Distinct A4 Templates**: `Classic`, `Modern`, `Minimal`, `Executive`, `Creative`, and `ATS Friendly` — all driven by the same CV data model so you can switch templates without losing data.
- **Design & Layout Controls**: Accent color palette, font family, font size, section ordering, section visibility toggles, undo/redo history, and debounced cloud autosave.
- **Server-Side PDF Export**: `POST /api/resumes/:id/pdf` renders print-safe A4 HTML via Puppeteer with accurate page breaks and downloads clean filenames like `Doniyorbek_Tursunov_CV.pdf`.
- **Optional AI Writing Assistance**: Server-side abstraction supporting **OpenAI** and **Google Gemini** (`AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`). Generates summaries, rewrites experience, creates achievement bullets, suggests skills, and translates EN ↔ UZ without fabricating facts. Returns a clear setup message if credentials are not configured.
- **Bilingual (EN / UZ) + Dark/Light Mode**: Independent UI language and CV content language, designed so Russian (`ru`) can be added easily.

---

## Quick Start (Local Development)

### 1. Prerequisites
- Node.js 20+ (tested on Node 24)
- PostgreSQL 16 (via Docker Compose or [Neon](https://neon.tech))

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Update `backend/.env`:
- `DATABASE_URL`: Your Neon PostgreSQL or local PostgreSQL connection string.
  - Neon example: `postgresql://user:password@ep-example.us-east-2.aws.neon.tech/neondb?sslmode=require`
- `JWT_SECRET`: A strong random secret (32+ characters).
- `FRONTEND_URL`: `http://localhost:3000`
- `AI_PROVIDER` (`openai` or `gemini`) and `AI_API_KEY` (optional; leave empty if not using AI yet).

### 4. Start PostgreSQL & Run Migrations

If using Docker locally:
```bash
docker compose up -d postgres
```

Generate Prisma client, apply migrations, and seed templates:
```bash
npm --workspace=packages/shared run build
npm --workspace=backend run prisma:generate
npm --workspace=backend run prisma:deploy
npm --workspace=backend run prisma:seed
```

### 5. Run Development Servers

In two terminals:
```bash
npm run dev:backend
npm run dev:frontend
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:4000/api`
- Health check: `http://localhost:4000/api/health`

---

## Verification & Testing

```bash
# TypeScript checks across shared, backend, frontend
npm run typecheck

# Backend test suite (Vitest + Supertest)
npm run test:backend

# Frontend lint
npm run lint:frontend

# Full production build
npm run build
```

---

## Deployment

### Docker Compose (Full Stack)
```bash
docker compose up --build
```

### Managed Cloud Hosting
- **Database**: Create a PostgreSQL project on [Neon](https://neon.tech) and set `DATABASE_URL` with `?sslmode=require`.
- **Backend**: Deploy `backend/` (Dockerfile included with Chromium pre-installed for Puppeteer) to Render, Railway, Fly.io, or Cloud Run. Set `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`, and optional `AI_PROVIDER` / `AI_API_KEY`.
- **Frontend**: Deploy `frontend/` to Vercel, Netlify, or Cloud Run. Set `NEXT_PUBLIC_API_URL` to your deployed backend `/api` URL and `NEXT_PUBLIC_APP_NAME` to customize the brand name.
