"use client";

import { useState } from "react";
import { EARNED_SERIES, type HomePeriod } from "@/data/homeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const PERIODS: HomePeriod[] = ["Weekly", "Monthly", "Yearly"];
const MAX_VAL = 10000;
const Y_TICKS = ["$10K", "$5K", "$3K", "$0"];

export function EarnedSoFarCard() {
  const [period, setPeriod] = useState<HomePeriod>("Weekly");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = EARNED_SERIES[period];
  const hovered = hoveredIdx !== null ? series.data[hoveredIdx] : null;

  return (
    <section className="surface-card animate-enter stagger-2 flex flex-col justify-between gap-4 p-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span
            className="font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
            }}
          >
            Earned so far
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
                value={series.total}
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
              {series.delta}
            </span>
          </div>
        </div>

        {/* Segmented Period Tabs */}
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

      {/* 12-Month Track Bar Chart */}
      <div className="relative flex gap-2.5 pt-2">
        {/* Y-Axis */}
        <div
          className="flex h-[168px] w-7 shrink-0 flex-col justify-between text-right tabular-nums"
          style={{
            color: "var(--semantic-text-muted)",
            fontSize: "var(--typography-text-single-line-small-size)",
          }}
        >
          {Y_TICKS.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        {/* Bars */}
        <div
          className="relative grid flex-1 grid-cols-12 gap-1.5 sm:gap-2"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {/* Floating Tooltip */}
          {hovered && hoveredIdx !== null && (
            <div
              className="pointer-events-none absolute -top-9 z-20 -translate-x-1/2 whitespace-nowrap px-2.5 py-1.5"
              style={{
                left: `${((hoveredIdx + 0.5) / 12) * 100}%`,
                backgroundColor: "var(--semantic-surface-inverse)",
                color: "var(--semantic-text-inverse)",
                borderRadius: "var(--primitive-radius-dialog)",
                boxShadow: "var(--shadow-popover)",
                fontSize: "11px",
                transition: "left var(--duration-fast) var(--ease-standard)",
              }}
            >
              <span className="font-semibold">{hovered.month} 2026</span>
              <span className="mx-1.5 opacity-60">·</span>
              <span className="tabular-nums font-semibold">
                ${hovered.value.toLocaleString("en-US")}
              </span>
            </div>
          )}

          {series.data.map((pt, idx) => {
            const pct = Math.max(8, Math.min(98, (pt.value / MAX_VAL) * 100));
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && !isHovered;

            return (
              <div
                key={pt.month}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <div
                  className="relative flex h-[168px] w-full items-end overflow-hidden"
                  style={{
                    backgroundColor: isHovered
                      ? "var(--semantic-surface-control-hover)"
                      : "var(--semantic-surface-control)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    transition:
                      "background-color var(--duration-fast) var(--ease-standard)",
                  }}
                >
                  <div
                    className="w-full"
                    style={{
                      height: `${pct}%`,
                      backgroundColor: "var(--primitive-color-green-bright)",
                      borderTopLeftRadius: "var(--primitive-radius-dialog)",
                      borderTopRightRadius: "var(--primitive-radius-dialog)",
                      opacity: isDimmed ? 0.45 : 1,
                      filter: isHovered ? "brightness(1.06)" : "none",
                      transition:
                        "height var(--duration-slow) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)",
                    }}
                  />
                </div>
                <span
                  className="tabular-nums"
                  style={{
                    color: isHovered
                      ? "var(--semantic-text-strong)"
                      : "var(--semantic-text-muted)",
                    fontWeight: isHovered ? 600 : 400,
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {pt.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
