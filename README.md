# DevArcade – Coding Interview Preparation Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge&logo=vercel)](https://interview-os-three.vercel.app/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2016-black?style=for-the-badge&logo=next.js)]()
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript)]()
[![PostgreSQL](https://img.shields.io/badge/Database-Neon%20PostgreSQL-336791?style=for-the-badge&logo=postgresql)]()

DevArcade is a full-stack coding and interview preparation platform that combines structured learning paths, dual-engine interactive code execution, automated output verification, and personalized XP progress tracking.

**Live App:** https://interview-os-three.vercel.app/

---

## Why DevArcade?

Most learning platforms focus only on passive video content, while coding platforms focus only on standalone problem lists.

**DevArcade bridges this gap** by combining structured chapter-by-chapter curriculum, hands-on browser & sandboxed code execution, hint XP penalties, and progress tracking into a unified developer workspace.

---

## Features

### Authentication & Access Control
- Secure authentication and session handling with Clerk
- Automatic user provisioning on sign-in
- Protected learning, dashboard, and execution routes via Clerk middleware
- Role-restricted admin seed endpoints (`ADMIN_EMAILS`)

### Learning Platform
- Browse and filter structured learning paths by keyword and difficulty
- Free enrollment with idempotent database tracking
- Freemium chapter gating: Chapters 1–2 are free; Chapters 3+ require Pro (`unlimited` plan) via Clerk Billing

### Dual-Engine Interactive Workspace
- **Web Track (HTML / CSS / JavaScript / React):** Runs directly inside the browser via **Sandpack** (`iframe` preview, sub-100ms feedback, zero server compute)
- **Compiled / Scripted Track (Python / C++ / Java):** Uses **CodeMirror 6** syntax extensions paired with a custom terminal panel executing remotely on **Judge0 CE** inside isolated Linux sandboxes
- Automated server-side verification using regex rules (including PCRE inline flags) or normalized Judge0 `stdout` comparison
- Integrated hints with configurable `hintXpPenalty` deductions

### Progress Tracking
- Real-time XP tracking synced across header, course status, and dashboard
- Batch-aggregated course progress cards (eliminating N+1 queries)
- Atomic SQL counter updates and duplicate-submission protection via PostgreSQL composite unique indexes

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| Backend | Next.js Route Handlers (`app/api/**`) |
| Database | Neon Serverless PostgreSQL, Drizzle ORM (`neon-http`) |
| Authentication & Billing | Clerk (`@clerk/nextjs`) |
| Code Editor | CodeMirror 6 + Sandpack (`@codesandbox/sandpack-react`) |
| Web Execution | Sandpack (in-browser iframe) |
| Multi-Language Execution | Judge0 CE API (Python, C++, Java) |
| Deployment | Vercel |

---

## System Architecture

```text
                             User Browser
                                  │
                                  ▼
                    Next.js 16 App Router Frontend
                                  │
              ┌───────────────────┴───────────────────┐
              ▼                                       ▼
   Web Lessons (HTML/CSS/JS/React)         Backend Languages (Python/C++/Java)
              │                                       │
              ▼                                       ▼
     Sandpack Client Sandbox                 Next.js API Routes (/api/execute, /api/exercise/complete)
     (Browser iframe, <100ms)                         │
                                                      ▼
                                                Judge0 CE API
                                            (Isolated Linux Sandbox)
                                                      │
                                                      ▼
                                         Neon PostgreSQL + Drizzle ORM
                                       (Atomic XP & Completion Records)
```

---

## Folder Structure

```text
app/            Next.js App Router pages, layouts, and API route handlers
components/     Reusable UI primitives (shadcn/ui + Tailwind)
config/         Database connection (Neon), Drizzle schema, and language registry
context/        React contexts for user profile/XP and course catalog caching
lib/            Shared utilities (Judge0 client, admin/premium guards, seed helpers, validation)
types/          Shared TypeScript domain types
public/         Static assets
```

---

## Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/shubham79a/interview-os.git
cd interview-os
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file:

```env
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/

JUDGE0_API_URL=https://ce.judge0.com
# Optional if using RapidAPI-hosted Judge0:
# JUDGE0_API_KEY=
# JUDGE0_API_HOST=

# Comma-separated emails allowed to trigger /api/admin/seed-* routes
ADMIN_EMAILS=
```

### 4. Push Schema & Start Development Server

```bash
npx drizzle-kit push
npm run dev
```

---

## Engineering Highlights

- **Dual-Backend Execution Split:** In-browser execution via Sandpack for web tracks and server-side Judge0 execution for Python/C++/Java.
- **Server-Side Security & Anti-Tampering:** Canonical XP, hint penalties, enrollment checks, and Pro chapter gating are enforced on the server; duplicate completions are blocked via composite unique indexes and atomic `db.batch()` increments.
- **Zero N+1 Dashboard Aggregation:** Enrolled course progress fetches courses, exercises, and completions in parallel via Drizzle `inArray()`.
- **Normalized Relational Schema:** Foreign keys and typed columns across `users`, `courses`, `courseChapters`, `exercise`, `enrollCourse`, and `completeExercise`.

---

## Roadmap

- [x] Judge0 integration for multi-language code execution
- [x] Automated solution evaluation using regex and normalized stdout matching
- [x] Server-side Pro chapter gating and hint XP penalties
- [ ] Submission history & code persistence per exercise
- [x] Interactive custom `stdin` input panel in the console
- [ ] Real contact form delivery (persist inquiries in DB or send email via Resend)
- [ ] Timed contests & live leaderboard

---

## Author

**Shubham Kumar**

- GitHub: https://github.com/shubham79a
- LinkedIn: https://www.linkedin.com/in/shubham-kumar-894799290
