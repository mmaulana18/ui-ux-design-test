"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SLEEP_WEEKS } from "@/data/medicalData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export function SleepScoreCard() {
  const [weekIdx, setWeekIdx] = useState(1); // "29 Jun - 5 Jul"
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const week = SLEEP_WEEKS[weekIdx];
  const activeSeg = week.segments.find((s) => s.id === hoveredId) ?? null;

  // Build 3-segment semi-circle arc geometry (from 180deg left to 360deg right with 10deg gaps)
  const totalMax = week.segments.reduce((acc, s) => acc + s.maxScore, 0);
  const gapDeg = 10;
  const usableDeg = 180 - gapDeg * (week.segments.length - 1);
  let cursor = 180;
  const arcSpecs = week.segments.map((seg) => {
    const span = (seg.maxScore / totalMax) * usableDeg;
    const start = cursor;
    const end = cursor + span;
    cursor = end + gapDeg;
    return { seg, d: describeArc(96, 98, 76, start, end) };
  });

  return (
    <section className="surface-card animate-enter stagger-3 flex flex-col justify-between p-4 min-h-[300px]">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h2
            className="m-0 font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
              lineHeight: "var(--typography-text-single-line-default-line-height)",
            }}
          >
            Sleep score
          </h2>
          <span
            className="font-bold tracking-[-0.015em]"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-large-size)",
              lineHeight: "var(--typography-heading-large-line-height)",
              fontFamily: "var(--typography-font-family-display)",
            }}
          >
            {week.rating}
          </span>
        </div>

        {/* Date Nav Pill */}
        <div
          className="flex shrink-0 items-center gap-1 px-1.5"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <button
            type="button"
            onClick={() => setWeekIdx((i) => Math.max(0, i - 1))}
            disabled={weekIdx === 0}
            aria-label="Previous sleep week"
            className="tactile-btn flex h-5 w-5 items-center justify-center rounded cursor-pointer disabled:opacity-35 hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-control)" }}
          >
            <ChevronLeft size={12} />
          </button>
          <span
            className="px-1 font-medium tabular-nums whitespace-nowrap"
            style={{
              color: "var(--semantic-text-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {week.label}
          </span>
          <button
            type="button"
            onClick={() => setWeekIdx((i) => Math.min(SLEEP_WEEKS.length - 1, i + 1))}
            disabled={weekIdx === SLEEP_WEEKS.length - 1}
            aria-label="Next sleep week"
            className="tactile-btn flex h-5 w-5 items-center justify-center rounded cursor-pointer disabled:opacity-35 hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-control)" }}
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* Semi-Circle 3-Segment Gauge */}
      <div className="relative mx-auto my-1 flex w-full max-w-[200px] items-center justify-center">
        <svg viewBox="0 0 192 108" className="w-[192px] h-[108px] overflow-visible">
          {arcSpecs.map(({ seg, d }) => {
            const isActive = hoveredId === seg.id;
            const isDimmed = hoveredId !== null && !isActive;
            return (
              <path
                key={seg.id}
                d={d}
                fill="none"
                stroke={seg.colorVar}
                strokeWidth={isActive ? 15 : 12}
                strokeLinecap="round"
                opacity={isDimmed ? 0.35 : 1}
                className="cursor-pointer"
                style={{
                  transition:
                    "stroke-width var(--duration-fast) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)",
                }}
                onMouseEnter={() => setHoveredId(seg.id)}
                onMouseLeave={() => setHoveredId(null)}
              />
            );
          })}
        </svg>

        {/* Center Dynamic Readout */}
        <div className="pointer-events-none absolute bottom-1.5 flex flex-col items-center text-center">
          <span
            className="font-bold tabular-nums tracking-[-0.02em]"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: activeSeg
                ? "var(--typography-heading-default-size)"
                : "var(--typography-heading-xlarge-size)",
              lineHeight: activeSeg ? "26px" : "32px",
              fontFamily: "var(--typography-font-family-display)",
            }}
          >
            {activeSeg ? (
              `${activeSeg.score}/${activeSeg.maxScore}`
            ) : (
              <AnimatedNumber
                value={week.totalScore}
                formatter={(n) => `${Math.round(n)}`}
              />
            )}
          </span>
          {activeSeg && (
            <span
              className="text-[10px] font-medium"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              {activeSeg.label} · {activeSeg.detail}
            </span>
          )}
        </div>
      </div>

      {/* 3 Breakdown Rows */}
      <div className="flex flex-col gap-1.5">
        {week.segments.map((seg) => {
          const isActive = hoveredId === seg.id;
          return (
            <div
              key={seg.id}
              onMouseEnter={() => setHoveredId(seg.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="flex items-center justify-between gap-2 px-3 py-1.5 cursor-pointer transition-all"
              style={{
                backgroundColor: isActive
                  ? "var(--semantic-surface-control)"
                  : "var(--semantic-surface-canvas)",
                border: `1px solid ${
                  isActive
                    ? "var(--semantic-border-default)"
                    : "var(--semantic-border-subtle)"
                }`,
                borderRadius: "var(--primitive-radius-control)",
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: seg.dotColorVar }}
                />
                <span
                  className="truncate"
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {seg.label}: <strong style={{ color: "var(--semantic-text-primary)", fontWeight: 500 }}>{seg.detail}</strong>
                </span>
              </div>
              <span
                className="shrink-0 font-semibold tabular-nums"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                {seg.score}/{seg.maxScore}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
