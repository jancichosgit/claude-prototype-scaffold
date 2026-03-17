# Plan: Complete Scaffold to Match Daniel's Scope

**Version:** 2.0
**Status:** Approved
**Created:** 2026-02-14
**Supersedes:** PLAN-scaffold-baseline.md (v1.0)

---

## Context

Scaffold exists at `/scaffold/` — Vue 3 + Vite + Vike + Express + Playwright + Pinia + SCSS. Built from scout output + PLAN-scaffold-baseline.md. But it's **incomplete against Daniel's actual scope**. Missing: Shadcn Vue, SSG/prerender, mock API routes, chart library. Plus 3 uncommitted config files.

**Goal:** Close every gap so the scaffold is a true blank-slate ready for rapid prototyping. Every Daniel requirement wired up. Copy it, build on it, go.

---

## Daniel's Scope Requirements

Each prototype must demonstrate:
- Pages — routing/page structure
- Components — reusable Vue components
- SEO — meta tags, proper head management
- SSR — server-side rendering
- SSG — static site generation
- Static pages
- Graphs/Charts — data visualization
- Interactive UI from graphic designs
- Express mock API — serving JSON demo data
- Playwright — headless testing
- Shadcn (Vue port) — component library

---

## Gaps to Close

| # | Gap | What to do |
|---|-----|------------|
| 1 | **Shadcn Vue not installed** | Install `shadcn-vue` + `radix-vue` + `tailwindcss` + required deps. Add `components.json` config. Import base styles. |
| 2 | **No SSG/prerender** | Add `prerender` config to Vike. Create one example static page (`/about`) with `prerender: true`. |
| 3 | **No mock API** | Add `/api/demo` Express route in `vite_server/index.js` returning sample JSON. Add `/api/` directory with demo data file. |
| 4 | **No chart library** | Install `chart.js` + `vue-chartjs`. No example component needed — just wired and importable. |
| 5 | **3 files uncommitted** | Stage and commit: root `CLAUDE.md`, `scaffold/.gitignore`, `scaffold/package-lock.json`. |
| 6 | **Verify everything boots** | `npm install` clean, `npm run dev` boots, page renders at `/`, Playwright runs. |

---

## Files to Modify

- `scaffold/package.json` — add Shadcn Vue, Tailwind, chart.js, vue-chartjs deps
- `scaffold/vite.config.js` — add Tailwind plugin if needed
- `scaffold/vite_server/index.js` — add `/api/demo` mock route before catch-all
- `scaffold/pages/about/+Page.vue` — new static/SSG example page
- `scaffold/pages/about/+config.js` — prerender: true, title, description
- `scaffold/renderer/+onRenderHtml.js` — possibly add Tailwind CSS link
- `scaffold/styles/_global.scss` — import Shadcn base styles
- `scaffold/CLAUDE.md` — update with Shadcn, chart, SSG conventions
- New: `scaffold/api/demo.json` — sample mock data
- New: `scaffold/tailwind.config.js` — Tailwind config
- New: `scaffold/postcss.config.js` — PostCSS for Tailwind

---

## Execution Order

1. Install deps: `shadcn-vue`, `radix-vue`, `tailwindcss`, `postcss`, `autoprefixer`, `chart.js`, `vue-chartjs`
2. Add Tailwind + PostCSS configs
3. Wire Tailwind into the build (vite config or CSS import)
4. Add mock API route + demo JSON
5. Add `/about` SSG page with prerender config
6. Update `scaffold/CLAUDE.md` with new conventions
7. Verify: `npm install`, `npm run dev`, pages render, Playwright passes
8. Stage all changes + 3 orphan files
9. Present to user for commit approval

---

## Verification

- `npm install` → clean, no warnings
- `npm run dev` → boots at http://localhost:3000
- `/` → renders index page
- `/about` → renders static/SSG page
- `/api/demo` → returns JSON
- Shadcn components importable (no runtime errors)
- `chart.js` importable
- `npm run test:e2e` → Playwright runs
- No untracked files left
