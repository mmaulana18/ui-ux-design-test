"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STEPS_WEEKS } from "@/data/medicalData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

export function StepsCard() {
  const [weekIdx, setWeekIdx] = useState(1); // "29 Jun - 5 Jul"
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const week = STEPS_WEEKS[weekIdx];

  const handlePrev = () => setWeekIdx((i) => Math.max(0, i - 1));
  const handleNext = () => setWeekIdx((i) => Math.min(STEPS_WEEKS.length - 1, i + 1));

  return (
    <section className="surface-card animate-enter stagger-2 flex flex-col justify-between p-4 min-h-[300px]">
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
            Steps
          </h2>
          <div className="flex items-baseline gap-1.5">
            <span
              className="font-bold tabular-nums tracking-[-0.02em]"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-xlarge-size)",
                lineHeight: "var(--typography-heading-xlarge-line-height)",
                fontFamily: "var(--typography-font-family-display)",
              }}
            >
              <AnimatedNumber
                value={week.totalSteps}
                formatter={(n) => Math.round(n).toLocaleString("en-US")}
              />
            </span>
            <span
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              total steps
            </span>
          </div>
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
            onClick={handlePrev}
            disabled={weekIdx === 0}
            aria-label="Previous steps week"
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
            onClick={handleNext}
            disabled={weekIdx === STEPS_WEEKS.length - 1}
            aria-label="Next steps week"
            className="tactile-btn flex h-5 w-5 items-center justify-center rounded cursor-pointer disabled:opacity-35 hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-control)" }}
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* 7-Day Bar Chart */}
      <div className="relative mt-4 flex h-[196px] items-end gap-2">
        {week.days.map((item, idx) => {
          const isHovered = hoveredDay === idx;
          const isDimmed = hoveredDay !== null && !isHovered;
          const targetPct = Math.round((item.steps / week.dailyTarget) * 100);
          return (
            <div
              key={item.day}
              onMouseEnter={() => setHoveredDay(idx)}
              onMouseLeave={() => setHoveredDay(null)}
              className="relative flex h-full flex-1 flex-col items-center gap-2 cursor-pointer"
            >
              {/* Floating Tooltip */}
              {isHovered && (
                <div
                  className="animate-scale-in pointer-events-none absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap px-2.5 py-1.5"
                  style={{
                    backgroundColor: "var(--semantic-surface-inverse)",
                    color: "var(--semantic-text-inverse)",
                    borderRadius: "var(--primitive-radius-control)",
                    boxShadow: "var(--shadow-popover)",
                    fontSize: "11px",
                    lineHeight: "14px",
                  }}
                >
                  <div className="font-semibold tabular-nums">
                    {item.day}: {item.steps.toLocaleString("en-US")} steps
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.72)", fontSize: "10px" }}>
                    {targetPct}% of {week.dailyTarget.toLocaleString("en-US")} target
                  </div>
                </div>
              )}

              {/* Bar Track */}
              <div
                className="flex w-full flex-1 items-end overflow-hidden"
                style={{
                  backgroundColor: "var(--semantic-surface-control)",
                  borderRadius: "var(--primitive-radius-dialog)",
                }}
              >
                <div
                  className="w-full"
                  style={{
                    height: `${item.pct}%`,
                    backgroundColor: isHovered
                      ? "var(--primitive-color-teal-base)"
                      : "var(--primitive-color-teal-bright)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    opacity: isDimmed ? 0.5 : 1,
                    transition:
                      "height var(--duration-slow) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard)",
                  }}
                />
              </div>

              <span
                className="font-medium transition-colors"
                style={{
                  color: isHovered
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-muted)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                  lineHeight: "14px",
                }}
              >
                {item.day}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
