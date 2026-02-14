# Prototyping Guide

## What You Have (Static Inputs — Locked In)

### The Scaffold (Ready)

A working blank-slate at `scaffold/` with everything from Daniel's scope wired up:

| Requirement | Status | How It Works |
|---|---|---|
| Pages / Routing | Done | Vike file-based routing — add folder under `pages/`, drop in `+Page.vue` |
| Components | Done | `components/` dir, BEM naming, SCSS scoped |
| SEO | Done | `title` + `description` in each page's `+config.js`, rendered in `<head>` |
| SSR | Done | Default render mode — every page is server-rendered out of the box |
| SSG | Done | Add `prerender: true` to any page's `+config.js` — see `/about` example |
| SPA/Static | Done | Add `ssr: false` to skip server rendering on any page |
| Charts | Done | `chart.js` + `vue-chartjs` installed — import `Bar`, `Line`, `Pie`, etc. |
| Interactive UI | Done | Shadcn Vue + Radix Vue + Tailwind v4 ready to import |
| Mock API | Done | Express serves `/api/demo` from JSON files — add routes in `vite_server/index.js` |
| Playwright | Done | `e2e/` wired, `npm run test:e2e` runs |
| Dark Mode | Done | CSS custom properties + `.dark-mode` class toggle via Pinia store |

### The Tools (Installed)

| Tool | What It Does |
|---|---|
| **Claude Code CLI** | Your prototyping engine — describe what you want, it builds it |
| **WebStorm plugin: claude-md-management** | Manages CLAUDE.md — the file Claude reads for project rules/conventions |
| **WebStorm plugin: frontend-design** | Helps translate designs into frontend code |
| **WebStorm plugin: superpowers** | Extended Claude Code capabilities in the IDE |

### The Rules (From Daniel)

1. **Speed over perfection** — functional demos, not polished products
2. **UX over UI** — working code and good architecture matter more than looking pretty
3. **Volume** — crank out prototypes one after another
4. **Each prototype = a page route** — don't create separate projects, just add pages

---

## How to Start a Prototype (The Workflow)

**Step 1 — Pick an idea** (or Daniel gives you one)

**Step 2 — Tell Claude Code what to build.** Example prompts:

> "Add a page at `/dashboard` with a bar chart showing monthly sales data from the mock API. Use Shadcn Card components for layout. SSR."

> "Create `/contacts` — a data table with sorting, filtering, and pagination. Mock API should serve 50 fake contacts. Use Shadcn Table."

> "Build `/login` — a login form with email/password, validation, error states. SPA mode (no SSR). Shadcn Form + Input components."

**Step 3 — Claude builds it:**
- Creates `pages/dashboard/+Page.vue` + `+config.js`
- Adds mock API route in `vite_server/index.js` + JSON data in `api/`
- Imports Shadcn components, Chart.js, whatever's needed
- Adds a Playwright test in `e2e/`

**Step 4 — Verify:** `npm run dev`, check localhost:3000/dashboard

**Step 5 — Next prototype.** Repeat.

---

## Prototype Ideas (Ranked by Complexity)

### Tier 1 — Quick Wins (30 min each)

| Idea | What It Proves | Key Tech |
|---|---|---|
| **Charts dashboard** (`/charts`) | Data viz, API integration | `vue-chartjs` Bar/Line/Pie, mock API with chart data |
| **Contact list** (`/contacts`) | Data tables, CRUD patterns | Shadcn Table, sorting/filtering, `/api/contacts` |
| **Settings page** (`/settings`) | Forms, state, toggles | Shadcn Form/Switch/Select, Pinia persistence |

### Tier 2 — Medium Builds (1-2 hours)

| Idea | What It Proves | Key Tech |
|---|---|---|
| **Kanban board** (`/kanban`) | Drag-and-drop, interactive UI | Columns + cards, state management, mock tasks API |
| **Product catalog** (`/products`) | Grid layouts, filtering, detail views | Shadcn Card, search/filter, `/api/products`, SSG for detail pages |
| **Notifications center** (`/notifications`) | Real-time UI, badges, read/unread | Toast components, polling mock API, state transitions |

### Tier 3 — Showcase Pieces

| Idea | What It Proves | Key Tech |
|---|---|---|
| **Zigio design replica** | Turning a graphic design into working code | Pixel-accurate from image, responsive, all interactions |
| **Analytics dashboard** | Everything combined | Multiple charts, data tables, filters, real-time updates, SSR |

---

## The Pattern (Every Time)

```
1. pages/my-prototype/+Page.vue     <- the UI
2. pages/my-prototype/+config.js    <- SEO + render mode
3. api/my-data.json                 <- mock data
4. vite_server/index.js             <- add route for /api/my-data
5. e2e/my-prototype.spec.js         <- test it works
```

That's 5 files per prototype. The scaffold handles everything else.

---

## Recommendation

Start with **Charts dashboard** as prototype #1. It's the fastest win — the data is already in `api/demo.json`, `vue-chartjs` is installed, and it hits multiple scope requirements (charts, API, components, SSR) in one page. From there, do a **data table** to prove interactive UI + Shadcn, then tackle a design replica when Daniel provides one.
