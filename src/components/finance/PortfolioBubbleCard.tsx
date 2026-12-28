"use client";

import { useState } from "react";
import { PeriodSelect } from "@/components/finance/PeriodSelect";
import {
  PORTFOLIO_BY_PERIOD,
  type PortfolioBubble,
  type PortfolioPeriod,
} from "@/data/financeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const PERIODS: PortfolioPeriod[] = ["Year to date", "1Y", "All time"];
const Y_TICKS = [0, 5, 10, 15];
const X_TICKS = [0, 20, 40, 60, 80];

const GROUP_STYLE: Record<
  PortfolioBubble["group"],
  { fill: string; stroke: string; dot: string }
> = {
  Stocks: {
    fill: "var(--primitive-color-green-light-1)",
    stroke: "var(--primitive-color-green-bright)",
    dot: "var(--primitive-color-green-bright)",
  },
  Funds: {
    fill: "var(--primitive-color-blue-light-1)",
    stroke: "var(--semantic-action-primary)",
    dot: "var(--semantic-action-primary)",
  },
  Crypto: {
    fill: "var(--primitive-color-purple-light-1)",
    stroke: "var(--primitive-color-purple-bright)",
    dot: "var(--primitive-color-purple-bright)",
  },
};

const SVG_W = 360;
const SVG_H = 196;
const PAD_L = 36;
const PAD_R = 14;
const PAD_T = 14;
const PAD_B = 34;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

export function PortfolioBubbleCard() {
  const [period, setPeriod] = useState<PortfolioPeriod>("Year to date");
  const [hoveredBubble, setHoveredBubble] = useState<PortfolioBubble | null>(
    null
  );
  const [activeGroup, setActiveGroup] = useState<
    PortfolioBubble["group"] | null
  >(null);

  const data = PORTFOLIO_BY_PERIOD[period];

  const toX = (risk: number) => PAD_L + (risk / 80) * PLOT_W;
  const toY = (ret: number) => PAD_T + PLOT_H - (ret / 15) * PLOT_H;

  return (
    <article className="surface-card animate-enter stagger-4 flex flex-col justify-between gap-3 p-4">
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
            Portfolio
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
                value={data.headlinePct}
                formatter={(v) => `${Math.round(v)}%`}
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
          ariaLabel="Portfolio period"
          value={period}
          options={PERIODS}
          onChange={setPeriod}
        />
      </div>

      {/* Scatter / Bubble Plot */}
      <div
        className="relative flex-1"
        onMouseLeave={() => setHoveredBubble(null)}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-[192px] w-full select-none"
          role="img"
          aria-label="Portfolio return versus risk score scatter bubble plot"
        >
          {/* Horizontal gridlines + Y ticks */}
          {Y_TICKS.map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={SVG_W - PAD_R}
                  y2={y}
                  stroke="var(--semantic-border-subtle)"
                  strokeWidth={1}
                />
                <text
                  x={PAD_L - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--semantic-text-muted)"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Y axis label */}
          <text
            x={10}
            y={PAD_T + PLOT_H / 2}
            textAnchor="middle"
            fontSize="10"
            fill="var(--semantic-text-secondary)"
            transform={`rotate(-90 10 ${PAD_T + PLOT_H / 2})`}
          >
            Return
          </text>

          {/* X ticks */}
          {X_TICKS.map((tick) => {
            const x = toX(tick);
            return (
              <text
                key={tick}
                x={x}
                y={PAD_T + PLOT_H + 14}
                textAnchor="middle"
                fontSize="10"
                fill="var(--semantic-text-muted)"
              >
                {tick}
              </text>
            );
          })}

          {/* X axis label */}
          <text
            x={PAD_L + PLOT_W / 2}
            y={SVG_H - 4}
            textAnchor="middle"
            fontSize="10"
            fill="var(--semantic-text-secondary)"
          >
            Risk score
          </text>

          {/* Bubbles */}
          {data.bubbles.map((b) => {
            const cx = toX(b.risk);
            const cy = toY(b.returnPct);
            const style = GROUP_STYLE[b.group];
            const isHovered = hoveredBubble?.id === b.id;
            const matchesGroup = !activeGroup || activeGroup === b.group;
            const dimmed =
              !matchesGroup || (hoveredBubble !== null && !isHovered);

            return (
              <circle
                key={b.id}
                cx={cx}
                cy={cy}
                r={isHovered ? b.size + 3 : b.size}
                fill={style.fill}
                fillOpacity={dimmed ? 0.2 : 0.78}
                stroke={style.stroke}
                strokeWidth={isHovered ? 2.2 : 1.5}
                strokeOpacity={dimmed ? 0.25 : 1}
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredBubble(b)}
              />
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {hoveredBubble && (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full px-2.5 py-1.5"
            style={{
              left: `${Math.min(82, Math.max(20, (toX(hoveredBubble.risk) / SVG_W) * 100))}%`,
              top: `${Math.max(26, (toY(hoveredBubble.returnPct) / SVG_H) * 100 - 4)}%`,
              backgroundColor: "var(--semantic-surface-inverse)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-popover)",
              whiteSpace: "nowrap",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: GROUP_STYLE[hoveredBubble.group].dot }}
              />
              <span>{hoveredBubble.name}</span>
            </div>
            <div className="mt-0.5 text-[11px] opacity-85 tabular-nums">
              Return +{hoveredBubble.returnPct}% · Risk {hoveredBubble.risk} ·{" "}
              {hoveredBubble.allocation}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Filter Legend */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {data.legend.map((item) => {
          const isSelected = activeGroup === item.group;
          const isDimmed = activeGroup !== null && !isSelected;
          return (
            <button
              key={item.group}
              type="button"
              onClick={() =>
                setActiveGroup((prev) =>
                  prev === item.group ? null : item.group
                )
              }
              className="tactile-btn flex items-center gap-1.5 rounded-full px-2 py-0.5 cursor-pointer transition-all"
              style={{
                opacity: isDimmed ? 0.45 : 1,
                backgroundColor: isSelected
                  ? "var(--semantic-surface-control)"
                  : "transparent",
                color: isSelected
                  ? "var(--semantic-text-strong)"
                  : "var(--semantic-text-secondary)",
                fontSize: "11px",
                fontWeight: isSelected ? 600 : 500,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: GROUP_STYLE[item.group].dot }}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
