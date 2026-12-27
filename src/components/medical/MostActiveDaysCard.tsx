"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ACTIVE_MONTHS, type CalendarDayActivity } from "@/data/medicalData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

function miniArc(r: number, pct: number) {
  const c = 2 * Math.PI * r;
  return { c, offset: c * (1 - pct) };
}

export function MostActiveDaysCard() {
  const [monthIdx, setMonthIdx] = useState(1); // December
  const [hoveredDay, setHoveredDay] = useState<CalendarDayActivity | null>(null);

  const month = ACTIVE_MONTHS[monthIdx];

  return (
    <section className="surface-card animate-enter stagger-4 relative flex flex-col justify-between p-4 min-h-[310px]">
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
            Most active days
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
                value={month.totalSteps}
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

        {/* Month Nav Pill */}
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
            onClick={() => setMonthIdx((i) => Math.max(0, i - 1))}
            disabled={monthIdx === 0}
            aria-label="Previous month"
            className="tactile-btn flex h-5 w-5 items-center justify-center rounded cursor-pointer disabled:opacity-35 hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-control)" }}
          >
            <ChevronLeft size={12} />
          </button>
          <span
            className="min-w-[60px] text-center font-medium whitespace-nowrap"
            style={{
              color: "var(--semantic-text-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {month.label}
          </span>
          <button
            type="button"
            onClick={() => setMonthIdx((i) => Math.min(ACTIVE_MONTHS.length - 1, i + 1))}
            disabled={monthIdx === ACTIVE_MONTHS.length - 1}
            aria-label="Next month"
            className="tactile-btn flex h-5 w-5 items-center justify-center rounded cursor-pointer disabled:opacity-35 hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-control)" }}
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* 3x7 Calendar Grid (Days 15..31) */}
      <div className="mt-3 grid grid-cols-7 gap-y-2.5 gap-x-1">
        {month.days.map((d) => {
          const isHovered = hoveredDay?.day === d.day;
          const r1 = miniArc(8.2, d.movePct);
          const r2 = miniArc(5.6, d.exercisePct);
          const r3 = miniArc(3.0, d.runningPct);
          return (
            <div
              key={d.day}
              onMouseEnter={() => setHoveredDay(d)}
              onMouseLeave={() => setHoveredDay(null)}
              className="relative flex flex-col items-center gap-1 py-1 cursor-pointer transition-all"
              style={{
                borderRadius: "var(--primitive-radius-dialog)",
                backgroundColor: isHovered
                  ? "var(--semantic-surface-canvas)"
                  : "transparent",
                boxShadow: isHovered ? "0 0 0 1px var(--semantic-border-default)" : "none",
              }}
            >
              <span
                className="font-medium tabular-nums"
                style={{
                  color: isHovered
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                  lineHeight: "14px",
                }}
              >
                {d.day}
              </span>

              <svg
                width="22"
                height="22"
                viewBox="0 0 20 20"
                className="-rotate-90"
                style={{
                  transform: isHovered ? "rotate(-90deg) scale(1.12)" : "rotate(-90deg)",
                  transition: "transform var(--duration-fast) var(--ease-standard)",
                }}
              >
                <circle
                  cx="10"
                  cy="10"
                  r="8.2"
                  fill="none"
                  stroke="var(--primitive-color-pink-light-1)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray={r1.c}
                  strokeDashoffset={r1.offset}
                />
                <circle
                  cx="10"
                  cy="10"
                  r="5.6"
                  fill="none"
                  stroke="var(--primitive-color-green-light-1)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray={r2.c}
                  strokeDashoffset={r2.offset}
                />
                <circle
                  cx="10"
                  cy="10"
                  r="3.0"
                  fill="none"
                  stroke="var(--primitive-color-cyan-light-1)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray={r3.c}
                  strokeDashoffset={r3.offset}
                />
              </svg>

              {/* Hover Popover */}
              {isHovered && (
                <div
                  className="animate-scale-in pointer-events-none absolute -top-[82px] left-1/2 z-30 w-[156px] -translate-x-1/2 p-2"
                  style={{
                    backgroundColor: "var(--semantic-surface-inverse)",
                    color: "var(--semantic-text-inverse)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    boxShadow: "var(--shadow-popover)",
                    fontSize: "11px",
                    lineHeight: "15px",
                  }}
                >
                  <div className="mb-1 flex items-center justify-between font-semibold">
                    <span>
                      {month.label} {d.day}
                    </span>
                    <span className="tabular-nums" style={{ color: "rgba(255,255,255,0.75)" }}>
                      {d.steps.toLocaleString()} stp
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 text-[10px]">
                    <div className="flex justify-between">
                      <span style={{ color: "var(--primitive-color-pink-light-1)" }}>Move</span>
                      <span className="tabular-nums">{d.moveKcal} kcal</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: "var(--primitive-color-green-light-1)" }}>Exercise</span>
                      <span className="tabular-nums">{d.exerciseMin} min</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: "var(--primitive-color-cyan-light-1)" }}>Running</span>
                      <span className="tabular-nums">{d.runningKm} km</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
