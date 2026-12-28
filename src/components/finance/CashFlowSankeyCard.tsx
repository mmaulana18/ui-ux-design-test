"use client";

import { useMemo, useState } from "react";
import { PeriodSelect } from "@/components/finance/PeriodSelect";
import {
  SANKEY_BY_PERIOD,
  type FinancePeriod,
  type SankeyFlow,
  type SankeySource,
} from "@/data/financeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const PERIODS: FinancePeriod[] = ["This month", "Last month", "This quarter"];

type HoverState =
  | { kind: "source"; id: SankeySource["id"] }
  | { kind: "target"; id: string }
  | { kind: "flow"; id: string }
  | null;

const VIEW_W = 1000;
const VIEW_H = 264;
const LEFT_X = 96;
const BAR_W = 7;
const RIGHT_X = 838;
const TOP_PAD = 12;
const INNER_H = 240;

export function CashFlowSankeyCard() {
  const [period, setPeriod] = useState<FinancePeriod>("This month");
  const [hover, setHover] = useState<HoverState>(null);

  const data = SANKEY_BY_PERIOD[period];

  const layout = useMemo(() => {
    const srcGap = 14;
    const totalSrcAmount = data.sources.reduce((s, d) => s + d.amount, 0);
    const availSrcH = INNER_H - srcGap * (data.sources.length - 1);

    let sy = TOP_PAD;
    const sourceRects = data.sources.map((src) => {
      const h = Math.max(18, (src.amount / totalSrcAmount) * availSrcH);
      const rect = { ...src, y: sy, h };
      sy += h + srcGap;
      return rect;
    });

    const tgtGap = 8;
    const totalTgtAmount = data.targets.reduce((s, d) => s + d.amount, 0);
    const availTgtH = INNER_H - tgtGap * (data.targets.length - 1);

    // Ensure readable minimum height for tiny slices, then normalize
    const rawHeights = data.targets.map((t) =>
      Math.max(12, (t.amount / totalTgtAmount) * availTgtH)
    );
    const rawSum = rawHeights.reduce((a, b) => a + b, 0);
    const scaleT = availTgtH / rawSum;

    let ty = TOP_PAD;
    const targetRects = data.targets.map((tgt, idx) => {
      const h = rawHeights[idx] * scaleT;
      const rect = { ...tgt, y: ty, h };
      ty += h + tgtGap;
      return rect;
    });

    const srcOffsets = new Map<string, number>();
    const tgtOffsets = new Map<string, number>();
    sourceRects.forEach((s) => srcOffsets.set(s.id, s.y));
    targetRects.forEach((t) => tgtOffsets.set(t.id, t.y));

    const srcMap = new Map(sourceRects.map((s) => [s.id, s]));
    const tgtMap = new Map(targetRects.map((t) => [t.id, t]));

    // Sum outgoing flows per source & incoming flows per target to fill 100% of bar heights cleanly
    const srcFlowSums = new Map<string, number>();
    const tgtFlowSums = new Map<string, number>();
    data.flows.forEach((f) => {
      srcFlowSums.set(f.source, (srcFlowSums.get(f.source) ?? 0) + f.amount);
      tgtFlowSums.set(f.target, (tgtFlowSums.get(f.target) ?? 0) + f.amount);
    });

    const ribbons = data.flows.map((flow) => {
      const sRect = srcMap.get(flow.source)!;
      const tRect = tgtMap.get(flow.target)!;
      const sTotal = srcFlowSums.get(flow.source) || 1;
      const tTotal = tgtFlowSums.get(flow.target) || 1;

      const sh = (flow.amount / sTotal) * sRect.h;
      const th = (flow.amount / tTotal) * tRect.h;

      const sy0 = srcOffsets.get(flow.source)!;
      const sy1 = sy0 + sh;
      srcOffsets.set(flow.source, sy1);

      const ty0 = tgtOffsets.get(flow.target)!;
      const ty1 = ty0 + th;
      tgtOffsets.set(flow.target, ty1);

      const x1 = LEFT_X + BAR_W;
      const x2 = RIGHT_X;
      const mx = (x1 + x2) / 2;

      const d = [
        `M ${x1} ${sy0.toFixed(2)}`,
        `C ${mx} ${sy0.toFixed(2)}, ${mx} ${ty0.toFixed(2)}, ${x2} ${ty0.toFixed(2)}`,
        `L ${x2} ${ty1.toFixed(2)}`,
        `C ${mx} ${ty1.toFixed(2)}, ${mx} ${sy1.toFixed(2)}, ${x1} ${sy1.toFixed(2)}`,
        "Z",
      ].join(" ");

      return {
        ...flow,
        d,
        color: sRect.ribbonColor,
        barColor: sRect.barColor,
        sourceLabel: sRect.label,
        targetLabel: tRect.label,
        midX: mx,
        midY: (sy0 + sy1 + ty0 + ty1) / 4,
      };
    });

    return { sourceRects, targetRects, ribbons };
  }, [data]);

  const isFlowActive = (flow: SankeyFlow) => {
    if (!hover) return true;
    if (hover.kind === "flow") return flow.id === hover.id;
    if (hover.kind === "source") return flow.source === hover.id;
    return flow.target === hover.id;
  };

  const isSourceActive = (id: SankeySource["id"]) => {
    if (!hover) return true;
    if (hover.kind === "source") return hover.id === id;
    if (hover.kind === "flow") {
      const f = data.flows.find((fl) => fl.id === hover.id);
      return f?.source === id;
    }
    return data.flows.some((fl) => fl.target === hover.id && fl.source === id);
  };

  const isTargetActive = (id: string) => {
    if (!hover) return true;
    if (hover.kind === "target") return hover.id === id;
    if (hover.kind === "flow") {
      const f = data.flows.find((fl) => fl.id === hover.id);
      return f?.target === id;
    }
    return data.flows.some((fl) => fl.source === hover.id && fl.target === id);
  };

  const tooltip = useMemo(() => {
    if (!hover) return null;
    if (hover.kind === "source") {
      const s = layout.sourceRects.find((x) => x.id === hover.id);
      if (!s) return null;
      const pct = ((s.amount / data.total) * 100).toFixed(1);
      return {
        title: s.label,
        value: `$${s.amount.toLocaleString("en-US")}`,
        sub: `${pct}% of total inflow`,
        dot: s.barColor,
        xPct: 18,
        yPct: Math.min(82, Math.max(18, ((s.y + s.h / 2) / VIEW_H) * 100)),
      };
    }
    if (hover.kind === "target") {
      const t = layout.targetRects.find((x) => x.id === hover.id);
      if (!t) return null;
      return {
        title: t.label,
        value: `$${t.amount.toLocaleString("en-US")}`,
        sub: `${t.pct}% of total allocation`,
        dot: "var(--semantic-brand-primary)",
        xPct: 76,
        yPct: Math.min(82, Math.max(18, ((t.y + t.h / 2) / VIEW_H) * 100)),
      };
    }
    const r = layout.ribbons.find((x) => x.id === hover.id);
    if (!r) return null;
    const pct = ((r.amount / data.total) * 100).toFixed(1);
    return {
      title: `${r.sourceLabel} → ${r.targetLabel}`,
      value: `$${r.amount.toLocaleString("en-US")}`,
      sub: `${pct}% of monthly cash flow`,
      dot: r.barColor,
      xPct: 50,
      yPct: Math.min(82, Math.max(18, (r.midY / VIEW_H) * 100)),
    };
  }, [hover, layout, data.total]);

  return (
    <section
      aria-label="Cash flow Sankey chart"
      className="surface-card animate-enter stagger-2 flex flex-col gap-3 p-4"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h2
            className="m-0 font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-small-size)",
              lineHeight: "var(--typography-heading-small-line-height)",
            }}
          >
            Cash flow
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

        {/* Period Select */}
        <PeriodSelect
          ariaLabel="Cash flow period"
          value={period}
          options={PERIODS}
          onChange={setPeriod}
        />
      </div>

      {/* Interactive SVG Sankey */}
      <div
        className="relative w-full overflow-x-auto"
        onMouseLeave={() => setHover(null)}
      >
        <div className="relative min-w-[640px]">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="h-[252px] w-full select-none"
            role="img"
            aria-label="Cash flow distribution from Salary, Freelance, and Dividends into 7 spending and savings categories"
          >
            {/* Flow Ribbons */}
            <g>
              {layout.ribbons.map((ribbon) => {
                const active = isFlowActive(ribbon);
                const isDirect =
                  hover?.kind === "flow" && hover.id === ribbon.id;
                const opacity = !hover
                  ? 0.42
                  : isDirect
                  ? 0.85
                  : active
                  ? 0.72
                  : 0.1;

                return (
                  <path
                    key={ribbon.id}
                    d={ribbon.d}
                    fill={ribbon.color}
                    fillOpacity={opacity}
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() =>
                      setHover({ kind: "flow", id: ribbon.id })
                    }
                  />
                );
              })}
            </g>

            {/* Left Source Bars & Labels */}
            <g>
              {layout.sourceRects.map((src) => {
                const active = isSourceActive(src.id);
                return (
                  <g
                    key={src.id}
                    className="cursor-pointer transition-opacity duration-200"
                    style={{ opacity: active ? 1 : 0.35 }}
                    onMouseEnter={() =>
                      setHover({ kind: "source", id: src.id })
                    }
                  >
                    <rect
                      x={LEFT_X}
                      y={src.y}
                      width={BAR_W}
                      height={src.h}
                      rx={3}
                      fill={src.barColor}
                    />
                    <text
                      x={LEFT_X - 10}
                      y={src.y + src.h / 2 + 4}
                      textAnchor="end"
                      fontSize="12"
                      fontWeight={
                        hover?.kind === "source" && hover.id === src.id
                          ? 600
                          : 500
                      }
                      fill="var(--semantic-text-primary)"
                    >
                      {src.label}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Right Target Bars & Labels */}
            <g>
              {layout.targetRects.map((tgt) => {
                const active = isTargetActive(tgt.id);
                const isDirect =
                  hover?.kind === "target" && hover.id === tgt.id;
                return (
                  <g
                    key={tgt.id}
                    className="cursor-pointer transition-opacity duration-200"
                    style={{ opacity: active ? 1 : 0.35 }}
                    onMouseEnter={() =>
                      setHover({ kind: "target", id: tgt.id })
                    }
                  >
                    <rect
                      x={RIGHT_X}
                      y={tgt.y}
                      width={BAR_W}
                      height={tgt.h}
                      rx={3}
                      fill={
                        isDirect
                          ? "var(--semantic-brand-primary)"
                          : "var(--semantic-text-strong)"
                      }
                    />
                    <text
                      x={RIGHT_X + BAR_W + 10}
                      y={tgt.y + tgt.h / 2 + 4}
                      textAnchor="start"
                      fontSize="12"
                      fontWeight={isDirect ? 600 : 500}
                      fill="var(--semantic-text-primary)"
                    >
                      {tgt.label}{" "}
                      <tspan
                        fill="var(--semantic-text-secondary)"
                        fontWeight={400}
                      >
                        · {tgt.pct}%
                      </tspan>
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Floating Tooltip */}
          {tooltip && (
            <div
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 px-3 py-2 transition-all duration-150"
              style={{
                left: `${tooltip.xPct}%`,
                top: `${tooltip.yPct}%`,
                backgroundColor: "var(--semantic-surface-inverse)",
                color: "var(--semantic-text-inverse)",
                borderRadius: "var(--primitive-radius-dialog)",
                boxShadow: "var(--shadow-popover)",
              }}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-medium opacity-85">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: tooltip.dot }}
                />
                <span>{tooltip.title}</span>
              </div>
              <div className="mt-0.5 text-[14px] font-bold tabular-nums">
                {tooltip.value}
              </div>
              <div className="text-[11px] opacity-75">{tooltip.sub}</div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Axis Labels */}
      <div
        className="flex items-center justify-between pt-1"
        style={{
          borderTop: "1px solid var(--semantic-border-subtle)",
          color: "var(--semantic-text-secondary)",
          fontSize: "var(--typography-text-single-line-small-size)",
          fontWeight: 500,
        }}
      >
        <span>Income</span>
        <span>Spending</span>
      </div>
    </section>
  );
}
