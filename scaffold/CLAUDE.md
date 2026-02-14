# Prototype Scaffold

Rapid prototyping baseline: Vue 3 + Vite + Vike SSR/SSG + Pinia + SCSS (BEM) + Tailwind + Shadcn Vue + Chart.js.

## Commands

```
npm run dev          # Dev server (port 3000)
npm run build        # Production build
npm run test         # Vitest unit tests
npm run test:e2e     # Playwright E2E tests
```

## Structure

- `/pages/` — Vike file-based routing. Add new pages as folders with `+Page.vue`
- `/components/` — Vue 3 SFCs. Use BEM naming in SCSS
- `/stores/` — Pinia stores
- `/styles/` — SCSS tokens, variables, mixins, global styles + Tailwind
- `/renderer/` — SSR: app factory, layout, render hooks
- `/vite_server/` — Express dev/prod server + mock API routes
- `/api/` — Mock JSON data files served by Express
- `/e2e/` — Playwright tests

## Conventions

- **BEM** for all CSS class names: `block__element--modifier`
- **Tailwind** available for utility classes alongside BEM
- **Options API** by default, Composition API when it's cleaner
- **Absolute imports** via `/` prefix: `import X from '/components/X.vue'`
- **Dark mode** via `.dark-mode` ancestor class + CSS custom properties
- **No TypeScript** — pure JS project
- SCSS tokens auto-injected via `vite.config.js` `additionalData`

## Adding a Page

1. Create `pages/my-page/+Page.vue`
2. Add `pages/my-page/+config.js` for title/description/SEO
3. It's automatically routed at `/my-page`

## SSG / Static Pages

1. Add `prerender: true` in the page's `+config.js`
2. Page will be pre-rendered at build time
3. See `/pages/about/` for a working example

## Adding a Component

1. Create `components/SMyComponent.vue` (S prefix for shared)
2. Use `<style lang="scss" scoped>` with BEM classes
3. Tokens are available — use `$color-primary`, `$space-md`, etc.

## Shadcn Vue Components

- `shadcn-vue` + `radix-vue` are installed and ready
- Import components from `shadcn-vue` as needed
- Tailwind is wired up (required by Shadcn)

## Charts / Data Visualization

- `chart.js` + `vue-chartjs` are installed
- Import chart components: `import { Bar, Line, Pie } from 'vue-chartjs'`
- Register Chart.js elements as needed per component

## Mock API

- Express serves `/api/demo` returning JSON from `/api/demo.json`
- Add new routes in `vite_server/index.js` before the catch-all handler
- Add new JSON data files in `/api/`

## Do Not

- Remove `@use "/styles/_tokens.scss" as *` from SCSS files loaded via `@use`
- Use `.component.dark-mode` — use `.dark-mode .component` instead
- Add API routes after the Vike catch-all `*path` handler
- Skip testing before marking work done
