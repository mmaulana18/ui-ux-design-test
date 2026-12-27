# CoreOps Unified Dashboard (`/marketing` + `/medical-report`)

A **100% design-token-driven**, multi-page Next.js (App Router) + TypeScript + Tailwind CSS web application combining **Marketing Analytics** and **Clinical Medical Reporting** inside a shared interactive App Shell.

## Routes

| Route | Workspace | Highlights |
| --- | --- | --- |
| `/` | Redirect | Redirects cleanly to `/marketing` |
| `/marketing` | **Marketing Analytics** | 4 animated KPI cards, 5 interactive hover charts, 10-row Campaigns Table with inline delivery switcher, bulk actions, modal CRUD, and undo toasts |
| `/medical-report` | **Clinical Medical Report** | Patient profile quick-edit, interactive weekly Steps chart, 3-segment Sleep Score arc gauge, 15–31 Most Active Days calendar with concentric mini rings, animated Daily Activity rings, clinical Alerts with acknowledge/undo, and 12-row Patients Table with inline admission/status switchers & clinical detail drawer |

## Shared Architecture

### 1. Design Token System (`src/styles/tokens.css`)
- **Primitives, Semantic, Typography & Components CSS Variables:** `--primitive-*`, `--semantic-*`, `--typography-*`, and `--component-*` mapped directly from W3C DTCG JSON token collections.
- **Typography:** Google Font `Inter` loaded via `next/font/google`.
- **60fps Motion & Accessibility:** Standardized motion curves (`--ease-standard: cubic-bezier(0.2, 0, 0, 1)`, `--duration-fast/base/slow`) with full `@media (prefers-reduced-motion: reduce)` support.

### 2. Shared App Shell (`src/components/AppShell.tsx`)
- **Collapsible Sidebar (`240px ↔ 72px`) + Mobile Slide-Over Drawer:** Real Next.js `<Link>` routing between `/marketing` and `/medical-report` with `usePathname()` active pill state.
- **Global Command Palette (`⌘K` / `⌘L`):** Jump across pages, trigger quick actions (`Create new campaign`, `File a medical report`), or search both **Campaigns** and **Patients** from anywhere.
- **Global Toast System:** Animated bottom-right notifications with working `Undo` restoration.

## Getting Started

```bash
npm install
npm run dev
```

Open:
- [http://localhost:3000/marketing](http://localhost:3000/marketing)
- [http://localhost:3000/medical-report](http://localhost:3000/medical-report)

## Quality Checks & Static Export Build

```bash
npx tsc --noEmit
npm run build
```

Configured with `output: "export"` and `wrangler.jsonc` (`assets.directory: "./out"`) for instant static hosting on Cloudflare Workers or any static CDN.
