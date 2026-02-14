# Prototype Ranking — Stack Compatibility Analysis

Great findings. Here's what the research shows — matched against your prototype ideas:

## What Works Best With Your Stack

### The Stack Sweet Spots

Shadcn Vue has 71 components including some that map directly to your prototypes. Here's the ranking by how much is already built for you:

**A7 Dashboard — BEST FIT (90% pre-built)**
Shadcn Vue ships a full dashboard example: metrics cards, charts, sidebar nav, data table with sorting/filtering/pagination. You basically clone it and customize. Also: Shadcn Vue has its own Chart component using Unovis (separate from the Chart.js we installed). You get two chart libraries to pick from.

**A1 Nav Shell — EXCELLENT FIT (85% pre-built)**
The Sidebar component is massive: collapsible, icon-only mode, offcanvas, floating, inset, nested menus, keyboard shortcut (Cmd+B), state persistence. Plus NavigationMenu, DropdownMenu, Sheet. Your whole app shell can be assembled from parts.

**A6 Checkout — GREAT FIT (80% pre-built)**
Shadcn Vue has a native Stepper component for multi-step flows, with Zod validation support. Combine with Form, Input, Card, Button. The multi-step pattern is a first-class citizen.

**A5 Settings — GREAT FIT (80% pre-built)**
Form, Switch, Select, Input, Tabs, Separator, Toggle — all native. Settings page is pure composition, minimal custom CSS.

**A3 Search — GOOD FIT (70% pre-built)**
The Command component is a search palette out of the box. Plus Input, Select, Card for results and filters. Data Table (TanStack Table) for structured results with sorting/filtering/pagination.

**B1 Landing — GOOD FIT (65% composition)**
Card, Button, Avatar, Badge + Tailwind grid. No complex state. SSG via Vike `prerender: true`. Fast to build, mostly layout + copy.

**B2/B3 Blog — GOOD FIT (60% composition)**
Card, Badge, Pagination, Separator, Avatar. SSG. Vike parameterized routes for post slugs. Main work is the content system, not components.

**A2 Design System — MODERATE (50% manual)**
Tabs, Badge, Grid help organize it, but the gallery itself is custom — you're rendering your own tokens. Worth doing but not the quickest win.

**A4 Viewer — MOST CUSTOM (40% pre-built)**
Resizable panels, Dialog, Tabs, Tooltip exist. But the viewer layout (media area + details sidebar + actions) needs significant custom composition. Hardest prototype.

## Key Discovery: Two Chart Options

Your scaffold has Chart.js + vue-chartjs installed, but Shadcn Vue also ships its own Chart component using Unovis. You can use either:

- **Shadcn Charts (Unovis)** — matches Shadcn styling automatically, composable
- **Chart.js** — more chart types, bigger ecosystem, needs manual styling to match

## Revised Recommendation

Based on what the stack supports best, here's the highest-leverage order:

| Priority | Prototype | Why |
|----------|-----------|-----|
| 1 | A7 Dashboard | Most pre-built. Clone Shadcn example, customize. Proves the stack works end-to-end. |
| 2 | A1 Nav Shell | Sidebar component does 85% of the work. Foundation for everything else. |
| 3 | B1 Landing | Fast, no scout needed, gets a public page live. Pure Tailwind composition. |
| 4 | A6 Checkout | Stepper + Form = native pattern. Impressive multi-step flow quickly. |
| 5 | A3 Search | Command + DataTable. Core Seedr interaction. |
| 6 | A5 Settings | Pure form composition. Quick win. |
| 7 | B2 Blog | SSG pair, content-focused. |
| 8 | A2 Design System | Useful reference tool but more manual work. |
| 9 | A4 Viewer | Most custom — save for when patterns are established. |

## Sources

- [Shadcn Vue Components](https://www.shadcn-vue.com/docs/components)
- [Shadcn Vue Dashboard Example](https://www.shadcn-vue.com/examples/dashboard)
- [Shadcn Vue Sidebar](https://www.shadcn-vue.com/docs/components/sidebar)
- [Shadcn Vue Data Table](https://www.shadcn-vue.com/docs/components/data-table)
- [Shadcn Vue Chart (Unovis)](https://www.shadcn-vue.com/docs/charts)
- [Shadcn Vue Stepper](https://www.shadcn-vue.com/docs/components/stepper)
