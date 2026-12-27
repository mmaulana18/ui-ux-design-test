"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ROAS_BY_YEAR, type YearKey } from "@/data/marketingData";

const YEARS: YearKey[] = ["This year", "Last year"];

export function AdSpendRoasCard() {
  const [year, setYear] = useState<YearKey>("This year");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data = ROAS_BY_YEAR[year];
  const points = data.points;
  const displayYear = year === "This year" ? "2026" : "2025";

  const svgW = 460;
  const svgH = 160;
  const maxSpendK = 25.5;
  const maxRoas = 6.0;
  const slotW = svgW / points.length;
  const barW = 20;

  const computed = points.map((p, i) => {
    const cx = i * slotW + slotW / 2;
    const barH = Math.max(8, (p.spendK / maxSpendK) * (svgH - 4));
    const barY = svgH - barH;
    const roasY = svgH - (p.roas / maxRoas) * (svgH - 6);
    return { ...p, cx, barX: cx - barW / 2, barY, barH, roasY };
  });

  const polylinePath = computed
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.cx.toFixed(1)} ${pt.roasY.toFixed(1)}`)
    .join(" ");

  const activePoint = hoveredIdx !== null ? computed[hoveredIdx] : null;

  return (
    <div className="surface-card animate-enter stagger-5 flex flex-col justify-between gap-4 p-4">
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
            Ad spend · ROAS {data.avgRoas}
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
              {data.totalSpend}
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
            aria-label="Ad spend and ROAS year"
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

      {/* Chart Area: Dual Y-Axis + Bars + ROAS Line */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-stretch gap-2">
          {/* Left Y-Axis */}
          <div
            className="flex w-8 shrink-0 flex-col justify-between text-right tabular-nums"
            style={{
              color: "var(--semantic-text-muted)",
              fontSize: "11px",
              lineHeight: "14px",
            }}
          >
            <span>25.5K</span>
            <span>17K</span>
            <span>8.5K</span>
            <span>0</span>
          </div>

          {/* Interactive SVG Plot */}
          <div className="relative flex-1 min-w-0">
            {activePoint && (
              <div
                className="animate-scale-in pointer-events-none absolute z-20 -top-2 px-2.5 py-2 whitespace-nowrap"
                style={{
                  left: `${Math.min(Math.max((activePoint.cx / svgW) * 100, 16), 84)}%`,
                  transform: "translate(-50%, -100%)",
                  backgroundColor: "var(--semantic-surface-inverse)",
                  color: "var(--semantic-text-inverse)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  boxShadow: "var(--shadow-popover)",
                  fontSize: "11px",
                }}
              >
                <div className="font-semibold mb-1">
                  {activePoint.month} {displayYear}
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5 opacity-85">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: "var(--primitive-color-green-bright)" }}
                    />
                    Ad spend
                  </span>
                  <span className="tabular-nums font-semibold">
                    ${(activePoint.spendK * 1000).toLocaleString("en-US")}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 mt-0.5">
                  <span className="flex items-center gap-1.5 opacity-85">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: "var(--semantic-action-primary)" }}
                    />
                    ROAS
                  </span>
                  <span className="tabular-nums font-semibold">
                    {activePoint.roas.toFixed(1)}x
                  </span>
                </div>
              </div>
            )}

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-[168px] overflow-visible"
              role="img"
              aria-label="Monthly ad spend bar chart with ROAS overlay line"
            >
              {/* Horizontal Gridlines */}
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

              {/* Crosshair Guideline on Hover */}
              {activePoint && (
                <line
                  x1={activePoint.cx}
                  y1={0}
                  x2={activePoint.cx}
                  y2={svgH}
                  stroke="var(--semantic-border-default)"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                />
              )}

              {/* 12 Vertical Bars (top radius 3px, bottom 0px) */}
              {computed.map((pt, i) => {
                const isHovered = hoveredIdx === i;
                const isDimmed = hoveredIdx !== null && hoveredIdx !== i;
                // Custom path for top-only rounded corners (r=3)
                const r = 3;
                const x = pt.barX;
                const y = pt.barY;
                const w = barW;
                const h = pt.barH;
                const d = `M ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${svgH} L ${x} ${svgH} Z`;
                return (
                  <path
                    key={`bar-${pt.month}`}
                    d={d}
                    fill="var(--primitive-color-green-bright)"
                    style={{
                      opacity: isDimmed ? 0.38 : 1,
                      filter: isHovered
                        ? "drop-shadow(0 0 6px rgba(32, 201, 51, 0.45))"
                        : "none",
                      transition: "all var(--duration-base) var(--ease-standard)",
                    }}
                  />
                );
              })}

              {/* ROAS Overlay Polyline */}
              <path
                d={polylinePath}
                fill="none"
                stroke="var(--semantic-action-primary)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transition: "d var(--duration-base) var(--ease-standard)",
                }}
              />

              {/* ROAS White Dot Markers + Halo */}
              {computed.map((pt, i) => {
                const isHovered = hoveredIdx === i;
                return (
                  <g key={`dot-${pt.month}`}>
                    {isHovered && (
                      <circle
                        cx={pt.cx}
                        cy={pt.roasY}
                        r={10}
                        fill="var(--semantic-action-primary)"
                        opacity={0.18}
                      />
                    )}
                    <circle
                      cx={pt.cx}
                      cy={pt.roasY}
                      r={isHovered ? 5.2 : 3.5}
                      fill="var(--semantic-surface-canvas)"
                      stroke="var(--semantic-action-primary)"
                      strokeWidth={2}
                      style={{
                        transition: "all var(--duration-fast) var(--ease-standard)",
                      }}
                    />
                  </g>
                );
              })}

              {/* Full-height invisible hover columns for effortless tracking */}
              {computed.map((pt, i) => (
                <rect
                  key={`hit-${pt.month}`}
                  x={i * slotW}
                  y={0}
                  width={slotW}
                  height={svgH}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              ))}
            </svg>
          </div>

          {/* Right Y-Axis */}
          <div
            className="flex w-7 shrink-0 flex-col justify-between text-left tabular-nums"
            style={{
              color: "var(--semantic-text-muted)",
              fontSize: "11px",
              lineHeight: "14px",
            }}
          >
            <span>6.0x</span>
            <span>4.0x</span>
            <span>2.0x</span>
            <span>0.0x</span>
          </div>
        </div>

        {/* X-Axis Month Labels */}
        <div
          className="grid grid-cols-12 px-9 text-center"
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

      {/* Footer 2 Mini-Cards */}
      <div className="grid grid-cols-2 gap-2">
        <div
          className="flex flex-col gap-1 px-4 py-2"
          style={{
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--primitive-color-green-bright)" }}
            />
            <span
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              Ad spend · total
            </span>
          </span>
          <span
            className="tabular-nums font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-large-size)",
            }}
          >
            {data.totalSpend}
          </span>
        </div>

        <div
          className="flex flex-col gap-1 px-4 py-2"
          style={{
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--semantic-action-primary)" }}
            />
            <span
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              ROAS · average
            </span>
          </span>
          <span
            className="tabular-nums font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-large-size)",
            }}
          >
            {data.avgRoas}
          </span>
        </div>
      </div>
    </div>
  );
}
