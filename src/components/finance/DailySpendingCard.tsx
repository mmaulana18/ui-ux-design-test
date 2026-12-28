"use client";

import { useState } from "react";
import { PeriodSelect } from "@/components/finance/PeriodSelect";
import {
  DAILY_SPENDING_BY_PERIOD,
  type DailyPeriod,
  type DailySpendCell,
} from "@/data/financeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const PERIODS: DailyPeriod[] = [
  "Last 12 weeks",
  "Last 8 weeks",
  "Last 24 weeks",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEK_LABELS = [
  { col: 0, label: "W1" },
  { col: 2, label: "W3" },
  { col: 4, label: "W5" },
  { col: 6, label: "W7" },
  { col: 8, label: "W9" },
  { col: 10, label: "W11" },
];

const LEVEL_COLORS: Record<0 | 1 | 2 | 3, string> = {
  0: "var(--semantic-surface-control)",
  1: "var(--primitive-color-blue-light-2)",
  2: "var(--primitive-color-blue-light-1)",
  3: "var(--semantic-action-primary)",
};

export function DailySpendingCard() {
  const [period, setPeriod] = useState<DailyPeriod>("Last 12 weeks");
  const [hovered, setHovered] = useState<DailySpendCell | null>(null);

  const data = DAILY_SPENDING_BY_PERIOD[period];

  return (
    <article className="surface-card animate-enter stagger-5 flex flex-col justify-between gap-3 p-4">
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
            Daily spending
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
                backgroundColor: "var(--semantic-status-positive-subtle)",
                color: "var(--semantic-status-positive-text)",
                borderRadius: "var(--primitive-radius-token)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              {data.delta}
            </span>
          </div>
        </div>

        <PeriodSelect
          ariaLabel="Daily spending period"
          value={period}
          options={PERIODS}
          onChange={setPeriod}
        />
      </div>

      {/* 7x12 Heatmap Grid */}
      <div
        className="relative flex flex-1 flex-col justify-center gap-1.5"
        onMouseLeave={() => setHovered(null)}
      >
        <div className="grid grid-cols-[28px_1fr] items-center gap-2">
          {/* Day Labels */}
          <div className="flex flex-col gap-[5px]">
            {DAYS.map((day) => (
              <span
                key={day}
                className="flex h-[18px] items-center text-[10px] font-medium"
                style={{ color: "var(--semantic-text-muted)" }}
              >
                {day}
              </span>
            ))}
          </div>

          {/* 7 Rows x 12 Cols */}
          <div className="grid grid-cols-12 gap-[5px]">
            {data.cells.map((cell) => {
              const isActive =
                hovered?.row === cell.row && hovered?.col === cell.col;
              return (
                <button
                  key={`${cell.row}-${cell.col}`}
                  type="button"
                  aria-label={`${cell.day} ${cell.week}: $${cell.amount}`}
                  onMouseEnter={() => setHovered(cell)}
                  onFocus={() => setHovered(cell)}
                  className="h-[18px] w-full cursor-pointer transition-transform duration-150"
                  style={{
                    backgroundColor: LEVEL_COLORS[cell.level],
                    borderRadius: "var(--primitive-radius-control)",
                    transform: isActive ? "scale(1.18)" : "scale(1)",
                    boxShadow: isActive
                      ? "0 0 0 2px var(--semantic-brand-primary)"
                      : "none",
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Week X-Axis */}
        <div className="grid grid-cols-[28px_1fr] gap-2">
          <span />
          <div className="grid grid-cols-12 gap-[5px]">
            {Array.from({ length: 12 }).map((_, col) => {
              const label = WEEK_LABELS.find((w) => w.col === col)?.label;
              return (
                <span
                  key={col}
                  className="text-center text-[10px]"
                  style={{ color: "var(--semantic-text-muted)" }}
                >
                  {label ?? ""}
                </span>
              );
            })}
          </div>
        </div>

        {/* Floating Tooltip */}
        {hovered && (
          <div
            className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1 px-2.5 py-1 text-[11px] font-medium tabular-nums"
            style={{
              backgroundColor: "var(--semantic-surface-inverse)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-popover)",
              whiteSpace: "nowrap",
            }}
          >
            {hovered.day} · {hovered.week} ·{" "}
            <strong className="font-bold">${hovered.amount}</strong> spent
          </div>
        )}
      </div>

      {/* Footer Scale Legend */}
      <div
        className="flex items-center justify-end gap-1.5 text-[11px]"
        style={{ color: "var(--semantic-text-muted)" }}
      >
        <span>Less</span>
        {([0, 1, 2, 3] as const).map((lvl) => (
          <span
            key={lvl}
            className="h-3 w-3"
            style={{
              backgroundColor: LEVEL_COLORS[lvl],
              borderRadius: "var(--primitive-radius-control)",
            }}
          />
        ))}
        <span>More</span>
      </div>
    </article>
  );
}
