"use client";

import { useState } from "react";
import { PeriodSelect } from "@/components/finance/PeriodSelect";
import { SPENDING_BY_PERIOD, type FinancePeriod } from "@/data/financeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const PERIODS: FinancePeriod[] = ["This month", "Last month", "This quarter"];

const CENTER = 110;
const RADII = [94, 79, 64, 49, 34];

export function SpendingByCategoryCard() {
  const [period, setPeriod] = useState<FinancePeriod>("This month");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const data = SPENDING_BY_PERIOD[period];
  const activeRing = data.rings.find((r) => r.id === hoveredId) ?? null;

  return (
    <article className="surface-card animate-enter stagger-3 flex flex-col justify-between gap-3 p-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h2
            className="m-0 font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-small-size)",
              lineHeight: "var(--typography-heading-small-line-height)",
            }}
          >
            Spending by category
          </h2>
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
                value={data.total}
                formatter={(v) => `$${Math.round(v).toLocaleString("en-US")}`}
              />
            </span>
            <span
              className="inline-flex items-center px-2 py-0.5 font-semibold tabular-nums"
              style={{
                backgroundColor: "var(--semantic-status-critical-subtle)",
                color: "var(--semantic-status-critical-text)",
                borderRadius: "var(--primitive-radius-token)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              {data.delta}
            </span>
          </div>
        </div>

        <PeriodSelect
          ariaLabel="Spending by category period"
          value={period}
          options={PERIODS}
          onChange={setPeriod}
        />
      </div>

      {/* Concentric Rings SVG */}
      <div
        className="relative flex flex-1 items-center justify-center py-1"
        onMouseLeave={() => setHoveredId(null)}
      >
        <svg
          viewBox="0 0 220 220"
          className="h-[188px] w-[188px] select-none"
          role="img"
          aria-label="Concentric ring breakdown of monthly spending across 5 categories"
        >
          {data.rings.map((ring, idx) => {
            const r = RADII[idx];
            const circ = 2 * Math.PI * r;
            const dashOffset = circ * (1 - ring.pct / 100);
            const isActive = hoveredId === ring.id;
            const isDimmed = hoveredId !== null && !isActive;

            return (
              <g
                key={ring.id}
                className="cursor-pointer transition-opacity duration-200"
                style={{ opacity: isDimmed ? 0.28 : 1 }}
                onMouseEnter={() => setHoveredId(ring.id)}
              >
                {/* Background Track */}
                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r={r}
                  fill="none"
                  stroke="var(--semantic-surface-control)"
                  strokeWidth={9}
                />
                {/* Active Progress Arc */}
                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r={r}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth={isActive ? 11.5 : 9}
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={dashOffset}
                  transform={`rotate(-90 ${CENTER} ${CENTER})`}
                  style={{
                    transition:
                      "stroke-dashoffset 420ms var(--ease-standard), stroke-width 150ms var(--ease-standard)",
                  }}
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip on Hover */}
        {activeRing && (
          <div
            className="pointer-events-none absolute left-1/2 top-2 z-20 -translate-x-1/2 px-2.5 py-1.5 text-center"
            style={{
              backgroundColor: "var(--semantic-surface-inverse)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-popover)",
            }}
          >
            <div className="flex items-center justify-center gap-1.5 text-[11px] opacity-85">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeRing.color }}
              />
              <span>{activeRing.label}</span>
            </div>
            <div className="text-[13px] font-bold tabular-nums">
              ${activeRing.amount.toLocaleString("en-US")}{" "}
              <span className="font-normal opacity-75">
                ({Math.round((activeRing.amount / data.total) * 100)}%)
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Compact Interactive Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        {data.rings.map((ring) => {
          const isActive = hoveredId === ring.id;
          return (
            <button
              key={ring.id}
              type="button"
              onMouseEnter={() => setHoveredId(ring.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="flex items-center gap-1.5 cursor-pointer transition-opacity"
              style={{
                opacity: hoveredId && !isActive ? 0.4 : 1,
                color: isActive
                  ? "var(--semantic-text-strong)"
                  : "var(--semantic-text-secondary)",
                fontSize: "11px",
                fontWeight: isActive ? 600 : 500,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: ring.color }}
              />
              <span>{ring.label}</span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
