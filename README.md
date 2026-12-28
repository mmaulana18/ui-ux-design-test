# CoreOps Dashboard

Modern 4-page SaaS Operations WebApp built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, powered 100% by **W3C DTCG Design System Tokens** (`primitives`, `semantic`, `typography`, `components`) and 60fps CSS/SVG micro-interactions.

## Pages & Routes

| Route | Workspace | Highlights |
|---|---|---|
| `/` | Root Redirect | Automatically routes to `/home` |
| **`/home`** | **Home Workspace** | `Recent hires` (team filter & pagination), `Earned so far` (12-month animated track bar chart), `Revenue` (smooth interactive area chart), `Contributions this year` (5×28 interactive heatmap + 4 mini metrics), 4 KPI cards, `Customers Table` (12 rows, inline `Purchase` & `Status` switchers, bulk actions, edit/duplicate/delete + Undo), `+ Create ticket` modal |
| **`/marketing`** | **Growth & Marketing** | 4 KPI cards, 5 interactive hover charts (`Acquisition Funnel`, `Spend by Channel` semi-circle gauge, `Channel Tabs`, `Ad Spend · ROAS` combo bar+line, `Visitors` multi-series area with legend toggles), `Campaigns Table` (10 rows, inline delivery switcher, bulk actions, Undo), `+ New campaign` modal |
| **`/finance`** | **Treasury & Finance** | 4 KPI cards (`Total balance`, `Income`, `Expenses`, `Invested`), interactive `Cash flow` Sankey diagram (3 income sources → 7 spending/savings allocations with hover path highlighting & tooltips), `Spending by category` 5-ring concentric chart, `Portfolio` return-vs-risk bubble scatter with clickable legend filters, `Daily spending` 7×12 blue heatmap, `Transactions Table` (10 rows, inline `Account` switcher, bulk actions, edit/duplicate/delete + Undo), `+ Add transaction` modal |
| **`/medical-report`** | **Clinical Medical Report** | `Patient Profile Card` (quick edit), `Steps` weekly bar chart, `Sleep Score` 3-segment arc gauge, `Most Active Days` interactive calendar (`15–31`) with popover vitals, `Activity` concentric rings, `Important Alerts` with acknowledge feedback, `Patients Table` (12 rows, view drawer, inline status/admission switchers, bulk actions, Undo), `+ File a report` modal |

## Shared Shell & Interactions

- **Collapsible Sidebar (`240px ↔ 72px`) + Responsive Mobile Drawer** with active route highlighting (`usePathname()`) and `Home` badge counter (`152`).
- **Global Command Palette (`⌘K` / `⌘L`):** Instant cross-page navigation (`/home`, `/marketing`, `/finance`, `/medical-report`), quick actions (`+ Create ticket`, `+ New campaign`, `+ Add transaction`, `+ File a report`), and unified search across **Customers**, **Campaigns**, **Transactions**, and **Patients**.
- **Notification Bell Popover (`5`):** Per-workspace activity feed with `Mark all read` and `Escape` dismissal.
- **Animated Toast System:** Slide-up feedback with live **`Undo`** support for destructive and inline state changes.
- **Reduced Motion Support:** Full `@media (prefers-reduced-motion: reduce)` compliance.

## Design Token Architecture

All surfaces, typography, borders, radii, spacing, and motion timings are defined in [`src/styles/tokens.css`](src/styles/tokens.css) using semantic CSS custom properties:

- `--primitive-*` — Neutrals, 10-hue color palette, spacing scale (`0px–512px`), radii, icon sizes, control heights (`28px / 32px / 36px`)
- `--semantic-*` — Surfaces, text hierarchy, borders, brand accent, status tones
- `--typography-*` — Inter font scale, line heights, weights
- `--component-*` — Button, input, select, dialog, tooltip, and pill specs
- `--ease-standard`, `--duration-fast`, `--duration-base`, `--duration-slow` — Motion tokens

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (auto-redirects to `/home`).

### Production Build & Typecheck

```bash
npm run typecheck
npm run build
```

Static export output is emitted to `./out`, ready for Cloudflare Workers/Pages, Vercel, or Netlify.
