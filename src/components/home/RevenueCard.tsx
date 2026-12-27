"use client";

import { useMemo, useState } from "react";
import { REVENUE_SERIES, type HomePeriod } from "@/data/homeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const PERIODS: HomePeriod[] = ["Weekly", "Monthly", "Yearly"];
const Y_TICKS = ["$6K", "$4K", "$2K", "$0"];
const MAX_Y = 6000;
const W = 500;
const H = 176;

function buildSmoothPaths(points: { x: number; y: number }[]) {
  if (!points.length) return { line: "", area: "" };
  let line = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    line += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  const last = points[points.length - 1];
  const area = `${line} L ${last.x} ${H} L ${points[0].x} ${H} Z`;
  return { line, area };
}

export function RevenueCard() {
  const [period, setPeriod] = useState<HomePeriod>("Weekly");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = REVENUE_SERIES[period];

  const coords = useMemo(
    () =>
      series.data.map((d, idx) => ({
        x: (idx / (series.data.length - 1)) * (W - 12) + 6,
        y: H - Math.max(8, Math.min(H - 8, (d.value / MAX_Y) * (H - 12))),
        ...d,
      })),
    [series]
  );

  const { line, area } = useMemo(() => buildSmoothPaths(coords), [coords]);
  const activePt = hoveredIdx !== null ? coords[hoveredIdx] : null;
  const prevPt =
    hoveredIdx !== null && hoveredIdx > 0 ? coords[hoveredIdx - 1] : null;
  const momDelta =
    activePt && prevPt
      ? (((activePt.value - prevPt.value) / prevPt.value) * 100).toFixed(1)
      : null;

  return (
    <section className="surface-card animate-enter stagger-3 flex flex-col justify-between gap-3 p-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span
            className="font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
            }}
          >
            Revenue
          </span>
          <div className="flex items-center gap-2">
            <span
              className="font-bold tracking-[-0.02em]"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-xlarge-size)",
                lineHeight: "var(--typography-heading-xlarge-line-height)",
                fontFamily: "var(--typography-font-family-display)",
              }}
            >
              <AnimatedNumber
                value={series.total}
                formatter={(v) => `$${Math.round(v).toLocaleString("en-US")}`}
              />
            </span>
            <span
              className="inline-flex items-center px-2 py-0.5 font-semibold tabular-nums"
              style={{
                backgroundColor: "var(--semantic-status-positive-subtle)",
                color: "var(--semantic-status-positive-text)",
                borderRadius: "var(--primitive-radius-token)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              {series.delta}
            </span>
          </div>
        </div>

        {/* Segmented Period Tabs */}
        <div
          className="inline-flex items-center p-0.5"
          style={{
            backgroundColor: "var(--semantic-surface-control)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          {PERIODS.map((p) => {
            const active = period === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className="tactile-btn px-2.5 py-1 cursor-pointer"
                style={{
                  borderRadius: "var(--primitive-radius-container)",
                  backgroundColor: active
                    ? "var(--semantic-surface-canvas)"
                    : "transparent",
                  border: active
                    ? "1px solid var(--semantic-border-default)"
                    : "1px solid transparent",
                  color: active
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                  fontWeight: active ? 600 : 500,
                }}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* Area Chart */}
      <div className="flex flex-col gap-1.5">
        <div className="relative flex gap-2.5">
          {/* Y-Axis */}
          <div
            className="flex h-[176px] w-7 shrink-0 flex-col justify-between text-right tabular-nums"
            style={{
              color: "var(--semantic-text-muted)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {Y_TICKS.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          {/* Interactive SVG */}
          <div
            className="relative flex-1"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Tooltip */}
            {activePt && (
              <div
                className="pointer-events-none absolute -top-9 z-20 -translate-x-1/2 whitespace-nowrap px-2.5 py-1.5"
                style={{
                  left: `${Math.min(88, Math.max(12, (activePt.x / W) * 100))}%`,
                  backgroundColor: "var(--semantic-surface-inverse)",
                  color: "var(--semantic-text-inverse)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  boxShadow: "var(--shadow-popover)",
                  fontSize: "11px",
                  transition: "left var(--duration-fast) var(--ease-standard)",
                }}
              >
                <span className="font-semibold">{activePt.month} 2026</span>
                <span className="mx-1.5 opacity-60">·</span>
                <span className="tabular-nums font-semibold">
                  ${activePt.value.toLocaleString("en-US")}
                </span>
                {momDelta && (
                  <span
                    className="ml-1.5 tabular-nums"
                    style={{
                      color:
                        Number(momDelta) >= 0
                          ? "var(--primitive-color-green-light-1)"
                          : "var(--primitive-color-red-light-1)",
                    }}
                  >
                    {Number(momDelta) >= 0 ? "+" : ""}
                    {momDelta}%
                  </span>
                )}
              </div>
            )}

            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-[176px] w-full overflow-visible"
              role="img"
              aria-label={`Revenue area chart (${period})`}
            >
              {/* Gridlines */}
              {[0, 1, 2, 3].map((idx) => {
                const y = (idx / 3) * (H - 8) + 4;
                return (
                  <line
                    key={idx}
                    x1={0}
                    y1={y}
                    x2={W}
                    y2={y}
                    stroke="var(--semantic-border-subtle)"
                    strokeWidth={1}
                  />
                );
              })}

              {/* Area */}
              <path
                d={area}
                fill="var(--primitive-color-green-light-1)"
                fillOpacity={0.38}
                style={{
                  transition: "d var(--duration-slow) var(--ease-standard)",
                }}
              />

              {/* Curve */}
              <path
                d={line}
                fill="none"
                stroke="var(--primitive-color-green-bright)"
                strokeWidth={2.2}
                strokeLinecap="round"
                style={{
                  transition: "d var(--duration-slow) var(--ease-standard)",
                }}
              />

              {/* Hover Crosshair & Active Point */}
              {activePt && (
                <>
                  <line
                    x1={activePt.x}
                    y1={0}
                    x2={activePt.x}
                    y2={H}
                    stroke="var(--semantic-border-default)"
                    strokeDasharray="3 3"
                    strokeWidth={1}
                  />
                  <circle
                    cx={activePt.x}
                    cy={activePt.y}
                    r={7}
                    fill="var(--primitive-color-green-bright)"
                    fillOpacity={0.22}
                  />
                  <circle
                    cx={activePt.x}
                    cy={activePt.y}
                    r={4}
                    fill="var(--semantic-surface-canvas)"
                    stroke="var(--primitive-color-green-bright)"
                    strokeWidth={2.2}
                  />
                </>
              )}

              {/* Hover hit columns */}
              {coords.map((pt, idx) => {
                const colW = W / coords.length;
                return (
                  <rect
                    key={pt.month}
                    x={idx * colW}
                    y={0}
                    width={colW}
                    height={H}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* X-Axis */}
        <div
          className="grid grid-cols-12 pl-9 text-center tabular-nums"
          style={{
            color: "var(--semantic-text-muted)",
            fontSize: "var(--typography-text-single-line-small-size)",
          }}
        >
          {series.data.map((d, idx) => (
            <span
              key={d.month}
              style={{
                color:
                  hoveredIdx === idx
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-muted)",
                fontWeight: hoveredIdx === idx ? 600 : 400,
              }}
            >
              {d.month}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
