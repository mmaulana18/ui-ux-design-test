# CoreOps — 5-Page Interactive SaaS Dashboard

A modern, 100% design-token-driven **5-page SaaS WebApp** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, implemented directly from audited Figma designs and W3C DTCG design tokens.

## Routes & Modules

| Route | Module | Highlights |
|---|---|---|
| `/` | Entry Redirect | Redirects cleanly to `/home` |
| `/home` | **Home Dashboard** | `Recent hires` team filter & pagination, `Earned so far` interactive bar chart, `Revenue` area chart with crosshair, `Contributions` interactive heatmap, 4 KPI cards, and editable `Customers Table` |
| `/marketing` | **Marketing Dashboard** | 4 KPI cards, `Acquisition Funnel` with conversion tooltips, `Spend by Channel` semi-circle gauge, `Channel Tabs` animated bars, `Ad Spend · ROAS` combo bar+line chart, `Visitors` multi-series area chart, and `Campaigns Table` |
| `/finance` | **Finance Dashboard** | 4 KPI cards, interactive `Cash flow` Bezier Sankey diagram, `Spending by category` concentric rings, `Portfolio` scatter/bubble chart, `Daily spending` 7×12 heatmap, and `Transactions Table` |
| `/medical-report` | **Medical Report Dashboard** | `Patient Profile` quick-edit card, `Steps` weekly bar chart, `Sleep Score` 3-segment gauge, `Most Active Days` interactive calendar, `Activity` concentric rings, `Important Alerts`, and `Patients Table` |
| `/team/billing` | **Team Billing & Settings** | Interactive `INV-2080` failed-payment recovery banner, `Current plan` switcher modal, `Next invoice` live calculator, `Usage this cycle` 48-tick segmented meter with `+ Buy credits` modal, `AI CREDITS` (`By model` / `By member`) animated bars, `Payment method` toggles, editable `Billing details`, and sortable/filterable `Invoices Table` |

## Shared Architecture

- **100% Design Token Driven (`src/styles/tokens.css`)**: Primitives, semantic surfaces/text/borders/status tokens, typography scale (`Inter` via `next/font/google`), component sizing tokens, and 60fps motion curves (`--ease-standard`, `--duration-fast/base/slow`, `prefers-reduced-motion`).
- **Dual-Mode Shared App Shell (`src/components/AppShell.tsx` & `Sidebar.tsx`)**: Top Rail Switcher (`Home | Chat | Team`) dynamically swaps Workspace and Team navigation menus, with collapsible desktop sidebar (`240px <-> 72px`) and mobile slide-over drawer.
- **Global Command Palette (`⌘K` / `⌘L`)**: Instant cross-page navigation, quick actions, and live search across **Customers**, **Campaigns**, **Transactions**, **Patients**, and **Invoices (`INV-2080`, etc.)**.
- **Animated Toast System**: Slide-up notifications with working **Undo** support on destructive actions.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Commands

```bash
npx tsc --noEmit
npm run build
```
