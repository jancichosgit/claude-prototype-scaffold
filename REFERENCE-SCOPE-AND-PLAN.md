# REFERENCE SCOPE AND PLAN

## What the conversation is saying

This is your colleague/manager Daniel Seedr giving you a task with several layers. Let me organize it:

### Core Task

Build rapid prototypes using Vue + Vite + Vike, turning ideas/designs into working interactive demos. The emphasis is on:

- Speed and volume of output
- Using Claude Code CLI heavily (burning through tokens)
- Getting things functional, not perfect

### Technical Stack Required

- **Vue 3** - Frontend framework
- **Vite** - Build tool
- **Vike** (formerly vite-plugin-ssr) - SSR/SSG framework for Vite
- **Express.js** - For local mock API endpoints serving JSON demo data
- **Shadcn** (Vue port) - Component library for quick UI building
- **Playwright** - For headless testing

### What each prototype should demonstrate

- Pages - routing/page structure
- Components - reusable Vue components
- SEO - meta tags, proper head management
- SSR - Server-side rendering
- SSG - Static site generation
- Static pages
- Graphs/Charts - data visualization
- Interactive UI from graphic designs (e.g., old "Zigio" UI design)

### Additional Setup Tasks

1. Install "superpowers" and the "claude ui skill" - these are Claude Code extensions/skills
2. Use the repo claude-md-template - a self-learning template that builds UX best practices and rulesets based on your preferences over time
3. The distinction being made: UI = looks pretty, UX = works with proper code and architecture - Daniel wants the focus on UX (working code, good architecture)

### The Meta-Point

Daniel wants to see you actively using Claude Code CLI as your primary tool to scaffold, build, and iterate on these prototypes rapidly. The goal is to prove that you can leverage AI tooling to turn ideas into working demos fast.

### In Plain Terms

"Set up a project workspace, scaffold Vue+Vite+Vike apps, and crank out working prototypes of UI concepts - one after another - using Claude Code as your engine. Each prototype should have real pages, components, SSR/SSG, mock APIs, and tests. Don't spend too long on any single one. Show output volume."

---

## What shall we do next?

I'd suggest we start in this order:

1. Check what already exists in this repo
2. Set up the claude-md-template from the GitHub link Daniel mentioned
3. Scaffold the first Vue + Vite + Vike project with Express mock API, SSR/SSG, and basic pages/components
4. Then iterate on prototypes from there

Want me to start by exploring what's already in this repo and then begin scaffolding?

---

## Can you look at an existing work repo as reference, then use that knowledge here?

No, not directly. I can only see the repo I'm connected to in a given session. I can't connect to two repos at once. But you could:

- Copy relevant files/configs into this repo for me to reference
- Paste code snippets into the chat
- Describe the stack/structure to me

Any of those would work as a reference point.

## Can we set up a reusable scaffold that's ready to go, then just add new ideas on top?

Yes, 100%. That's exactly the right approach. The idea is:

1. **Build one solid Vue + Vite + Vike base scaffold** - with SSR/SSG configured, Express mock API, Playwright ready, Shadcn components, routing, SEO setup - all wired up and working
2. **Each new prototype idea** = copy that scaffold into a new folder (or branch), then build the specific UI/feature on top of it

You skip the setup every time. You go straight to "here's my graphic/idea, make it work."

## What does the process look like?

1. **Once:** We build the master scaffold in this repo
2. **Per idea:** Duplicate it, give it a name, and you tell me "here's the design/concept" - I build it out
3. Each prototype is its own standalone working project

Your other repo - if you want me to learn from its structure, the easiest way is just tell me what parts matter (folder structure, config patterns, component conventions) or paste them in. I'll match that style.

Want to start building the scaffold?

---

## THE PLAN

### Plan: Two-Session Scaffold Workflow (v1.0)

#### Context

Reusable baseline project for rapid prototyping (Vue + Vite + Vike). Existing repo has a working template. We split scout and builder so no single session both reads code and builds from it.

#### Roles

| Role | Where | Does | Does NOT |
|---|---|---|---|
| SCOUT | CLI Claude in WebStorm | Reads repo, outputs structured summary | Edit, create, commit, build |
| BUILDER | This session | Takes summary, builds scaffold | Read the repo directly |

#### Steps

**Step 1 — I give you the scout prompt (here, now — next message after approval)**

A copy-paste prompt for WebStorm CLI that tells it to:

1. Folder structure (top 3 levels, skip node_modules/.git)
2. Full contents of: package.json, vite.config.*, tsconfig.*, vike/SSR config, server entry
3. Full contents of: CLAUDE.md (conventions, todo, lessons)
4. Routing/pages organization — describe + key file contents
5. Component structure — describe + key file contents
6. UI library config (Shadcn or other) — show config files
7. Testing setup (Playwright config, example tests)
8. Layouts, shared utilities, patterns worth preserving
9. Output as one markdown block, ends with ## Scout Complete

Hard rule: READ ONLY. No edits, no commits, no file creation.

**Step 2 — You run the scout prompt in WebStorm**

Paste it → CLI reads → outputs summary → you copy the output.

**Step 3 — You paste the summary here**

I receive it as text. That's my full picture of what exists.

**Step 4 — I build the scaffold**

Using:

- Scout summary (from you)
- PLAN-scaffold-baseline.md (already committed, v1.0)
- Daniel's scope (when available)

I do:

1. Apply KEEP/DROP table from the plan
2. Create scaffold structure with clean configs
3. Verify: npm install, npm run dev, blank page renders, Playwright runs
4. Commit and push to claude/vue-vite-vike-prototypes-kQO5T

#### Verification

- Scout output = clean, no side effects
- Scaffold = built from summary alone
- npm install → clean
- npm run dev → boots, blank page at /
- Playwright → wired and runnable
- CLAUDE.md template present

That's the plan. Say the word and I'll give you the scout prompt to paste.

---

## DONE

I pasted scout output and you created scaffold.

## NEXT

Make sure scaffold is clean and ready to go according to the TASK SCOPE — that is THE TASKS from DANIEL.
