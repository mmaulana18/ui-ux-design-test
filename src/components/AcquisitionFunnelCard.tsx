"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  FUNNEL_BY_TIMEFRAME,
  type TimeframeKey,
} from "@/data/marketingData";

interface AcquisitionFunnelCardProps {
  timeframe: TimeframeKey;
  onChangeTimeframe: (tf: TimeframeKey) => void;
}

const TIMEFRAMES: TimeframeKey[] = ["Last 30 days", "Last 7 days", "Last 90 days"];

export function AcquisitionFunnelCard({
  timeframe,
  onChangeTimeframe,
}: AcquisitionFunnelCardProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const data = FUNNEL_BY_TIMEFRAME[timeframe];
  const stages = data.stages;

  // SVG geometry: 360 x 136
  const svgW = 360;
  const baseY = 128;
  const maxBarH = 104;
  const barW = 64;
  const gapW = 34.6;

  const rects = stages.map((st, i) => {
    const h = Math.max(12, Math.round((st.pct / 100) * maxBarH));
    const x = i * (barW + gapW);
    const y = baseY - h;
    return { ...st, x, y, w: barW, h };
  });

  const hoveredStage = hoveredIdx !== null ? rects[hoveredIdx] : null;
  const prevStage = hoveredIdx !== null && hoveredIdx > 0 ? rects[hoveredIdx - 1] : null;
  const stepConversion =
    hoveredStage && prevStage
      ? ((hoveredStage.count / prevStage.count) * 100).toFixed(1)
      : null;

  return (
    <div className="surface-card animate-enter stagger-3 relative flex flex-col justify-between p-4 min-h-[304px]">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span
            className="font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
              lineHeight: "var(--typography-text-single-line-default-line-height)",
            }}
          >
            Acquisition funnel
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
              {data.total}
            </span>
            <span
              className="inline-flex items-center px-2 py-0.5 tabular-nums font-semibold"
              style={{
                borderRadius: "var(--primitive-radius-token)",
                backgroundColor: "var(--semantic-status-positive-subtle)",
                color: "var(--semantic-status-positive-text)",
                fontSize: "var(--typography-text-single-line-small-size)",
                lineHeight: "var(--typography-text-single-line-small-line-height)",
              }}
            >
              {data.delta}
            </span>
          </div>
        </div>

        {/* Timeframe Select */}
        <div className="relative">
          <select
            aria-label="Acquisition funnel timeframe"
            value={timeframe}
            onChange={(e) => onChangeTimeframe(e.target.value as TimeframeKey)}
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
            {TIMEFRAMES.map((tf) => (
              <option key={tf} value={tf}>
                {tf}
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

      {/* Funnel SVG + Floating Tooltip */}
      <div className="relative mt-3 mb-2 w-full">
        {hoveredStage && (
          <div
            className="animate-scale-in pointer-events-none absolute z-20 -top-2 px-2.5 py-2 whitespace-nowrap"
            style={{
              left: `${Math.min(Math.max(((hoveredStage.x + barW / 2) / svgW) * 100, 18), 80)}%`,
              transform: "translate(-50%, -100%)",
              backgroundColor: "var(--semantic-surface-inverse)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-popover)",
              fontSize: "11px",
            }}
          >
            <div className="flex items-center gap-1.5 font-semibold">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: hoveredStage.colorVar }}
              />
              <span>{hoveredStage.label}</span>
              <span className="ml-1 tabular-nums">
                {hoveredStage.count.toLocaleString("en-US")} ({hoveredStage.pct}%)
              </span>
            </div>
            <div className="mt-0.5 text-[10px] opacity-80">
              {stepConversion && prevStage
                ? `${stepConversion}% conversion from ${prevStage.label}`
                : "Top of funnel entry (100%)"}
            </div>
          </div>
        )}

        <svg
          viewBox={`0 0 ${svgW} 134`}
          className="w-full h-[138px] overflow-visible"
          role="img"
          aria-label="Acquisition funnel bar and conversion chart"
        >
          {/* Smooth Bezier Connectors */}
          {rects.slice(0, -1).map((r, i) => {
            const next = rects[i + 1];
            const x1 = r.x + r.w;
            const x2 = next.x;
            const mx = (x1 + x2) / 2;
            const d = `M ${x1} ${r.y} C ${mx} ${r.y}, ${mx} ${next.y}, ${x2} ${next.y} L ${x2} ${baseY} L ${x1} ${baseY} Z`;
            const dimmed = hoveredIdx !== null && hoveredIdx !== i && hoveredIdx !== i + 1;
            return (
              <path
                key={`conn-${r.id}`}
                d={d}
                fill={r.connectorColorVar}
                style={{
                  opacity: dimmed ? 0.3 : 1,
                  transition: "all var(--duration-base) var(--ease-standard)",
                }}
              />
            );
          })}

          {/* 4 Main Funnel Bars + % Labels */}
          {rects.map((r, i) => {
            const active = hoveredIdx === i;
            const dimmed = hoveredIdx !== null && hoveredIdx !== i;
            return (
              <g
                key={r.id}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
                style={{
                  opacity: dimmed ? 0.45 : 1,
                  transition: "opacity var(--duration-fast) var(--ease-standard)",
                }}
              >
                <text
                  x={r.x + r.w / 2}
                  y={r.y - 7}
                  textAnchor="middle"
                  className="tabular-nums font-medium"
                  style={{
                    fill: active
                      ? "var(--semantic-text-strong)"
                      : "var(--semantic-text-control)",
                    fontSize: "11px",
                    fontWeight: active ? 700 : 500,
                    transition: "all var(--duration-base) var(--ease-standard)",
                  }}
                >
                  {r.pct}%
                </text>
                <rect
                  x={r.x}
                  y={r.y}
                  width={r.w}
                  height={r.h}
                  rx={3}
                  ry={3}
                  fill={r.colorVar}
                  style={{
                    filter: active ? "brightness(1.06)" : "none",
                    transition: "all var(--duration-base) var(--ease-standard)",
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer 4-Col Synchronized Legend */}
      <div
        className="grid grid-cols-4 gap-2 pt-2.5"
        style={{ borderTop: "1px solid var(--semantic-border-default)" }}
      >
        {stages.map((st, i) => {
          const active = hoveredIdx === i;
          const dimmed = hoveredIdx !== null && hoveredIdx !== i;
          return (
            <button
              key={st.id}
              type="button"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex flex-col items-start gap-0.5 text-left rounded px-1 py-0.5 cursor-pointer"
              style={{
                opacity: dimmed ? 0.45 : 1,
                backgroundColor: active ? "var(--semantic-surface-control)" : "transparent",
                transition: "all var(--duration-fast) var(--ease-standard)",
              }}
            >
              <span className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: st.colorVar }}
                />
                <span
                  className="truncate"
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {st.label}
                </span>
              </span>
              <span
                className="tabular-nums font-semibold"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "12px",
                }}
              >
                {st.formattedCount}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
