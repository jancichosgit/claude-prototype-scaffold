# Session Report — 2026-02-14

## SCOPE (Daniel's Brief)

Build rapid prototypes using Vue + Vite + Vike, turning ideas/designs into working interactive demos. Each prototype must demonstrate: Pages, Components, SEO, SSR, SSG, Static pages, Graphs/Charts, Interactive UI, Express mock API, Playwright, Shadcn Vue. Goal: reusable scaffold as blank-slate template.

## What Was Done

### CLI & Plugin Setup

- Installed Claude Code CLI
- Installed 3 WebStorm plugins (all claude-plugins-official):
  - claude-md-management
  - frontend-design
  - superpowers
- Ran Claude Code scout on existing repo

### WebStorm Configuration

- Identified Ctrl+Esc conflict with Windows Start menu
- Documented alternative access methods and custom keybinding path

### Scaffold Build

- Created scaffold/ — Vue 3 + Vite + Vike SSR, Express, Pinia, SCSS, Playwright (21 files, 488 LOC)
- Completed scaffold to Daniel's scope: added Shadcn Vue, Tailwind CSS, Chart.js, SSG page, mock API
- Verified: dev server boots, pages render with SSR + SEO, API returns JSON

### Repository

- 3 commits pushed to claude/vue-vite-vike-prototypes-kQO5T
- Working tree clean

### Environment

- Confirmed cloud session, single-repo push restriction

## Current Situation

The scaffold was created here in _ai-on-board (Daniel's private repo). This repo is the main WebStorm project for the UI Framework — the scaffold needs to be copied out to a separate new repo so it doesn't interfere with or mess up the existing project.

### Next Step: Move scaffold to new repo

1. Create a new repository (e.g. vue-vike-prototypes or similar)
2. Copy the scaffold/ contents into the new repo root
3. Push to the new repo
4. Continue all prototype work there, keeping _ai-on-board clean

**Status:** Scaffold is safely built and committed. Ready to copy to new repo once Daniel sets it up.

---

## HANDOVER — Vue + Vite + Vike Prototype Scaffold

### What You Have

A working scaffold in _ai-on-board/scaffold/ on branch claude/vue-vite-vike-prototypes-kQO5T. It covers everything from your brief:

| Feature | Status | Where |
|---|---|---|
| Vue 3 + Vite + Vike | Done | Core setup |
| SSR | Done | Default render mode |
| SSG | Done | /about page |
| Static/SPA | Done | Configurable per page |
| SEO (Head) | Done | usePageHead() per page |
| Pinia state | Done | stores/counter.ts |
| SCSS | Done | assets/scss/ |
| Shadcn Vue | Done | Installed + configured |
| Tailwind CSS | Done | Installed + configured |
| Chart.js | Done | /charts page with vue-chartjs |
| Express mock API | Done | server/api.ts → /api/items |
| Playwright | Done | e2e/ tests |
| ESLint + Prettier | Done | Config files in root |

### Setting Up the New Repo

```bash
# 1. Create new repo on GitHub (e.g. vue-vike-prototypes)

# 2. Clone it locally
git clone git@github.com:jancichosgit/vue-vike-prototypes.git
cd vue-vike-prototypes

# 3. Copy scaffold contents (NOT the scaffold folder itself — its contents)
cp -r /path/to/_ai-on-board/scaffold/* .
cp -r /path/to/_ai-on-board/scaffold/.* . 2>/dev/null  # hidden files

# 4. Install dependencies
npm install

# 5. Run dev server
npm run dev  # → http://localhost:3000
```

### Project Structure

```
├── pages/
│   ├── index/          # Home page (SSR)
│   │   └── +Page.vue
│   ├── about/          # About page (SSG)
│   │   ├── +Page.vue
│   │   └── +config.ts  # prerender = true
│   └── charts/         # Charts demo (SSR)
│       └── +Page.vue
├── components/         # Shared Vue components
├── layouts/            # Page layouts
│   └── LayoutDefault.vue
├── stores/             # Pinia stores
│   └── counter.ts
├── assets/scss/        # Global SCSS
├── server/
│   ├── index.ts        # Express server + Vike middleware
│   └── api.ts          # Mock API routes
├── e2e/                # Playwright tests
├── renderer/           # Vike SSR renderer
│   ├── +onRenderHtml.ts
│   └── +onRenderClient.ts
└── vite.config.ts
```

### How to Build a New Prototype

Each prototype = a new page route. To add one:

```bash
# 1. Create the page directory
mkdir -p pages/my-prototype

# 2. Create +Page.vue
# — Use <script setup lang="ts">, Shadcn components, Tailwind classes

# 3. (Optional) Set render mode in +config.ts
# SSR (default) — no config needed
# SSG — export default { prerender: true }
# SPA — export default { ssr: false }

# 4. (Optional) Add mock API endpoint in server/api.ts
# router.get('/api/my-data', (req, res) => res.json({...}))

# 5. (Optional) Add Playwright test in e2e/
```

### Key Commands

```bash
npm run dev        # Dev server with HMR (localhost:3000)
npm run build      # Production build
npm run preview    # Preview production build
npm run test:e2e   # Run Playwright tests
npm run lint       # ESLint
npm run format     # Prettier
```

### What to Do Next

Pick a prototype to build. Ideas from the scope:

1. **Interactive UI demo** — forms, modals, drag-and-drop using Shadcn Vue
2. **Charts dashboard** — multiple chart types, live data from mock API
3. **Zigio design replica** — turn a design into a working page
4. **Data table** — sortable, filterable, paginated with mock API

### For the Next Claude Code Session

Drop this into the new repo's CLAUDE.md or paste it at session start:

> Context: This is a Vue 3 + Vite + Vike prototype scaffold. Stack: Vue 3, Vite, Vike (SSR/SSG/SPA), Express, Pinia, SCSS, Tailwind CSS, Shadcn Vue, Chart.js (vue-chartjs), Playwright. Each prototype is a page route under pages/. Mock API lives in server/api.ts. Goal: rapidly build interactive demos from designs/ideas.
