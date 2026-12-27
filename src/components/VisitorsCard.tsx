"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { VISITORS_BY_YEAR, type YearKey } from "@/data/marketingData";
import { AnimatedNumber } from "./AnimatedNumber";

const YEARS: YearKey[] = ["This year", "Last year"];
type SeriesKey = "organic" | "paid" | "social";

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return "";
  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const mx = (p0.x + p1.x) / 2;
    d += ` C ${mx.toFixed(1)} ${p0.y.toFixed(1)}, ${mx.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export function VisitorsCard() {
  const [year, setYear] = useState<YearKey>("This year");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [visibleSeries, setVisibleSeries] = useState<Record<SeriesKey, boolean>>({
    organic: true,
    paid: true,
    social: true,
  });

  const data = VISITORS_BY_YEAR[year];
  const points = data.points;
  const displayYear = year === "This year" ? "2026" : "2025";

  const svgW = 480;
  const svgH = 160;
  const maxVal = 12000;
  const stepX = svgW / (points.length - 1);

  const mapSeries = (key: SeriesKey) =>
    points.map((p, i) => ({
      x: i * stepX,
      y: svgH - (p[key] / maxVal) * (svgH - 6),
      val: p[key],
      month: p.month,
    }));

  const organicCoords = mapSeries("organic");
  const paidCoords = mapSeries("paid");
  const socialCoords = mapSeries("social");

  const seriesConfig: {
    key: SeriesKey;
    label: string;
    total: number;
    colorVar: string;
    coords: { x: number; y: number; val: number; month: string }[];
  }[] = [
    {
      key: "organic",
      label: "Organic",
      total: data.organicTotal,
      colorVar: "var(--primitive-color-green-bright)",
      coords: organicCoords,
    },
    {
      key: "paid",
      label: "Paid",
      total: data.paidTotal,
      colorVar: "var(--semantic-action-primary)",
      coords: paidCoords,
    },
    {
      key: "social",
      label: "Social",
      total: data.socialTotal,
      colorVar: "var(--primitive-color-purple-bright)",
      coords: socialCoords,
    },
  ];

  const toggleSeries = (key: SeriesKey) => {
    setVisibleSeries((prev) => {
      const activeCount = Object.values(prev).filter(Boolean).length;
      // Keep at least one series visible
      if (prev[key] && activeCount === 1) return prev;
      return { ...prev, [key]: !prev[key] };
    });
  };

  const activeTotal =
    (visibleSeries.organic ? data.organicTotal : 0) +
    (visibleSeries.paid ? data.paidTotal : 0) +
    (visibleSeries.social ? data.socialTotal : 0);

  const hoveredPoint = hoveredIdx !== null ? points[hoveredIdx] : null;
  const hoveredX = hoveredIdx !== null ? hoveredIdx * stepX : 0;
  const hoveredMonthSum = hoveredPoint
    ? (visibleSeries.organic ? hoveredPoint.organic : 0) +
      (visibleSeries.paid ? hoveredPoint.paid : 0) +
      (visibleSeries.social ? hoveredPoint.social : 0)
    : 0;

  return (
    <div className="surface-card animate-enter stagger-6 flex flex-col justify-between gap-4 p-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span
            className="font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
            }}
          >
            Visitors
          </span>
          <div className="flex items-center gap-2">
            <span
              className="tabular-nums font-bold tracking-[-0.02em]"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-default-size)",
                lineHeight: "var(--typography-heading-default-line-height)",
                fontFamily: "var(--typography-font-family-display)",
              }}
            >
              <AnimatedNumber
                value={activeTotal}
                formatter={(v) => Math.round(v).toLocaleString("en-US")}
              />
            </span>
            <span
              className="inline-flex items-center px-2 py-0.5 tabular-nums font-semibold"
              style={{
                borderRadius: "var(--primitive-radius-token)",
                backgroundColor: "var(--semantic-status-positive-subtle)",
                color: "var(--semantic-status-positive-text)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              {data.delta}
            </span>
          </div>
        </div>

        <div className="relative">
          <select
            aria-label="Visitors year"
            value={year}
            onChange={(e) => setYear(e.target.value as YearKey)}
            className="tactile-btn appearance-none pl-2.5 pr-6 font-medium cursor-pointer outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
            style={{
              height: "var(--primitive-control-height-sm)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <ChevronDown
            size={12}
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
            style={{ color: "var(--semantic-text-secondary)" }}
          />
        </div>
      </div>

      {/* Multi-Series Spline Area Chart */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-stretch gap-2">
          {/* Left Y-Axis */}
          <div
            className="flex w-7 shrink-0 flex-col justify-between text-right tabular-nums"
            style={{
              color: "var(--semantic-text-muted)",
              fontSize: "11px",
              lineHeight: "14px",
            }}
          >
            <span>12K</span>
            <span>8K</span>
            <span>4K</span>
            <span>0</span>
          </div>

          <div className="relative flex-1 min-w-0">
            {/* Multi-Series Floating Tooltip */}
            {hoveredPoint && (
              <div
                className="animate-scale-in pointer-events-none absolute z-20 -top-2 px-2.5 py-2 whitespace-nowrap"
                style={{
                  left: `${Math.min(Math.max((hoveredX / svgW) * 100, 18), 82)}%`,
                  transform: "translate(-50%, -100%)",
                  backgroundColor: "var(--semantic-surface-inverse)",
                  color: "var(--semantic-text-inverse)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  boxShadow: "var(--shadow-popover)",
                  fontSize: "11px",
                }}
              >
                <div className="flex items-center justify-between gap-4 font-semibold mb-1 pb-1 border-b border-white/15">
                  <span>
                    {hoveredPoint.month} {displayYear}
                  </span>
                  <span className="tabular-nums">
                    {hoveredMonthSum.toLocaleString("en-US")}
                  </span>
                </div>
                {seriesConfig.map((s) =>
                  visibleSeries[s.key] ? (
                    <div
                      key={s.key}
                      className="flex items-center justify-between gap-4 mt-0.5"
                    >
                      <span className="flex items-center gap-1.5 opacity-85">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: s.colorVar }}
                        />
                        {s.label}
                      </span>
                      <span className="tabular-nums font-semibold">
                        {hoveredPoint[s.key].toLocaleString("en-US")}
                      </span>
                    </div>
                  ) : null
                )}
              </div>
            )}

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-[168px] overflow-visible"
              role="img"
              aria-label="Multi-series monthly visitors area chart"
            >
              {/* Gridlines */}
              {[1, 54, 107, 159.5].map((y, idx) => (
                <line
                  key={y}
                  x1={0}
                  y1={y}
                  x2={svgW}
                  y2={y}
                  stroke="var(--semantic-border-strong)"
                  strokeWidth={1}
                  strokeDasharray={idx < 3 ? "3 3" : undefined}
                />
              ))}

              {/* Crosshair */}
              {hoveredIdx !== null && (
                <line
                  x1={hoveredX}
                  y1={0}
                  x2={hoveredX}
                  y2={svgH}
                  stroke="var(--semantic-border-default)"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                />
              )}

              {/* Area Fills + Smooth Curves */}
              {seriesConfig.map((s) => {
                const lineD = buildSmoothPath(s.coords);
                const areaD = `${lineD} L ${svgW} ${svgH - 1} L 0 ${svgH - 1} Z`;
                const on = visibleSeries[s.key];
                return (
                  <g
                    key={s.key}
                    style={{
                      opacity: on ? 1 : 0,
                      transition: "opacity var(--duration-base) var(--ease-standard)",
                    }}
                  >
                    <path d={areaD} fill={s.colorVar} opacity={0.14} />
                    <path
                      d={lineD}
                      fill="none"
                      stroke={s.colorVar}
                      strokeWidth={2}
                      strokeLinecap="round"
                    />
                    {hoveredIdx !== null && on && (
                      <>
                        <circle
                          cx={s.coords[hoveredIdx].x}
                          cy={s.coords[hoveredIdx].y}
                          r={8.5}
                          fill={s.colorVar}
                          opacity={0.2}
                        />
                        <circle
                          cx={s.coords[hoveredIdx].x}
                          cy={s.coords[hoveredIdx].y}
                          r={4.2}
                          fill="var(--semantic-surface-canvas)"
                          stroke={s.colorVar}
                          strokeWidth={2}
                        />
                      </>
                    )}
                  </g>
                );
              })}

              {/* Hover Hit Slices */}
              {points.map((p, i) => {
                const sliceW = svgW / points.length;
                const rx = i === 0 ? 0 : i * stepX - sliceW / 2;
                return (
                  <rect
                    key={`vhit-${p.month}`}
                    x={Math.max(0, rx)}
                    y={0}
                    width={sliceW}
                    height={svgH}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(i)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* X-Axis */}
        <div
          className="flex justify-between pl-9 pr-0.5"
          style={{
            color: "var(--semantic-text-muted)",
            fontSize: "11px",
            lineHeight: "14px",
          }}
        >
          {points.map((p, i) => (
            <span
              key={p.month}
              style={{
                color:
                  hoveredIdx === i
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-muted)",
                fontWeight: hoveredIdx === i ? 600 : 400,
              }}
            >
              {p.month}
            </span>
          ))}
        </div>
      </div>

      {/* Footer 3 Toggleable Mini-Cards */}
      <div className="grid grid-cols-3 gap-2">
        {seriesConfig.map((s) => {
          const on = visibleSeries[s.key];
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => toggleSeries(s.key)}
              title={`Toggle ${s.label} series`}
              aria-pressed={on}
              className="tactile-btn flex flex-col items-start gap-1 px-3 py-2 text-left cursor-pointer hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                opacity: on ? 1 : 0.42,
              }}
            >
              <span className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: s.colorVar }}
                />
                <span
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {s.label}
                </span>
              </span>
              <span
                className="tabular-nums font-semibold"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-text-single-line-large-size)",
                }}
              >
                {s.total.toLocaleString("en-US")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
