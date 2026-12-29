"use client";

import React, { useState } from "react";
import {
  Bell,
  Plus,
  ChevronRight,
  ChevronDown,
  HeartPulse,
  Settings,
  MoreHorizontal,
  Wallet,
  Check,
  AlertCircle,
  Loader2,
  ShieldAlert,
} from "lucide-react";
import {
  NftrButton,
  NftrCheckbox,
  NftrComparisonBar,
  NftrIconButton,
  NftrModal,
  NftrPillBadge,
  NftrRadioCard,
  NftrSwitch,
  NftrToastStack,
  iconPx,
  iconStroke,
  type NftrPlatform,
  type NftrToastItem,
} from "@/components/nftr/NftrPrimitives";

const WEEKLY_VISITS = [
  { day: "Mon", visits: 142, pct: 58 },
  { day: "Tue", visits: 196, pct: 81 },
  { day: "Wed", visits: 168, pct: 69 },
  { day: "Thu", visits: 214, pct: 91 },
  { day: "Fri", visits: 178, pct: 74 },
  { day: "Sat", visits: 224, pct: 96 },
  { day: "Sun", visits: 162, pct: 66 },
];

const VITALS_RINGS = Array.from({ length: 17 }, (_, i) => ({
  day: 15 + i,
  move: 65 + ((i * 11) % 33),
  exercise: 58 + ((i * 17) % 38),
  stand: 74 + ((i * 7) % 24),
}));

export function NftrClinicalPage() {
  const [platform, setPlatform] = useState<NftrPlatform>("macos");
  const [activeTab, setActiveTab] = useState<
    "Overview" | "Vitals" | "Lab Panels" | "Payouts"
  >("Overview");
  const [areaPeriod, setAreaPeriod] = useState<"Weekly" | "Monthly" | "Yearly">(
    "Weekly"
  );
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredRing, setHoveredRing] = useState<number | null>(null);
  const [hoveredArea, setHoveredArea] = useState<number | null>(null);

  // Modals (Payout Form, Destructive, Loading)
  const [payoutOpen, setPayoutOpen] = useState(false);
  const [destructiveOpen, setDestructiveOpen] = useState(false);
  const [loadingOpen, setLoadingOpen] = useState(false);

  // Form state inside Payout Modal
  const [recipient, setRecipient] = useState("");
  const [account, setAccount] = useState("Instant Settlement Account");
  const [method, setMethod] = useState<"rtgs" | "batch">("rtgs");
  const [notes, setNotes] = useState(
    "Approved by Clinical Ops & Treasury for immediate wire release."
  );
  const [dualSignOff, setDualSignOff] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(true);

  const [toasts, setToasts] = useState<NftrToastItem[]>([]);

  const pushToast = (item: Omit<NftrToastItem, "id">) => {
    const id = `nftr-c-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setToasts((prev) => [...prev.slice(-2), { ...item, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 5200);
  };

  const dismissToast = (id: string) =>
    setToasts((prev) => prev.filter((t) => t.id !== id));

  const sw = iconStroke(platform);
  const icSz = iconPx(platform);

  const areaPoints =
    areaPeriod === "Weekly"
      ? [
          { label: "Mon", organic: 62, paid: 38, social: 18 },
          { label: "Tue", organic: 68, paid: 42, social: 21 },
          { label: "Wed", organic: 74, paid: 44, social: 23 },
          { label: "Thu", organic: 81, paid: 49, social: 26 },
          { label: "Fri", organic: 89, paid: 54, social: 29 },
          { label: "Sat", organic: 95, paid: 58, social: 32 },
        ]
      : [
          { label: "M1", organic: 54, paid: 34, social: 16 },
          { label: "M2", organic: 64, paid: 41, social: 20 },
          { label: "M3", organic: 72, paid: 46, social: 24 },
          { label: "M4", organic: 83, paid: 51, social: 28 },
          { label: "M5", organic: 91, paid: 57, social: 31 },
          { label: "M6", organic: 98, paid: 62, social: 35 },
        ];

  const handleConfirmPayout = () => {
    setPayoutOpen(false);
    pushToast({
      tone: "positive",
      title: "Payout authorized",
      message: `${
        recipient.trim() || "Policy #CL-882"
      } queued via ${method === "rtgs" ? "Instant RTGS" : "Standard T+1"}.`,
      actionLabel: "Undo",
      onAction: () => setPayoutOpen(true),
    });
  };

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
        compareHref="/medical-report"
        compareLabel="Compare vs Airtable Medical"
      />

      {/* Page Header */}
      <header className="flex flex-col gap-3 animate-enter stagger-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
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
              <span>CoreOps</span>
              <ChevronRight size={12} strokeWidth={sw} />
              <span>Clinical</span>
              <ChevronRight size={12} strokeWidth={sw} />
              <span
                className="font-semibold"
                style={{ color: "var(--nftr-semantic-text-strong)" }}
              >
                Operations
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
              Patient &amp; Vitals Overview
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NftrButton
              variant="secondary"
              size="md"
              platform={platform}
              leftIcon={<ShieldAlert size={icSz} strokeWidth={sw} />}
              onClick={() => setDestructiveOpen(true)}
            >
              Test Destructive Modal
            </NftrButton>
            <NftrButton
              variant="secondary"
              size="md"
              platform={platform}
              onClick={() =>
                pushToast({
                  tone: "critical",
                  title: "Wire settlement failed",
                  message: "Beneficiary IBAN verification timed out.",
                  actionLabel: "Retry",
                  onAction: () => setPayoutOpen(true),
                })
              }
            >
              Test Critical Toast
            </NftrButton>
            <NftrIconButton
              variant="outline"
              size="md"
              showBadge
              ariaLabel="Clinical notifications"
              onClick={() =>
                pushToast({
                  tone: "warning",
                  title: "Lab sync notice",
                  message: "3 pathology panels awaiting physician verification.",
                })
              }
            >
              <Bell size={icSz} strokeWidth={sw} />
            </NftrIconButton>
            <NftrButton
              variant="primary"
              size="md"
              platform={platform}
              leftIcon={<Plus size={icSz} strokeWidth={sw} />}
              onClick={() => setPayoutOpen(true)}
            >
              Open Payout Modal
            </NftrButton>
          </div>
        </div>

        {/* Underline Tabs */}
        <div
          className="flex items-center gap-5"
          style={{ borderBottom: "1px solid var(--nftr-semantic-border-default)" }}
          role="tablist"
        >
          {(["Overview", "Vitals", "Lab Panels", "Payouts"] as const).map(
            (tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className="nftr-btn relative pb-2.5 cursor-pointer bg-transparent border-0"
                  style={{
                    color: active
                      ? "var(--nftr-semantic-brand-primary)"
                      : "var(--nftr-semantic-text-secondary)",
                    fontWeight: active ? 600 : 500,
                    fontSize: "var(--nftr-fs-headline)",
                  }}
                >
                  {tab}
                  {active && (
                    <span
                      className="absolute bottom-[-1px] left-0 right-0 h-[2px] rounded-full"
                      style={{
                        backgroundColor: "var(--nftr-semantic-brand-primary)",
                      }}
                    />
                  )}
                </button>
              );
            }
          )}
        </div>
      </header>

      {/* Row 1: 3 Responsive Clinical Chart Cards */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3 animate-enter stagger-2">
        {/* Card 1: Weekly Patient Visits (Teal Vertical Bars) */}
        <div className="nftr-card relative flex flex-col justify-between gap-4 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-title3)",
                }}
              >
                Weekly Patient Visits
              </span>
              <span
                className="font-semibold tabular-nums"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-metric-md)",
                  lineHeight: "var(--nftr-lh-metric-md)",
                }}
              >
                {hoveredBar !== null
                  ? WEEKLY_VISITS[hoveredBar].visits
                  : activeTab === "Vitals"
                  ? "1,412"
                  : "1,284"}
              </span>
            </div>
            <span
              className="inline-flex items-center gap-1 px-2"
              style={{
                height: "var(--nftr-ctrl-sm)",
                borderRadius: "var(--nftr-r-ctrl)",
                border: "1px solid var(--nftr-semantic-border-default)",
                color: "var(--nftr-semantic-text-control)",
                fontSize: "var(--nftr-fs-footnote)",
              }}
            >
              <span>Jul 4 – Jul 10</span>
              <ChevronDown size={12} strokeWidth={sw} />
            </span>
          </div>

          <div className="flex items-end justify-between gap-2 h-[176px] pt-2">
            {WEEKLY_VISITS.map((d, idx) => {
              const isHover = hoveredBar === idx;
              return (
                <div
                  key={d.day}
                  className="flex flex-1 flex-col items-center gap-2 h-full cursor-pointer"
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <div
                    className="relative flex w-full max-w-[28px] flex-1 items-end overflow-hidden"
                    style={{
                      backgroundColor: "var(--nftr-semantic-surface-control)",
                      borderRadius: "4px",
                    }}
                  >
                    <div
                      className="w-full transition-all duration-200"
                      style={{
                        height: `${d.pct}%`,
                        backgroundColor: isHover
                          ? "var(--nftr-primitives-color-teal-bright)"
                          : "var(--nftr-primitives-color-teal-light-1)",
                        borderTopLeftRadius: "4px",
                        borderTopRightRadius: "4px",
                      }}
                    />
                  </div>
                  <span
                    style={{
                      color: isHover
                        ? "var(--nftr-semantic-text-strong)"
                        : "var(--nftr-semantic-text-secondary)",
                      fontSize: "var(--nftr-fs-caption2)",
                      fontWeight: isHover ? 600 : 400,
                    }}
                  >
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 2: Recovery Index Score Gauge */}
        <div className="nftr-card flex flex-col justify-between gap-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-title3)",
                }}
              >
                Recovery Index
              </span>
              <span
                className="font-semibold tabular-nums"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-metric-md)",
                  lineHeight: "var(--nftr-lh-metric-md)",
                }}
              >
                92%
              </span>
            </div>
            <span
              className="inline-flex items-center gap-1 px-2"
              style={{
                height: "var(--nftr-ctrl-sm)",
                borderRadius: "var(--nftr-r-ctrl)",
                border: "1px solid var(--nftr-semantic-border-default)",
                color: "var(--nftr-semantic-text-control)",
                fontSize: "var(--nftr-fs-footnote)",
              }}
            >
              <span>Jul 10</span>
              <ChevronDown size={12} strokeWidth={sw} />
            </span>
          </div>

          <div className="flex items-center justify-center">
            <svg viewBox="0 0 180 100" className="w-[172px] h-[94px]">
              <path
                d="M 22 86 A 68 68 0 0 1 158 86"
                fill="none"
                stroke="var(--nftr-semantic-surface-control)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 22 86 A 68 68 0 0 1 148 52"
                fill="none"
                stroke="var(--nftr-primitives-color-teal-bright)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <text
                x="90"
                y="78"
                textAnchor="middle"
                style={{
                  fill: "var(--nftr-semantic-text-strong)",
                  fontSize: "20px",
                  fontWeight: 600,
                }}
              >
                92 / 100
              </text>
            </svg>
          </div>

          <div className="flex flex-col gap-1.5">
            {[
              { label: "Deep sleep", val: "2h 14m" },
              { label: "REM sleep", val: "1h 52m" },
              { label: "Light sleep", val: "3h 48m" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between"
                style={{ fontSize: "var(--nftr-fs-footnote)" }}
              >
                <span style={{ color: "var(--nftr-semantic-text-secondary)" }}>
                  {row.label}
                </span>
                <span
                  className="nftr-code font-semibold"
                  style={{ color: "var(--nftr-semantic-text-strong)" }}
                >
                  {row.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Daily Vitals Ring (Concentric Activity Calendar) */}
        <div className="nftr-card relative flex flex-col justify-between gap-3 p-4">
          <div className="flex flex-col gap-0.5">
            <span
              className="font-semibold"
              style={{
                color: "var(--nftr-semantic-text-secondary)",
                fontSize: "var(--nftr-fs-title3)",
              }}
            >
              Daily Vitals Ring
            </span>
            <span
              className="font-semibold tabular-nums"
              style={{
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-metric-md)",
                lineHeight: "var(--nftr-lh-metric-md)",
              }}
            >
              {hoveredRing !== null
                ? `${VITALS_RINGS[hoveredRing].move}%`
                : "96%"}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2 py-1">
            {VITALS_RINGS.map((ring, idx) => {
              const isHover = hoveredRing === idx;
              return (
                <div
                  key={ring.day}
                  onMouseEnter={() => setHoveredRing(idx)}
                  onMouseLeave={() => setHoveredRing(null)}
                  className="flex items-center justify-center cursor-pointer transition-transform duration-150"
                  style={{ transform: isHover ? "scale(1.12)" : "scale(1)" }}
                >
                  <svg viewBox="0 0 36 36" className="w-9 h-9">
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="var(--nftr-semantic-surface-control)"
                      strokeWidth="3"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="var(--nftr-primitives-color-red-base)"
                      strokeWidth="3"
                      strokeDasharray={`${(ring.move / 100) * 88} 88`}
                      strokeLinecap="round"
                      transform="rotate(-90 18 18)"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="9.5"
                      fill="none"
                      stroke="var(--nftr-primitives-color-green-bright)"
                      strokeWidth="3"
                      strokeDasharray={`${(ring.exercise / 100) * 60} 60`}
                      strokeLinecap="round"
                      transform="rotate(-90 18 18)"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="5"
                      fill="none"
                      stroke="var(--nftr-primitives-color-cyan-bright)"
                      strokeWidth="2.8"
                      strokeDasharray={`${(ring.stand / 100) * 31} 31`}
                      strokeLinecap="round"
                      transform="rotate(-90 18 18)"
                    />
                  </svg>
                </div>
              );
            })}
          </div>

          <span
            style={{
              color: "var(--nftr-semantic-text-secondary)",
              fontSize: "var(--nftr-fs-caption2)",
            }}
          >
            {hoveredRing !== null
              ? `Day ${VITALS_RINGS[hoveredRing].day}: Move ${VITALS_RINGS[hoveredRing].move}% · Exercise ${VITALS_RINGS[hoveredRing].exercise}% · Stand ${VITALS_RINGS[hoveredRing].stand}%`
              : "Days 15 – 31 · Daily Activity Rings"}
          </span>
        </div>
      </section>

      {/* Row 2: Multi-Area Chart + EHR Sync App Integration Card */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12 animate-enter stagger-3">
        <div className="nftr-card flex flex-col justify-between gap-4 p-4 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span
                className="font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-secondary)",
                  fontSize: "var(--nftr-fs-title3)",
                }}
              >
                Clinical Revenue vs Claims
              </span>
              <span
                className="font-semibold tabular-nums"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-metric-md)",
                  lineHeight: "var(--nftr-lh-metric-md)",
                }}
              >
                {areaPeriod === "Weekly"
                  ? "$48,920"
                  : areaPeriod === "Monthly"
                  ? "$186,400"
                  : "$2.14M"}
              </span>
            </div>

            <div
              className="inline-flex items-center p-0.5"
              style={{
                backgroundColor: "var(--nftr-semantic-surface-control)",
                border: "1px solid var(--nftr-semantic-border-default)",
                borderRadius: "var(--nftr-r-ctrl)",
              }}
            >
              {(["Weekly", "Monthly", "Yearly"] as const).map((p) => {
                const active = areaPeriod === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAreaPeriod(p)}
                    className="nftr-btn px-2.5 py-1 cursor-pointer"
                    style={{
                      borderRadius: "4px",
                      backgroundColor: active
                        ? "var(--nftr-semantic-surface-canvas)"
                        : "transparent",
                      color: active
                        ? "var(--nftr-semantic-text-strong)"
                        : "var(--nftr-semantic-text-secondary)",
                      fontWeight: active ? 600 : 500,
                      fontSize: "var(--nftr-fs-footnote)",
                    }}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Multi-Series Interactive SVG Area Chart */}
          <div className="relative w-full">
            <svg
              viewBox="0 0 600 148"
              className="w-full h-[148px]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="nftrAreaGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#20C933" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#20C933" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="nftrAreaBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2D7FF9" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#2D7FF9" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="nftrAreaPurple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C39ED" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#7C39ED" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {(() => {
                const mkPath = (vals: number[]) =>
                  vals
                    .map(
                      (v, i) =>
                        `${i === 0 ? "M" : "L"} ${(i * 600) / (vals.length - 1)} ${
                          140 - v * 1.25
                        }`
                    )
                    .join(" ");
                const orgLine = mkPath(areaPoints.map((p) => p.organic));
                const paidLine = mkPath(areaPoints.map((p) => p.paid));
                const socLine = mkPath(areaPoints.map((p) => p.social));

                return (
                  <>
                    <path
                      d={`${orgLine} L 600 144 L 0 144 Z`}
                      fill="url(#nftrAreaGreen)"
                    />
                    <path
                      d={orgLine}
                      fill="none"
                      stroke="#20C933"
                      strokeWidth="2"
                    />
                    <path
                      d={`${paidLine} L 600 144 L 0 144 Z`}
                      fill="url(#nftrAreaBlue)"
                    />
                    <path
                      d={paidLine}
                      fill="none"
                      stroke="#2D7FF9"
                      strokeWidth="2"
                    />
                    <path
                      d={`${socLine} L 600 144 L 0 144 Z`}
                      fill="url(#nftrAreaPurple)"
                    />
                    <path
                      d={socLine}
                      fill="none"
                      stroke="#7C39ED"
                      strokeWidth="2"
                    />
                    {areaPoints.map((pt, i) => {
                      const cx = (i * 600) / (areaPoints.length - 1);
                      return (
                        <g key={pt.label}>
                          <rect
                            x={Math.max(0, cx - 45)}
                            y={0}
                            width={90}
                            height={148}
                            fill="transparent"
                            className="cursor-pointer"
                            onMouseEnter={() => setHoveredArea(i)}
                            onMouseLeave={() => setHoveredArea(null)}
                          />
                          {hoveredArea === i && (
                            <line
                              x1={cx}
                              y1={6}
                              x2={cx}
                              y2={144}
                              stroke="var(--nftr-semantic-border-default)"
                              strokeDasharray="3 3"
                            />
                          )}
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Organic", val: "72.4K" },
              { label: "Paid", val: "41.2K" },
              { label: "Social", val: "20.8K" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between px-3 py-2"
                style={{
                  backgroundColor: "var(--nftr-semantic-surface-subtle)",
                  border: "1px solid var(--nftr-semantic-border-default)",
                  borderRadius: "var(--nftr-r-ctrl)",
                  fontSize: "var(--nftr-fs-footnote)",
                }}
              >
                <span style={{ color: "var(--nftr-semantic-text-secondary)" }}>
                  {s.label}
                </span>
                <span
                  className="nftr-code font-semibold"
                  style={{ color: "var(--nftr-semantic-text-strong)" }}
                >
                  {s.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* EHR Sync App Integration Card + Overlay Quick Triggers */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          <div className="nftr-card flex flex-col gap-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center"
                  style={{
                    borderRadius: "var(--nftr-r-ctrl)",
                    backgroundColor: "var(--nftr-semantic-surface-subtle)",
                    border: "1px solid var(--nftr-semantic-border-default)",
                    color: "var(--nftr-semantic-brand-primary)",
                  }}
                >
                  <HeartPulse size={20} strokeWidth={sw} />
                </span>
                <div className="flex flex-col">
                  <span
                    className="font-semibold"
                    style={{
                      color: "var(--nftr-semantic-text-strong)",
                      fontSize: "var(--nftr-fs-headline)",
                    }}
                  >
                    EHR Sync
                  </span>
                  <span
                    style={{
                      color: "var(--nftr-semantic-text-secondary)",
                      fontSize: "var(--nftr-fs-footnote)",
                    }}
                  >
                    Healthcare
                  </span>
                </div>
              </div>
              <NftrPillBadge tone="positive">Connected</NftrPillBadge>
            </div>

            <p
              className="m-0"
              style={{
                color: "var(--nftr-semantic-text-secondary)",
                fontSize: "var(--nftr-fs-footnote)",
                lineHeight: "var(--nftr-lh-footnote)",
              }}
            >
              Automatically syncs lab results and patient claims to CoreOps
              ledger.
            </p>

            <div className="flex items-center justify-between pt-1">
              <NftrButton
                variant="secondary"
                size="sm"
                platform={platform}
                leftIcon={<Settings size={14} strokeWidth={sw} />}
                onClick={() => setLoadingOpen(true)}
              >
                Configure
              </NftrButton>
              <NftrIconButton
                variant="ghost"
                size="sm"
                ariaLabel="More EHR Sync actions"
                onClick={() =>
                  pushToast({
                    tone: "neutral",
                    title: "EHR Sync status",
                    message: "Last synced 2 minutes ago · 0 failed webhooks.",
                  })
                }
              >
                <MoreHorizontal size={16} strokeWidth={sw} />
              </NftrIconButton>
            </div>
          </div>

          {/* Overlay Variants Interactive Launcher Card (23:1677) */}
          <div
            className="nftr-card flex flex-col gap-3 p-4"
            style={{ backgroundColor: "var(--nftr-semantic-surface-subtle)" }}
          >
            <span
              className="font-semibold"
              style={{
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-headline)",
              }}
            >
              NFTR Extended Forms &amp; Overlays (23:1381 &amp; 23:1677)
            </span>
            <p
              className="m-0"
              style={{
                color: "var(--nftr-semantic-text-secondary)",
                fontSize: "var(--nftr-fs-footnote)",
              }}
            >
              Toggle macOS Desktop / iOS Touch above, then launch any modal or
              toast to compare live focus rings, radius, &amp; control height.
            </p>
            <div className="flex flex-wrap gap-2">
              <NftrButton
                variant="primary"
                size="sm"
                platform={platform}
                onClick={() => setPayoutOpen(true)}
              >
                Payout Form Modal
              </NftrButton>
              <NftrButton
                variant="destructive"
                size="sm"
                platform={platform}
                onClick={() => setDestructiveOpen(true)}
              >
                Destructive Modal
              </NftrButton>
              <NftrButton
                variant="secondary"
                size="sm"
                platform={platform}
                onClick={() => setLoadingOpen(true)}
              >
                Loading Modal
              </NftrButton>
            </div>
          </div>
        </div>
      </section>

      {/* Center Payout Authorization Form Modal (Template 02 `23:1381`) */}
      <NftrModal
        open={payoutOpen}
        onClose={() => setPayoutOpen(false)}
        title="Authorize Treasury & Clinical Payout"
        platform={platform}
        footer={
          <>
            <NftrButton
              variant="secondary"
              size="md"
              platform={platform}
              onClick={() => setPayoutOpen(false)}
            >
              Cancel
            </NftrButton>
            <NftrButton
              variant="primary"
              size="md"
              platform={platform}
              leftIcon={<Check size={icSz} strokeWidth={sw} />}
              onClick={handleConfirmPayout}
            >
              Confirm Payout
            </NftrButton>
          </>
        }
      >
        <div className="flex flex-col gap-3.5">
          {/* Input Field */}
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Recipient or Policy ID..."
            className="nftr-focusable w-full px-3 placeholder:text-[var(--nftr-semantic-text-muted)]"
            style={{
              height: "var(--nftr-input-md)",
              borderRadius: "var(--nftr-r-ctrl)",
              backgroundColor: "var(--nftr-semantic-surface-canvas)",
              border: "1px solid var(--nftr-semantic-border-default)",
              color: "var(--nftr-semantic-text-strong)",
              fontSize: "var(--nftr-fs-body)",
            }}
          />

          {/* Form Select (SPACE_BETWEEN chevron) */}
          <div className="relative">
            <Wallet
              size={icSz}
              strokeWidth={sw}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--nftr-semantic-text-control)" }}
            />
            <select
              aria-label="Settlement account"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className="nftr-focusable w-full cursor-pointer pl-9 pr-9"
              style={{
                height: "var(--nftr-input-md)",
                borderRadius: "var(--nftr-r-ctrl)",
                backgroundColor: "var(--nftr-semantic-surface-canvas)",
                border: "1px solid var(--nftr-semantic-border-default)",
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-body)",
              }}
            >
              <option value="Instant Settlement Account">
                Instant Settlement Account
              </option>
              <option value="Clinical Escrow Vault">
                Clinical Escrow Vault
              </option>
              <option value="Treasury Reserve EUR">Treasury Reserve EUR</option>
            </select>
            <ChevronDown
              size={14}
              strokeWidth={sw}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--nftr-semantic-text-control)" }}
            />
          </div>

          {/* 2x Radio Cards */}
          <div className="flex flex-col gap-2" role="radiogroup">
            <NftrRadioCard
              selected={method === "rtgs"}
              title="Instant Settlement (RTGS)"
              description="Real-time wire clearing within 15 minutes · Zero batch delay."
              onSelect={() => setMethod("rtgs")}
            />
            <NftrRadioCard
              selected={method === "batch"}
              title="Standard Batch Clearing (T+1)"
              description="Next-business-day ACH settlement · No surcharge."
              onSelect={() => setMethod("batch")}
            />
          </div>

          {/* Textarea with live JetBrains Mono character counter */}
          <div className="flex flex-col gap-1.5">
            <label
              className="font-semibold"
              style={{
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-headline)",
              }}
            >
              Compliance &amp; Audit Notes
            </label>
            <textarea
              rows={3}
              maxLength={250}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write a detailed compliance note..."
              className="nftr-focusable w-full resize-none p-2.5 placeholder:text-[var(--nftr-semantic-text-secondary)]"
              style={{
                borderRadius: "var(--nftr-r-ctrl)",
                backgroundColor: "var(--nftr-semantic-surface-canvas)",
                border: "1px solid var(--nftr-semantic-border-default)",
                color: "var(--nftr-semantic-text-strong)",
                fontSize: "var(--nftr-fs-body)",
                lineHeight: "var(--nftr-lh-body)",
              }}
            />
            <div className="flex items-center justify-between gap-2">
              <span
                style={{
                  color: "var(--nftr-semantic-text-muted)",
                  fontSize: "var(--nftr-fs-footnote)",
                }}
              >
                Visible to Treasury &amp; Clinical compliance auditors.
              </span>
              <span
                className="nftr-code"
                style={{ color: "var(--nftr-semantic-text-muted)" }}
              >
                {notes.length} / 250
              </span>
            </div>
          </div>

          {/* Options Row: Checkbox + Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <NftrCheckbox
              checked={dualSignOff}
              label="Require dual sign-off"
              onChange={() => setDualSignOff((v) => !v)}
            />
            <NftrSwitch
              checked={notifyEmail}
              label="Notify via email"
              onChange={() => setNotifyEmail((v) => !v)}
            />
          </div>
        </div>
      </NftrModal>

      {/* Destructive Modal Preview (`23:1677`) */}
      <NftrModal
        open={destructiveOpen}
        onClose={() => setDestructiveOpen(false)}
        title="Revoke payout authorization?"
        subtitle="Pending wire #409 will be cancelled immediately."
        tone="destructive"
        width={480}
        platform={platform}
        footer={
          <>
            <NftrButton
              variant="secondary"
              size="md"
              platform={platform}
              onClick={() => setDestructiveOpen(false)}
            >
              Cancel
            </NftrButton>
            <NftrButton
              variant="destructive"
              size="md"
              platform={platform}
              onClick={() => {
                setDestructiveOpen(false);
                pushToast({
                  tone: "critical",
                  title: "Authorization revoked",
                  message: "Pending wire #409 has been permanently cancelled.",
                });
              }}
            >
              Revoke payout
            </NftrButton>
          </>
        }
      >
        <div
          className="flex items-center gap-2 p-3"
          style={{
            backgroundColor: "var(--nftr-semantic-surface-subtle)",
            border: "1px dashed var(--nftr-semantic-border-default)",
            borderRadius: "var(--nftr-r-ctrl)",
            color: "var(--nftr-semantic-text-secondary)",
            fontSize: "var(--nftr-fs-footnote)",
          }}
        >
          <AlertCircle size={15} strokeWidth={sw} />
          <span>
            Wire #409 · $14,820.00 · Beneficiary: Acme Clinical Clearing LLC
          </span>
        </div>
      </NftrModal>

      {/* Loading Modal Preview */}
      <NftrModal
        open={loadingOpen}
        onClose={() => setLoadingOpen(false)}
        title="Syncing EHR Sync Configuration"
        subtitle="Validating HIPAA webhook signature and settlement credentials..."
        width={460}
        platform={platform}
        footer={
          <>
            <NftrButton
              variant="secondary"
              size="md"
              platform={platform}
              onClick={() => setLoadingOpen(false)}
            >
              Cancel
            </NftrButton>
            <NftrButton
              variant="primary"
              size="md"
              platform={platform}
              loading
            >
              Syncing...
            </NftrButton>
          </>
        }
      >
        <div
          className="flex items-center gap-2.5 p-3"
          style={{
            backgroundColor: "var(--nftr-semantic-surface-subtle)",
            borderRadius: "var(--nftr-r-ctrl)",
            color: "var(--nftr-semantic-text-secondary)",
            fontSize: "var(--nftr-fs-footnote)",
          }}
        >
          <Loader2
            size={15}
            strokeWidth={sw}
            className="animate-spin"
            style={{ color: "var(--nftr-semantic-brand-primary)" }}
          />
          <span>Connecting to CoreOps EHR Sync endpoint…</span>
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
