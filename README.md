# CoreOps — 7-Page Interactive SaaS Dashboard

A modern, 100% design-token-driven **7-page SaaS WebApp** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, implemented directly from audited Figma designs and W3C DTCG design tokens.

## Routes & Modules

| Route | Module | Highlights |
|---|---|---|
| `/` | Entry Redirect | Redirects cleanly to `/home` |
| `/home` | **Home Dashboard** | `Recent hires` team filter & pagination, `Earned so far` interactive bar chart, `Revenue` area chart with crosshair, `Contributions` interactive heatmap, 4 KPI cards, and editable `Customers Table` |
| `/marketing` | **Marketing Dashboard** | 4 KPI cards, `Acquisition Funnel` with conversion tooltips, `Spend by Channel` semi-circle gauge, `Channel Tabs` animated bars, `Ad Spend · ROAS` combo bar+line chart, `Visitors` multi-series area chart, and `Campaigns Table` |
| `/finance` | **Finance Dashboard** | 4 KPI cards, interactive `Cash flow` Bezier Sankey diagram, `Spending by category` concentric rings, `Portfolio` scatter/bubble chart, `Daily spending` 7×12 heatmap, and `Transactions Table` |
| `/medical-report` | **Medical Report Dashboard** | `Patient Profile` quick-edit card, `Steps` weekly bar chart, `Sleep Score` 3-segment gauge, `Most Active Days` interactive calendar, `Activity` concentric rings, `Important Alerts`, and `Patients Table` |
| `/chat` | **Team Messages & Chat** | 2-column split messaging workspace with 9 `CoreOps` team threads, sidebar category filtering (`All messages`, `Direct messages`, `Channels`, `Mentions`, `Pinned`, `Archived`), real-time search & in-chat search, unread auto-clear, `+ New message` modal, mini emoji picker, attachment chips, and real-time composer with 1.2s simulated typing + auto-reply |
| `/team/billing` | **Team Billing & Settings** | Interactive `INV-2080` failed-payment recovery banner, `Current plan` switcher modal, `Next invoice` live calculator, `Usage this cycle` 48-tick segmented meter with `+ Buy credits` modal, `AI CREDITS` (`By model` / `By member`) animated bars, `Payment method` toggles, editable `Billing details`, live Settings sub-tabs (`Billing` <-> `Integrations`), and sortable/filterable `Invoices Table` |
| `/team/integrations` | **Team Integrations** | 12-app `Apps` directory with live category filters (`All`, `Communication`, `Engineering`, `Design`, `Storage`, `Security`), real-time search, dynamic `"X of 12 apps connected to CoreOps."` counter, OAuth `Connect` permissions modal & `Configure`/`Disconnect` modal (with Undo Toast); sortable `API keys` table (`core_live_••••` / `core_test_••••`) with `+ Create key` generator, copy key, & revoke; and `Webhooks` table with `+ Add endpoint` modal and live `Retry / Test delivery` (`502` -> `Healthy / 200 OK`) |

## Shared Architecture

- **100% Design Token Driven (`src/styles/tokens.css`)**: Primitives, semantic surfaces/text/borders/status tokens, typography scale (`Inter` via `next/font/google`), component sizing tokens, and 60fps motion curves (`--ease-standard`, `--duration-fast/base/slow`, `prefers-reduced-motion`).
- **3-Mode Shared App Shell (`src/components/AppShell.tsx` & `Sidebar.tsx`)**: Top Rail Switcher (**`Home | Chat | Team`**) dynamically switches Workspace, Chat, and Team navigation menus with zero dead links, collapsible desktop sidebar (`240px <-> 72px`), and mobile slide-over drawer.
- **Global Command Palette (`⌘K` / `⌘L`)**: Instant cross-page navigation across all **7 routes**, quick actions, and live search across **Apps**, **API Keys**, **Chat Threads**, **Invoices (`INV-2080`)**, **Customers**, **Campaigns**, **Transactions**, and **Patients**.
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
