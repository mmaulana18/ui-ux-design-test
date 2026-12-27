"use client";

import { useState } from "react";
import {
  CONTRIBUTIONS_BY_PERIOD,
  type HeatmapCell,
  type HomePeriod,
} from "@/data/homeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const PERIODS: HomePeriod[] = ["Weekly", "Monthly", "Yearly"];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--semantic-surface-control)",
  1: "var(--primitive-color-purple-light-2)",
  2: "var(--primitive-color-purple-light-1)",
  3: "var(--primitive-color-purple-bright)",
  4: "var(--primitive-color-purple-base)",
};

export function ContributionsCard() {
  const [period, setPeriod] = useState<HomePeriod>("Weekly");
  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);

  const data = CONTRIBUTIONS_BY_PERIOD[period];

  return (
    <section className="surface-card animate-enter stagger-4 flex flex-col justify-between gap-3 p-4">
      {/* Header */}
      <div className="flex flex-col gap-0.5">
        <span
          className="font-semibold"
          style={{
            color: "var(--semantic-text-strong)",
            fontSize: "var(--typography-text-single-line-default-size)",
          }}
        >
          Contributions this year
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
              value={data.total}
              formatter={(v) => Math.round(v).toLocaleString("en-US")}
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

      {/* 4 Mini Metrics */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {data.metrics.map((m) => (
          <div
            key={m.label}
            className="flex flex-col gap-0.5 px-2.5 py-2 transition-colors hover:border-[var(--primitive-color-gray-token-light-1)]"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-subtle)",
              borderRadius: "var(--primitive-radius-control)",
            }}
          >
            <span
              className="font-bold tabular-nums truncate"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-default-size)",
                lineHeight: "16px",
              }}
            >
              {m.value}
            </span>
            <span
              className="truncate"
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
                lineHeight: "14px",
              }}
            >
              {m.label}
            </span>
          </div>
        ))}
      </div>

      {/* Activity Subheader */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="font-semibold"
          style={{
            color: "var(--semantic-text-strong)",
            fontSize: "var(--typography-text-single-line-default-size)",
          }}
        >
          Activity
        </span>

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

      {/* 5x28 Heatmap Grid + Month Axis */}
      <div
        className="relative flex flex-col gap-2"
        onMouseLeave={() => setHoveredCell(null)}
      >
        {hoveredCell && (
          <div
            className="pointer-events-none absolute -top-9 z-20 -translate-x-1/2 whitespace-nowrap px-2.5 py-1.5"
            style={{
              left: `${Math.min(86, Math.max(14, ((hoveredCell.col + 0.5) / 28) * 100))}%`,
              backgroundColor: "var(--semantic-surface-inverse)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-popover)",
              fontSize: "11px",
              transition: "left var(--duration-fast) var(--ease-standard)",
            }}
          >
            <span className="font-semibold">{hoveredCell.dateLabel}</span>
            <span className="mx-1.5 opacity-60">·</span>
            <span className="tabular-nums font-semibold">
              {hoveredCell.count === 0
                ? "No contributions"
                : `${hoveredCell.count} contributions`}
            </span>
          </div>
        )}

        <div
          className="grid gap-1 sm:gap-1.5"
          style={{ gridTemplateColumns: "repeat(28, minmax(0, 1fr))" }}
          role="grid"
          aria-label="Yearly contribution heatmap"
        >
          {data.cells.map((cell) => {
            const isHovered =
              hoveredCell?.row === cell.row && hoveredCell?.col === cell.col;
            return (
              <button
                key={`${cell.row}-${cell.col}`}
                type="button"
                aria-label={`${cell.dateLabel}: ${cell.count} contributions`}
                onMouseEnter={() => setHoveredCell(cell)}
                onFocus={() => setHoveredCell(cell)}
                className="aspect-square w-full cursor-pointer border-0 p-0 outline-none"
                style={{
                  backgroundColor: LEVEL_COLORS[cell.level],
                  borderRadius: "var(--primitive-radius-control)",
                  transform: isHovered ? "scale(1.28)" : "scale(1)",
                  boxShadow: isHovered
                    ? "0 0 0 1.5px var(--semantic-brand-primary)"
                    : "none",
                  transition:
                    "background-color var(--duration-base) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)",
                }}
              />
            );
          })}
        </div>

        <div
          className="grid grid-cols-12 text-center tabular-nums"
          style={{
            color: "var(--semantic-text-muted)",
            fontSize: "var(--typography-text-single-line-small-size)",
          }}
        >
          {MONTHS.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
