"use client";

import React, { useMemo, useState } from "react";
import {
  Bell,
  Filter,
  Plus,
  Wallet,
  TrendingUp,
  MoreHorizontal,
  AlertCircle,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Edit2,
} from "lucide-react";
import {
  NftrButton,
  NftrCheckbox,
  NftrComparisonBar,
  NftrIconButton,
  NftrModal,
  NftrPillBadge,
  NftrToastStack,
  iconPx,
  iconStroke,
  type NftrPlatform,
  type NftrToastItem,
} from "@/components/nftr/NftrPrimitives";

interface TreasuryRow {
  id: string;
  initials: string;
  name: string;
  account: string;
  status: "Active" | "Pending" | "Settled";
  category: "SaaS" | "Payroll" | "Cloud" | "Vendor";
  date: string;
  amount: number;
}

const INITIAL_ROWS: TreasuryRow[] = [
  {
    id: "tx-1",
    initials: "AM",
    name: "Acme Corp Payroll",
    account: "Main Operating",
    status: "Active",
    category: "SaaS",
    date: "Dec 28, 2026",
    amount: 14820,
  },
  {
    id: "tx-2",
    initials: "AM",
    name: "Whole Foods Market",
    account: "Treasury Reserve",
    status: "Active",
    category: "SaaS",
    date: "Dec 27, 2026",
    amount: 1240,
  },
  {
    id: "tx-3",
    initials: "AM",
    name: "Cloud Infrastructure",
    account: "Main Operating",
    status: "Active",
    category: "Cloud",
    date: "Dec 26, 2026",
    amount: 4680,
  },
  {
    id: "tx-4",
    initials: "AM",
    name: "Studio K Invoice",
    account: "Vendor Clearing",
    status: "Active",
    category: "Vendor",
    date: "Dec 24, 2026",
    amount: 2950,
  },
  {
    id: "tx-5",
    initials: "LS",
    name: "Cloudflare Enterprise",
    account: "Main Operating",
    status: "Settled",
    category: "Cloud",
    date: "Dec 22, 2026",
    amount: 3420,
  },
  {
    id: "tx-6",
    initials: "JA",
    name: "Q4 Compliance Retainer",
    account: "Treasury Reserve",
    status: "Pending",
    category: "Vendor",
    date: "Dec 20, 2026",
    amount: 6150,
  },
];

const SANKEY_FLOWS = [
  {
    id: "payroll",
    label: "Operating Payroll & Benefits",
    amount: "$8,420",
    share: "45.7%",
    color: "var(--nftr-primitives-color-teal-bright)",
    ribbon: "var(--nftr-primitives-color-teal-light-1)",
    y1: 6,
    h1: 74,
    y2: 6,
    h2: 62,
  },
  {
    id: "cloud",
    label: "Cloud & Infrastructure",
    amount: "$6,240",
    share: "33.9%",
    color: "var(--nftr-primitives-color-blue-bright)",
    ribbon: "var(--nftr-primitives-color-blue-light-1)",
    y1: 92,
    h1: 58,
    y2: 86,
    h2: 56,
  },
  {
    id: "growth",
    label: "Treasury Yield & Growth",
    amount: "$3,760",
    share: "20.4%",
    color: "var(--nftr-primitives-color-purple-base)",
    ribbon: "var(--nftr-primitives-color-purple-light-1)",
    y1: 162,
    h1: 36,
    y2: 158,
    h2: 36,
  },
];

const GAUGE_SEGMENTS = [
  {
    id: "search",
    label: "Paid search",
    pct: 46,
    amount: "$4,204",
    color: "var(--nftr-primitives-color-purple-base)",
    pillTone: "purple" as const,
    startDeg: -175,
    endDeg: -95,
  },
  {
    id: "social",
    label: "Social",
    pct: 26,
    amount: "$2,376",
    color: "var(--nftr-primitives-color-blue-bright)",
    pillTone: "info" as const,
    startDeg: -91,
    endDeg: -45,
  },
  {
    id: "display",
    label: "Display",
    pct: 18,
    amount: "$1,645",
    color: "var(--nftr-primitives-color-green-bright)",
    pillTone: "positive" as const,
    startDeg: -41,
    endDeg: -10,
  },
  {
    id: "other",
    label: "Other",
    pct: 10,
    amount: "$915",
    color: "var(--nftr-primitives-color-yellow-bright)",
    pillTone: "warning" as const,
    startDeg: -6,
    endDeg: 8,
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
) {
  const s = polarToCartesian(cx, cy, r, startDeg);
  const e = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg <= 180 ? "0" : "1";
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`;
}

export function NftrTreasuryPage() {
  const [platform, setPlatform] = useState<NftrPlatform>("macos");
  const [rows, setRows] = useState<TreasuryRow[]>(INITIAL_ROWS);
  const [selectedIds, setSelectedIds] = useState<string[]>(["tx-1"]);
  const [search, setSearch] = useState("");
  const [accountFilter, setAccountFilter] = useState("All accounts");
  const [rangeFilter, setRangeFilter] = useState("Last 30 days");
  const [sankeyPeriod, setSankeyPeriod] = useState("This month");
  const [hoveredSankey, setHoveredSankey] = useState<string | null>(null);
  const [hoveredGauge, setHoveredGauge] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [showBanner, setShowBanner] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const [newTxName, setNewTxName] = useState("");
  const [newTxAmount, setNewTxAmount] = useState("2450");
  const [newTxCategory, setNewTxCategory] =
    useState<TreasuryRow["category"]>("SaaS");

  const [toasts, setToasts] = useState<NftrToastItem[]>([
    {
      id: "initial-sync",
      tone: "positive",
      title: "Ledger synced",
      message: "All 140 treasury records are up to date.",
      actionLabel: "Undo",
      onAction: () => {},
    },
  ]);

  const pushNftrToast = (item: Omit<NftrToastItem, "id">) => {
    const id = `nftr-t-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setToasts((prev) => [...prev.slice(-2), { ...item, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 5200);
  };

  const dismissToast = (id: string) =>
    setToasts((prev) => prev.filter((t) => t.id !== id));

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      const okSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.account.toLowerCase().includes(q);
      const okAcc =
        accountFilter === "All accounts" || r.account === accountFilter;
      return okSearch && okAcc;
    });
  }, [rows, search, accountFilter]);

  const pageSize = 4;
  const visibleRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);
  const allSelected =
    visibleRows.length > 0 &&
    visibleRows.every((r) => selectedIds.includes(r.id));
  const someSelected =
    !allSelected && visibleRows.some((r) => selectedIds.includes(r.id));

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleRows.map((r) => r.id));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleApproveBatch = () => {
    setShowBanner(false);
    setReviewModalOpen(false);
    pushNftrToast({
      tone: "positive",
      title: "Batch #409 approved",
      message: "2 high-value wire settlements queued for immediate clearing.",
      actionLabel: "Undo",
      onAction: () => setShowBanner(true),
    });
  };

  const handleAddTx = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(newTxAmount) || 1200;
    const tx: TreasuryRow = {
      id: `tx-${Date.now()}`,
      initials: "AM",
      name: newTxName.trim() || "New Wire Settlement",
      account: "Main Operating",
      status: "Active",
      category: newTxCategory,
      date: "Dec 30, 2026",
      amount: amountNum,
    };
    setRows((prev) => [tx, ...prev]);
    setNewTxName("");
    setAddModalOpen(false);
    pushNftrToast({
      tone: "positive",
      title: "Transaction recorded",
      message: `${tx.name} ($${tx.amount.toLocaleString()}) added to ledger.`,
      actionLabel: "Undo",
      onAction: () => setRows((prev) => prev.filter((r) => r.id !== tx.id)),
    });
  };

  const sw = iconStroke(platform);
  const icSz = iconPx(platform);
  const activeSankey = SANKEY_FLOWS.find((f) => f.id === hoveredSankey);
  const activeGauge = GAUGE_SEGMENTS.find((g) => g.id === hoveredGauge);

  return (
    <div
      data-ds="nftr"
      data-platform={platform}
      className="flex flex-col gap-5 pb-12"
    >
      {/* Comparison Control Bar */}
      <NftrComparisonBar
        platform={platform}
        onPlatformChange={setPlatform}
        compareHref="/finance"
        compareLabel="Compare vs Airtable Finance"
      />

      {/* Page Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 animate-enter stagger-1">
        <div className="flex flex-col gap-1">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5"
            style={{
              fontSize: "var(--nftr-fs-footnote)",
              lineHeight: "var(--nftr-lh-footnote)",
              color: "var(--nftr-semantic-text-secondary)",
            }}
          >
            <span>NFTR</span>
            <ChevronRight size={12} strokeWidth={sw} />
            <span>Treasury</span>
            <ChevronRight size={12} strokeWidth={sw} />
            <span
              className="font-semibold"
              style={{ color: "var(--nftr-semantic-text-strong)" }}
            >
              Cash Flow
            </span>
          </nav>
          <h1
            className="m-0 font-semibold"
            style={{
              color: "var(--nftr-semantic-text-strong)",
              fontSize: "var(--nftr-fs-title1)",
              lineHeight: "var(--nftr-lh-title1)",
            }}
          >
            Treasury &amp; Cash Flow
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <NftrIconButton
            variant="outline"
            size="md"
            showBadge
            ariaLabel="Notifications"
            onClick={() =>
              pushNftrToast({
                tone: "neutral",
                title: "Treasury alerts",
                message: "Batch #409 is awaiting dual treasury approval.",
              })
            }
          >
            <Bell size={icSz} strokeWidth={sw} />
          </NftrIconButton>
          <NftrIconButton
            variant="outline"
            size="md"
            ariaLabel="Filter ledger"
            onClick={() =>
              setAccountFilter((cur) =>
                cur === "All accounts" ? "Main Operating" : "All accounts"
              )
            }
          >
            <Filter size={icSz} strokeWidth={sw} />
          </NftrIconButton>
          <NftrButton
            variant="primary"
            size="md"
            platform={platform}
            leftIcon={<Plus size={icSz} strokeWidth={sw} />}
            onClick={() => setAddModalOpen(true)}
          >
            Add transaction
          </NftrButton>
        </div>
      </header>

      {/* Warning Alert Banner */}
      {showBanner && (
        <div
          className="nftr-card flex flex-wrap items-center justify-between gap-3 px-4 py-3 animate-enter stagger-2"
          style={{
            backgroundColor: "var(--nftr-semantic-surface-subtle)",
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: "var(--nftr-semantic-status-warning-subtle)",
                color: "var(--nftr-primitives-color-token-ink-yellow)",
              }}
            >
              <AlertCircle size={15} strokeWidth={sw} />
            </span>
            <div className="flex flex-col min-w-0">
              <span
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-headline)",
                  lineHeight: "var(--nftr-lh-headline)",
                }}
              >
                Dual-approval required for Batch #409
              </span>
              <span
                style={{
                  color: "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-footnote)",
                  lineHeight: "var(--nftr-lh-footnote)",
                }}
              >
                2 high-value wire settlements are awaiting treasury sign-off.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <NftrButton
              variant="secondary"
              size="sm"
              platform={platform}
              onClick={() => setReviewModalOpen(true)}
            >
              Review batch
            </NftrButton>
            <NftrButton
              variant="primary"
              size="sm"
              platform={platform}
              onClick={handleApproveBatch}
            >
              Approve now
            </NftrButton>
          </div>
        </div>
      )}

      {/* 4 KPI Cards Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 animate-enter stagger-3">
        {[
          {
            label: "Total balance",
            value: "$84,230",
            trend: "+8.4%",
            layout: "with-icon" as const,
            Icon: Wallet,
          },
          {
            label: "Monthly inflow",
            value: "$18,420",
            trend: "+8.4%",
            layout: "with-icon" as const,
            Icon: TrendingUp,
          },
          {
            label: "Operating expense",
            value: "$9,140",
            trend: "+8.4%",
            layout: "compact" as const,
            Icon: MoreHorizontal,
          },
          {
            label: "Net yield invested",
            value: "$32,400",
            trend: "+8.4%",
            layout: "compact" as const,
            Icon: MoreHorizontal,
          },
        ].map((kpi) => {
          const Icon = kpi.Icon;
          return (
            <div key={kpi.label} className="nftr-card flex flex-col justify-between gap-3 p-4">
              {kpi.layout === "with-icon" ? (
                <>
                  <div className="flex flex-col gap-2">
                    <Icon
                      size={16}
                      strokeWidth={sw}
                      style={{ color: "var(--nftr-semantic-text-control)" }}
                    />
                    <span
                      style={{
                        color: "var(--nftr-semantic-text-secondary)",
                        fontSize: "var(--nftr-fs-footnote)",
                      }}
                    >
                      {kpi.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-semibold tabular-nums"
                      style={{
                        color: "var(--nftr-semantic-text-strong)",
                        fontSize: "var(--nftr-fs-metric-md)",
                        lineHeight: "var(--nftr-lh-metric-md)",
                      }}
                    >
                      {kpi.value}
                    </span>
                    <NftrPillBadge tone="positive">{kpi.trend}</NftrPillBadge>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        color: "var(--nftr-semantic-text-secondary)",
                        fontSize: "var(--nftr-fs-footnote)",
                      }}
                    >
                      {kpi.label}
                    </span>
                    <MoreHorizontal
                      size={16}
                      strokeWidth={sw}
                      style={{ color: "var(--nftr-semantic-text-secondary)" }}
                    />
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    <span
                      className="font-semibold tabular-nums"
                      style={{
                        color: "var(--nftr-semantic-text-strong)",
                        fontSize: "var(--nftr-fs-metric-md)",
                        lineHeight: "var(--nftr-lh-metric-md)",
                      }}
                    >
                      {kpi.value}
                    </span>
                    <NftrPillBadge tone="positive">{kpi.trend}</NftrPillBadge>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </section>

      {/* Interactive Charts Row: Sankey + Semi-Gauge */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12 animate-enter stagger-4">
        {/* Cash Flow Allocation Sankey */}
        <div className="nftr-card relative flex flex-col justify-between gap-4 p-4 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-title3)",
                  lineHeight: "var(--nftr-lh-title3)",
                }}
              >
                Cash flow allocation
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="font-semibold tabular-nums"
                  style={{
                    color: "var(--nftr-semantic-text-strong)",
                    fontSize: "var(--nftr-fs-metric-md)",
                    lineHeight: "var(--nftr-lh-metric-md)",
                  }}
                >
                  {sankeyPeriod === "This month"
                    ? "$18,420"
                    : sankeyPeriod === "Last quarter"
                    ? "$54,190"
                    : "$198,640"}
                </span>
                <NftrPillBadge tone="positive">+9.4%</NftrPillBadge>
              </div>
            </div>

            <div className="relative">
              <select
                aria-label="Sankey period"
                value={sankeyPeriod}
                onChange={(e) => setSankeyPeriod(e.target.value)}
                className="nftr-btn nftr-focusable pr-7 pl-2.5 cursor-pointer"
                style={{
                  height: "var(--nftr-ctrl-md)",
                  borderRadius: "var(--nftr-r-ctrl)",
                  backgroundColor: "var(--nftr-semantic-surface-canvas)",
                  border: "1px solid var(--nftr-semantic-border-default)",
                  color: "var(--nftr-semantic-text-control)",
                  fontSize: "var(--nftr-fs-footnote)",
                }}
              >
                <option value="This month">This month</option>
                <option value="Last quarter">Last quarter</option>
                <option value="YTD">YTD</option>
              </select>
              <ChevronDown
                size={13}
                strokeWidth={sw}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                style={{ color: "var(--nftr-semantic-text-secondary)" }}
              />
            </div>
          </div>

          {/* Interactive SVG Sankey */}
          <div className="relative w-full">
            <svg
              viewBox="0 0 688 212"
              className="w-full h-[212px]"
              preserveAspectRatio="none"
              role="img"
              aria-label="Cash flow allocation Sankey diagram"
            >
              {SANKEY_FLOWS.map((f) => {
                const isHover = hoveredSankey === f.id;
                const dim = hoveredSankey !== null && !isHover;
                const d = `M 14 ${f.y1} C 240 ${f.y1}, 448 ${f.y2}, 674 ${f.y2} L 674 ${
                  f.y2 + f.h2
                } C 448 ${f.y2 + f.h2}, 240 ${f.y1 + f.h1}, 14 ${
                  f.y1 + f.h1
                } Z`;
                return (
                  <g
                    key={f.id}
                    onMouseEnter={() => setHoveredSankey(f.id)}
                    onMouseLeave={() => setHoveredSankey(null)}
                    className="cursor-pointer transition-opacity duration-150"
                    style={{ opacity: dim ? 0.3 : 1 }}
                  >
                    <path
                      d={d}
                      fill={f.ribbon}
                      fillOpacity={isHover ? 0.72 : 0.45}
                    />
                    <rect
                      x={2}
                      y={f.y1}
                      width={12}
                      height={f.h1}
                      rx={3}
                      fill={f.color}
                    />
                    <rect
                      x={674}
                      y={f.y2}
                      width={12}
                      height={f.h2}
                      rx={3}
                      fill={f.color}
                    />
                  </g>
                );
              })}
            </svg>

            {activeSankey && (
              <div
                className="pointer-events-none absolute top-2 right-2 flex flex-col gap-0.5 px-3 py-2 animate-scale-in"
                style={{
                  backgroundColor: "var(--nftr-semantic-surface-canvas)",
                  border: "1px solid var(--nftr-semantic-border-default)",
                  borderRadius: "var(--nftr-r-ctrl)",
                  boxShadow: "var(--nftr-shadow-lg)",
                }}
              >
                <span
                  className="font-semibold"
                  style={{
                    color: "var(--nftr-semantic-text-strong)",
                    fontSize: "var(--nftr-fs-footnote)",
                  }}
                >
                  {activeSankey.label}
                </span>
                <span
                  className="nftr-code"
                  style={{ color: "var(--nftr-semantic-text-secondary)" }}
                >
                  {activeSankey.amount} · {activeSankey.share}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Spend by Channel Semi-Gauge */}
        <div className="nftr-card flex flex-col justify-between gap-4 p-4 lg:col-span-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-title3)",
                  lineHeight: "var(--nftr-lh-title3)",
                }}
              >
                Spend by channel
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="font-semibold tabular-nums"
                  style={{
                    color: "var(--nftr-semantic-text-strong)",
                    fontSize: "var(--nftr-fs-metric-md)",
                    lineHeight: "var(--nftr-lh-metric-md)",
                  }}
                >
                  {activeGauge ? activeGauge.amount : "$9,140"}
                </span>
                <NftrPillBadge tone="positive">+6.4%</NftrPillBadge>
              </div>
            </div>

            <span
              className="inline-flex items-center gap-1 px-2.5"
              style={{
                height: "var(--nftr-ctrl-md)",
                borderRadius: "var(--nftr-r-ctrl)",
                border: "1px solid var(--nftr-semantic-border-default)",
                color: "var(--nftr-semantic-text-control)",
                fontSize: "var(--nftr-fs-footnote)",
              }}
            >
              <span>Last 30 days</span>
              <ChevronDown size={12} strokeWidth={sw} />
            </span>
          </div>

          <div className="relative flex items-center justify-center py-2">
            <svg viewBox="0 0 240 132" className="w-[220px] h-[126px]">
              {GAUGE_SEGMENTS.map((seg) => {
                const isHover = hoveredGauge === seg.id;
                const dim = hoveredGauge !== null && !isHover;
                return (
                  <path
                    key={seg.id}
                    d={describeArc(120, 114, 82, seg.startDeg, seg.endDeg)}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={isHover ? 16 : 13}
                    strokeLinecap="round"
                    className="cursor-pointer transition-all duration-150"
                    style={{ opacity: dim ? 0.35 : 1 }}
                    onMouseEnter={() => setHoveredGauge(seg.id)}
                    onMouseLeave={() => setHoveredGauge(null)}
                  />
                );
              })}
              <text
                x="120"
                y="102"
                textAnchor="middle"
                style={{
                  fill: "var(--nftr-semantic-text-strong)",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                {activeGauge ? `${activeGauge.pct}%` : "100%"}
              </text>
              <text
                x="120"
                y="120"
                textAnchor="middle"
                style={{
                  fill: "var(--nftr-semantic-text-secondary)",
                  fontSize: "11px",
                }}
              >
                {activeGauge ? activeGauge.label : "4 channels"}
              </text>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {GAUGE_SEGMENTS.map((seg) => (
              <button
                key={seg.id}
                type="button"
                onMouseEnter={() => setHoveredGauge(seg.id)}
                onMouseLeave={() => setHoveredGauge(null)}
                className="cursor-pointer bg-transparent border-0 p-0"
              >
                <NftrPillBadge tone={seg.pillTone} dot>
                  {seg.label} {seg.pct}%
                </NftrPillBadge>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Transactions Table Card */}
      <section className="nftr-card overflow-hidden animate-enter stagger-5">
        {/* Table Toolbar — 4 Controls Laser-Aligned at 32px (macOS) / 44px (iOS) */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 p-4"
          style={{ borderBottom: "1px solid var(--nftr-semantic-border-subtle)" }}
        >
          <div className="flex flex-col">
            <h2
              className="m-0 font-semibold"
              style={{
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-title3)",
                lineHeight: "var(--nftr-lh-title3)",
              }}
            >
              Recent Transactions
            </h2>
            <span
              style={{
                color: "var(--nftr-semantic-text-secondary)",
                fontSize: "var(--nftr-fs-footnote)",
              }}
            >
              {134 + rows.length} settled entries
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Control 1: Account Filter */}
            <div className="relative">
              <select
                aria-label="Filter account"
                value={accountFilter}
                onChange={(e) => {
                  setAccountFilter(e.target.value);
                  setPage(1);
                }}
                className="nftr-btn nftr-focusable pr-7 pl-2.5 cursor-pointer"
                style={{
                  height: "var(--nftr-ctrl-md)",
                  borderRadius: "var(--nftr-r-ctrl)",
                  backgroundColor: "var(--nftr-semantic-surface-canvas)",
                  border: "1px solid var(--nftr-semantic-border-default)",
                  color: "var(--nftr-semantic-text-control)",
                  fontSize: "var(--nftr-fs-body)",
                }}
              >
                <option value="All accounts">All accounts</option>
                <option value="Main Operating">Main Operating</option>
                <option value="Treasury Reserve">Treasury Reserve</option>
                <option value="Vendor Clearing">Vendor Clearing</option>
              </select>
              <ChevronDown
                size={12}
                strokeWidth={sw}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                style={{ color: "var(--nftr-semantic-text-secondary)" }}
              />
            </div>

            {/* Control 2: Date Range Filter */}
            <div className="relative">
              <select
                aria-label="Filter range"
                value={rangeFilter}
                onChange={(e) => setRangeFilter(e.target.value)}
                className="nftr-btn nftr-focusable pr-7 pl-2.5 cursor-pointer"
                style={{
                  height: "var(--nftr-ctrl-md)",
                  borderRadius: "var(--nftr-r-ctrl)",
                  backgroundColor: "var(--nftr-semantic-surface-canvas)",
                  border: "1px solid var(--nftr-semantic-border-default)",
                  color: "var(--nftr-semantic-text-control)",
                  fontSize: "var(--nftr-fs-body)",
                }}
              >
                <option value="Last 30 days">Last 30 days</option>
                <option value="This quarter">This quarter</option>
                <option value="This year">This year</option>
              </select>
              <ChevronDown
                size={12}
                strokeWidth={sw}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                style={{ color: "var(--nftr-semantic-text-secondary)" }}
              />
            </div>

            {/* Control 3: Search Input */}
            <div
              className="nftr-focusable flex items-center gap-2 px-2.5"
              style={{
                height: "var(--nftr-input-md)",
                borderRadius: "var(--nftr-r-ctrl)",
                backgroundColor: "var(--nftr-semantic-surface-canvas)",
                border: "1px solid var(--nftr-semantic-border-default)",
                width: "210px",
              }}
            >
              <Search
                size={icSz}
                strokeWidth={sw}
                style={{ color: "var(--nftr-semantic-text-muted)" }}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search transactions..."
                className="w-full bg-transparent outline-none placeholder:text-[var(--nftr-semantic-text-muted)]"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-body)",
                }}
              />
            </div>

            {/* Control 4: Export CTA */}
            <NftrButton
              variant="primary"
              size="md"
              platform={platform}
              leftIcon={<Plus size={icSz} strokeWidth={sw} />}
              onClick={() =>
                pushNftrToast({
                  tone: "positive",
                  title: "CSV exported",
                  message: `Exported ${filteredRows.length} transactions (${rangeFilter}).`,
                })
              }
            >
              Export
            </NftrButton>
          </div>
        </div>

        {/* Table Body */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr
                style={{
                  backgroundColor: "var(--nftr-semantic-surface-subtle)",
                  borderBottom: "1px solid var(--nftr-semantic-border-default)",
                  color: "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-footnote)",
                }}
              >
                <th className="py-2.5 pl-4 pr-2 w-10">
                  <NftrCheckbox
                    checked={allSelected}
                    indeterminate={someSelected}
                    onChange={toggleAll}
                  />
                </th>
                <th className="py-2.5 px-2 font-medium">Name ▾</th>
                <th className="py-2.5 px-2 font-medium">Account / Status</th>
                <th className="py-2.5 px-2 font-medium">Category</th>
                <th className="py-2.5 px-2 font-medium">Date ▾</th>
                <th className="py-2.5 px-2 font-medium text-right">Amount ▾</th>
                <th className="py-2.5 pl-2 pr-4 font-medium text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const isSelected = selectedIds.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    className="transition-colors"
                    style={{
                      backgroundColor: isSelected
                        ? "var(--nftr-semantic-surface-subtle)"
                        : "var(--nftr-semantic-surface-canvas)",
                      borderBottom:
                        "1px solid var(--nftr-semantic-border-subtle)",
                    }}
                  >
                    <td className="py-3 pl-4 pr-2">
                      <NftrCheckbox
                        checked={isSelected}
                        onChange={() => toggleRow(row.id)}
                      />
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-semibold"
                          style={{
                            backgroundColor:
                              "var(--nftr-semantic-surface-control)",
                            color: "var(--nftr-semantic-text-strong)",
                            fontSize: "10px",
                            border: "1px solid var(--nftr-semantic-border-avatar)",
                          }}
                        >
                          {row.initials}
                        </span>
                        <span
                          className="font-semibold"
                          style={{
                            color: "var(--nftr-semantic-text-strong)",
                            fontSize: "var(--nftr-fs-headline)",
                          }}
                        >
                          {row.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <NftrPillBadge
                        tone={
                          row.status === "Active"
                            ? "positive"
                            : row.status === "Pending"
                            ? "warning"
                            : "info"
                        }
                        dot
                      >
                        {row.status}
                      </NftrPillBadge>
                    </td>
                    <td className="py-3 px-2">
                      <NftrPillBadge tone="purple" shape="rounded">
                        {row.category}
                      </NftrPillBadge>
                    </td>
                    <td
                      className="py-3 px-2"
                      style={{
                        color: "var(--nftr-semantic-text-secondary)",
                        fontSize: "var(--nftr-fs-footnote)",
                      }}
                    >
                      {row.date}
                    </td>
                    <td
                      className="py-3 px-2 text-right nftr-code font-medium"
                      style={{ color: "var(--nftr-semantic-text-strong)" }}
                    >
                      ${row.amount.toLocaleString()}
                    </td>
                    <td className="py-3 pl-2 pr-4">
                      <div className="flex items-center justify-end gap-1">
                        <NftrIconButton
                          variant="ghost"
                          size="sm"
                          ariaLabel={`Edit ${row.name}`}
                          onClick={() =>
                            pushNftrToast({
                              tone: "neutral",
                              title: `Editing ${row.name}`,
                              message: `${row.account} · $${row.amount.toLocaleString()}`,
                            })
                          }
                        >
                          <Edit2 size={14} strokeWidth={sw} />
                        </NftrIconButton>
                        <NftrIconButton
                          variant="ghost"
                          size="sm"
                          ariaLabel={`More options for ${row.name}`}
                          onClick={() =>
                            pushNftrToast({
                              tone: "neutral",
                              title: "Transaction actions",
                              message: `Receipt & audit trail ready for ${row.name}.`,
                            })
                          }
                        >
                          <MoreHorizontal size={14} strokeWidth={sw} />
                        </NftrIconButton>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <NftrButton
            variant="secondary"
            size="sm"
            platform={platform}
            disabled={page === 1}
            leftIcon={<ChevronLeft size={14} strokeWidth={sw} />}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </NftrButton>

          <div className="flex items-center gap-1">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className="nftr-btn nftr-focusable h-7 w-7 font-medium cursor-pointer"
                style={{
                  borderRadius: "4px",
                  backgroundColor:
                    page === n
                      ? "var(--nftr-semantic-surface-control)"
                      : "transparent",
                  color:
                    page === n
                      ? "var(--nftr-semantic-text-strong)"
                      : "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-footnote)",
                }}
              >
                {n}
              </button>
            ))}
            <span
              className="px-1.5"
              style={{
                color: "var(--nftr-semantic-text-muted)",
                fontSize: "var(--nftr-fs-footnote)",
              }}
            >
              … 14
            </span>
          </div>

          <NftrButton
            variant="secondary"
            size="sm"
            platform={platform}
            rightIcon={<ChevronRight size={14} strokeWidth={sw} />}
            onClick={() => setPage((p) => (p < 3 ? p + 1 : 1))}
          >
            Next
          </NftrButton>
        </div>
      </section>

      {/* Add Transaction Modal */}
      <NftrModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Record Treasury Transaction"
        subtitle="Creates a live entry in the NFTR ledger using JetBrains Mono tabular amounts."
        platform={platform}
        footer={
          <>
            <NftrButton
              variant="secondary"
              size="md"
              platform={platform}
              onClick={() => setAddModalOpen(false)}
            >
              Cancel
            </NftrButton>
            <NftrButton
              variant="primary"
              size="md"
              platform={platform}
              onClick={() => {
                const fakeEvent = {
                  preventDefault: () => {},
                } as React.FormEvent;
                handleAddTx(fakeEvent);
              }}
            >
              Save transaction
            </NftrButton>
          </>
        }
      >
        <form onSubmit={handleAddTx} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label
              className="font-semibold"
              style={{
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-headline)",
              }}
            >
              Counterparty / Description
            </label>
            <input
              type="text"
              value={newTxName}
              onChange={(e) => setNewTxName(e.target.value)}
              placeholder="e.g. Stripe Settlement Batch"
              className="nftr-focusable px-2.5"
              style={{
                height: "var(--nftr-input-md)",
                borderRadius: "var(--nftr-r-ctrl)",
                border: "1px solid var(--nftr-semantic-border-default)",
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-body)",
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-headline)",
                }}
              >
                Amount (USD)
              </label>
              <input
                type="number"
                value={newTxAmount}
                onChange={(e) => setNewTxAmount(e.target.value)}
                className="nftr-focusable nftr-code px-2.5"
                style={{
                  height: "var(--nftr-input-md)",
                  borderRadius: "var(--nftr-r-ctrl)",
                  border: "1px solid var(--nftr-semantic-border-default)",
                  color: "var(--nftr-semantic-text-strong)",
                }}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-headline)",
                }}
              >
                Category
              </label>
              <select
                value={newTxCategory}
                onChange={(e) =>
                  setNewTxCategory(e.target.value as TreasuryRow["category"])
                }
                className="nftr-focusable px-2.5"
                style={{
                  height: "var(--nftr-input-md)",
                  borderRadius: "var(--nftr-r-ctrl)",
                  border: "1px solid var(--nftr-semantic-border-default)",
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-body)",
                }}
              >
                <option value="SaaS">SaaS</option>
                <option value="Payroll">Payroll</option>
                <option value="Cloud">Cloud</option>
                <option value="Vendor">Vendor</option>
              </select>
            </div>
          </div>
        </form>
      </NftrModal>

      {/* Review Batch #409 Modal */}
      <NftrModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Review Batch #409"
        subtitle="2 high-value wire settlements require dual treasury approval."
        platform={platform}
        footer={
          <>
            <NftrButton
              variant="secondary"
              size="md"
              platform={platform}
              onClick={() => setReviewModalOpen(false)}
            >
              Close
            </NftrButton>
            <NftrButton
              variant="primary"
              size="md"
              platform={platform}
              onClick={handleApproveBatch}
            >
              Approve Batch #409
            </NftrButton>
          </>
        }
      >
        <div
          className="flex flex-col gap-2 p-3"
          style={{
            backgroundColor: "var(--nftr-semantic-surface-subtle)",
            border: "1px solid var(--nftr-semantic-border-default)",
            borderRadius: "var(--nftr-r-ctrl)",
          }}
        >
          <div className="flex items-center justify-between">
            <span style={{ color: "var(--nftr-semantic-text-strong)" }}>
              Acme Corp Payroll Wire
            </span>
            <span className="nftr-code font-semibold">$14,820.00</span>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ color: "var(--nftr-semantic-text-strong)" }}>
              Cloud Infrastructure Settlement
            </span>
            <span className="nftr-code font-semibold">$4,680.00</span>
          </div>
        </div>
      </NftrModal>

      <NftrToastStack
        toasts={toasts}
        onDismiss={dismissToast}
        platform={platform}
      />
    </div>
  );
}
