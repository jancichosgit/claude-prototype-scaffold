# PLAN: Reusable Prototyping Baseline Scaffold

**Version:** 1.0
**Status:** Draft
**Created:** 2025-02-14

---

## Goal

Create a reusable baseline project for rapid UI prototyping based on the existing Vue + Vite + Vike setup. Each new prototype (from Daniel's image-based tasks) starts by copying this scaffold.

---

## Steps

### Step 1 — Audit Existing Repo

- Read folder structure (top 3 levels)
- Read all config files: `package.json`, `vite.config.*`, `tsconfig.*`, vike config, express/server setup
- Read CLAUDE.md (conventions, todo, lessons)
- Identify UI library setup (Shadcn or other)
- Identify testing setup (Playwright or other)
- Identify routing/pages pattern
- Identify component structure pattern

**Output:** Internal understanding of what exists. No changes made.

### Step 2 — Define Baseline Scope

Keep only what serves prototyping:

| KEEP | DROP |
|------|------|
| Vue + Vite + Vike core config | Prototype-specific pages/components |
| SSR/routing setup | Feature-specific API endpoints |
| UI component library (Shadcn etc.) | Business logic |
| TypeScript config | Test data tied to specific prototypes |
| Playwright wiring (empty) | |
| Express skeleton (if applicable) | |
| CLAUDE.md template | |
| Locked dependencies | |

### Step 3 — Create the Scaffold

Structure:

```
scaffold/
├── pages/
│   └── index/
│       └── +Page.vue          # Blank starter page
├── components/
│   └── .gitkeep               # Ready for prototype components
├── layouts/
│   └── LayoutDefault.vue      # Base layout with UI library
├── server/                    # Express skeleton (if in existing)
├── tests/
│   └── example.spec.ts        # Empty Playwright test wired up
├── package.json               # All deps locked
├── vite.config.*               # Copied and cleaned
├── tsconfig.*                  # Copied and cleaned
├── CLAUDE.md                  # Template with conventions
└── README.md                  # "How to start a new prototype"
```

### Step 4 — Verify

- `npm install` works clean
- `npm run dev` boots without errors
- Blank page renders at `/`
- Playwright runs (even if 0 real tests)
- CLAUDE.md is readable by CLI Claude

### Step 5 — Commit & Document

- Commit scaffold to branch
- Update CLAUDE.md with lessons from this process

---

## Usage (after scaffold exists)

For each new prototype from Daniel:
1. Copy scaffold to new branch
2. Paste Daniel's scope/images into the session
3. Build on top of the baseline

---

## Version History

| Version | Date | Change |
|---------|------|--------|
| 1.0 | 2025-02-14 | Initial plan |
