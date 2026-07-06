# GitHub Progression UI

> A personal GitHub activity dashboard with AI-powered progress report generation.

---

## What It Does

GitHub Progression UI pulls your GitHub activity into a clean, single-page dashboard and lets you generate natural-language progress reports with one click.

```
Your GitHub Activity → Dashboard → AI Report → Share / Archive
```

### Key Features

| Feature | Description |
|---|---|
| 📊 **Repository Grid** | Overview of your repos with stars, forks, and recent pushes |
| 🔥 **Contribution Heatmap** | Year-at-a-glance commit frequency map |
| 📈 **Activity Visualization** | Per-repo commit history charts |
| 📰 **Activity Feed** | Chronological list of recent commits across all repos |
| 🤖 **AI Report Generation** | Four report types powered by the Moonshot API |
| 📂 **Report History** | Every generated report saved and searchable |

### Report Types

- **Progress** — What have I accomplished lately?
- **What's Next** — What should I work on next?
- **What's Done** — A summary of completed work
- **Full Overview** — Everything, combined

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| UI Components | shadcn/ui + Radix UI + Tailwind CSS |
| Backend | Hono (Node.js) |
| API Layer | tRPC |
| Data Fetching | React Query |
| Database | Drizzle ORM (SQLite / Postgres) |
| AI | Moonshot API |
| Testing | Vitest |

---

## Getting Started

### Prerequisites

- Node.js 20+
- A GitHub personal access token
- A Moonshot API key (for report generation)

### 1 — Clone & Install

```bash
git clone https://github.com/your-username/github-progression-ui.git
cd github-progression-ui/app
npm install
```

### 2 — Configure Environment

```bash
cp .env.example .env
```

Open `.env` and fill in:

```env
# ── Backend ──────────────────────────────────────────
APP_ID=               # Application ID
APP_SECRET=           # Application secret (used for JWT signing)

# ── Frontend ─────────────────────────────────────────
VITE_APP_ID=          # Same APP_ID, exposed to the Vite client

# ── Database ─────────────────────────────────────────
DATABASE_URL=         # MySQL connection string
                      # e.g. mysql://user:pass@host:3306/dbname

# ── GitHub ───────────────────────────────────────────
GITHUB_TOKEN=ghp_your_token_here

# ── AI (Moonshot) ─────────────────────────────────────
MOONSHOT_API_KEY=sk-your_key_here
```

### 3 — Set Up the Database

```bash
npm run db:push
```

### 4 — Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Project Layout

```
github-progression-ui/
├── app/                      # Everything runnable lives here
│   ├── api/                  # Backend (Hono server, tRPC routers)
│   │   ├── routers/          # tRPC endpoint definitions
│   │   ├── lib/              # Shared backend utilities & GitHub client
│   │   └── boot.ts           # Server entry point
│   ├── src/                  # Frontend (React + Vite)
│   │   ├── pages/            # Full-screen page components
│   │   │   └── Dashboard.tsx # Main dashboard page
│   │   ├── components/       # Feature components
│   │   │   ├── RepoGrid.tsx
│   │   │   ├── ContributionHeatmap.tsx
│   │   │   ├── ActivityVisualization.tsx
│   │   │   ├── ActivityFeed.tsx
│   │   │   ├── ReportDisplay.tsx
│   │   │   ├── ReportHistory.tsx
│   │   │   ├── GenerateDropdown.tsx
│   │   │   ├── StatsBar.tsx
│   │   │   └── ui/           # shadcn/ui primitives (40+ components)
│   │   ├── hooks/            # Custom React hooks
│   │   ├── providers/        # tRPC + React Query setup
│   │   └── lib/              # Frontend utilities
│   ├── contracts/            # Shared TypeScript types (frontend ↔ backend)
│   └── db/                   # Drizzle schema, migrations, seed
├── scripts/                  # Dev tooling & git guardrails
└── docs/                     # Additional documentation
```

---

## Available Commands

Run all commands from inside the `app/` directory.

```bash
# Development
npm run dev          # Start dev server (Vite + Hono)
npm run build        # Build for production
npm run preview      # Preview the production build

# Quality
npm run check        # TypeScript type checking
npm run lint         # ESLint
npm run format       # Prettier
npm run verify       # check + lint + build (all three)

# Testing
npm test             # Run Vitest once

# Database
npm run db:generate  # Generate a new migration
npm run db:migrate   # Apply pending migrations
npm run db:push      # Push schema to DB (dev shortcut)

# Production
npm run start        # Run the production server
```

---

## Development Workflow

This repo uses an **AI-agent-first** workflow with automated guardrails:

1. **Agent codes** on `main` and runs `npm run verify`
2. **Agent commits** — Husky hooks enforce code quality and commit format automatically
3. **Agent runs the local PR** (`node scripts/local-pr.js`) — must print `CLEAN`
4. **Human reviews** the verdict and does the final `git push`

See [AI_AGENT_GUIDE.md](AI_AGENT_GUIDE.md) and [QUICKSTART.md](QUICKSTART.md) for the full workflow.

---

## Documentation Index

| Document | Purpose |
|---|---|
| [QUICKSTART.md](QUICKSTART.md) | 5-minute setup guide |
| [AI_AGENT_GUIDE.md](AI_AGENT_GUIDE.md) | Full agent development guide |
| [GUARDRAILS.md](GUARDRAILS.md) | Complete rulebook |
| [GUARDRAILS_OVERVIEW.md](GUARDRAILS_OVERVIEW.md) | Philosophy & benefits |
| [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md) | Git branch safety setup |
| [CHANGELOG.md](CHANGELOG.md) | What changed and when |

---

## License

Private project. All rights reserved.

---

**Last Updated:** 2026-07-06
