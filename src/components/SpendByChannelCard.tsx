"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  SPEND_BY_CHANNEL_DATA,
  type TimeframeKey,
} from "@/data/marketingData";
import { AnimatedNumber } from "./AnimatedNumber";

interface SpendByChannelCardProps {
  timeframe: TimeframeKey;
  onChangeTimeframe: (tf: TimeframeKey) => void;
}

const TIMEFRAMES: TimeframeKey[] = ["Last 30 days", "Last 7 days", "Last 90 days"];

export function SpendByChannelCard({
  timeframe,
  onChangeTimeframe,
}: SpendByChannelCardProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  const data = SPEND_BY_CHANNEL_DATA[timeframe];
  const segments = data.segments;
  const activeSeg =
    segments.find((s) => s.id === hoveredId) ?? segments[0];

  // Semi-circle arc math with uniform visual gap between segments
  const cx = 110;
  const cy = 104;
  const r = 82;
  const semiCircumference = Math.PI * r; // ~257.61
  const gapPx = 22; // uniform visual gap accounting for round linecaps (strokeWidth=17)
  const totalGaps = gapPx * (segments.length - 1);
  const usableLength = semiCircumference - totalGaps;

  let offset = 0;
  const arcSegments = segments.map((seg) => {
    const segLen = Math.max(8, (seg.pct / 100) * usableLength);
    const startOffset = offset;
    offset += segLen + gapPx;
    return {
      ...seg,
      segLen,
      startOffset,
    };
  });

  const semiPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

  return (
    <div className="surface-card animate-enter stagger-4 flex flex-col justify-between p-4 min-h-[304px]">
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
            Spend by channel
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
                value={data.total}
                formatter={(v) => `$${Math.round(v).toLocaleString("en-US")}`}
              />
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

        <div className="relative">
          <select
            aria-label="Spend by channel timeframe"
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

      {/* Semi-Circle Gauge */}
      <div className="relative my-2 flex items-center justify-center">
        <svg
          viewBox="0 0 220 120"
          className="w-[228px] h-[126px] overflow-visible"
          role="img"
          aria-label="Spend by channel semi-circle gauge"
        >
          {/* Subtle background track */}
          <path
            d={semiPath}
            fill="none"
            stroke="var(--semantic-border-subtle)"
            strokeWidth={16}
            strokeLinecap="round"
          />

          {arcSegments.map((seg) => {
            const isHovered = hoveredId === seg.id;
            const isDimmed = hoveredId !== null && hoveredId !== seg.id;
            const dashLen = mounted ? seg.segLen : 0;
            return (
              <path
                key={seg.id}
                d={semiPath}
                fill="none"
                stroke={seg.colorVar}
                strokeWidth={isHovered ? 21 : 17}
                strokeLinecap="round"
                strokeDasharray={`${dashLen} ${semiCircumference * 2}`}
                strokeDashoffset={-seg.startOffset}
                onMouseEnter={() => setHoveredId(seg.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer"
                style={{
                  opacity: isDimmed ? 0.32 : 1,
                  transition:
                    "stroke-dasharray 520ms var(--ease-standard), stroke-width var(--duration-fast) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)",
                }}
              />
            );
          })}
        </svg>

        {/* Dynamic Center Metric */}
        <div className="pointer-events-none absolute bottom-2 flex flex-col items-center text-center">
          <span
            className="tabular-nums font-bold tracking-[-0.02em]"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-xlarge-size)",
              lineHeight: "32px",
              fontFamily: "var(--typography-font-family-display)",
            }}
          >
            {activeSeg.pct}%
          </span>
          <span
            className="font-medium"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
              lineHeight: "15px",
            }}
          >
            {activeSeg.label}
          </span>
          {hoveredId && (
            <span
              className="mt-0.5 tabular-nums font-semibold animate-scale-in"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "11px",
              }}
            >
              ${activeSeg.spend.toLocaleString("en-US")}
            </span>
          )}
        </div>
      </div>

      {/* 2x2 Interactive Legend */}
      <div
        className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2.5"
        style={{ borderTop: "1px solid var(--semantic-border-default)" }}
      >
        {segments.map((seg) => {
          const isHovered = hoveredId === seg.id;
          const isDimmed = hoveredId !== null && hoveredId !== seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onMouseEnter={() => setHoveredId(seg.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="flex items-center justify-between gap-2 rounded px-1 py-0.5 cursor-pointer"
              style={{
                opacity: isDimmed ? 0.42 : 1,
                backgroundColor: isHovered
                  ? "var(--semantic-surface-control)"
                  : "transparent",
                transition: "all var(--duration-fast) var(--ease-standard)",
              }}
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: seg.colorVar }}
                />
                <span
                  className="truncate"
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {seg.label}
                </span>
              </span>
              <span
                className="shrink-0 tabular-nums font-semibold"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                ${seg.spend.toLocaleString("en-US")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
