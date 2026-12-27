# CoreOps Marketing Dashboard

A 100% token-driven, interactive marketing analytics web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, implementing the **CoreOps Marketing Dashboard** design system with 60fps micro-interactions and responsive SVG data visualizations.

## Key Features

- **100% Token-Driven Architecture (`src/styles/tokens.css`)** — Full CSS custom property hierarchy (`--primitive-*`, `--semantic-*`, `--typography-*`, `--component-*`) plus motion tokens (`--ease-standard`, `--duration-fast/base/slow`) and `prefers-reduced-motion` support.
- **Interactive Data Visualizations**
  - **KPI Overview Row:** Smooth animated count-up transitions across timeframes (`Last 30 days`, `Last 7 days`, `Last 90 days`).
  - **Acquisition Funnel:** Interactive 4-stage bar + bezier flow chart with synchronized legend highlighting and step-to-step conversion tooltips.
  - **Spend by Channel Gauge:** Animated 4-segment semi-circle gauge with dynamic center percentage/spend readout on segment or legend hover.
  - **Tabbed Channel Breakdown:** Switch between `Channels`, `Campaigns`, `Landing pages`, and `Sessions` with re-animated progress bars and hover session tooltips.
  - **Ad Spend & ROAS Combo Chart:** Dual Y-axis bar + line chart (`Jan–Dec`) with hover crosshair, bar glow, expanded ROAS halo markers, and year selector (`This year` / `Last year`).
  - **Multi-Series Visitors Area Chart:** 3 smooth spline area series (`Organic`, `Paid`, `Social`) with synchronized 3-dot hover tooltips and clickable legend series toggles.
- **Full Campaign Operations Table**
  - Real-time search, multi-filter dropdowns (`Channel`, `Objective`, `Spend`), column sorting (`Campaign`, `Spend`), and pagination.
  - Inline `Delivery` status switcher (`Active`, `Paused`, `Draft`), quick create/edit modal, duplicate/delete actions, and a floating bulk action bar.
  - Animated toast notifications with working **Undo** support.
- **Command Palette (`⌘K` / `⌘L`) & Collapsible Sidebar**
  - Instant search across campaigns, actions, and workspace navigation.
  - Smooth collapsible desktop sidebar (`240px <-> 72px`) with hover tooltips and a responsive mobile drawer.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + W3C DTCG CSS Custom Properties (`src/styles/tokens.css`)
- **Typography:** Inter via `next/font/google`
- **Icons:** `lucide-react`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Typecheck

```bash
npm run typecheck
npm run build
npm run start
```
