"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronUp, ChevronDown, Plus } from "lucide-react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import {
  AI_CREDITS_BY_MEMBER,
  AI_CREDITS_BY_MODEL,
  type AiCreditItem,
} from "@/data/billingData";

interface UsageAndCreditsRowProps {
  usedCredits: number;
  quotaCredits: number;
  onBuyCredits: () => void;
}

const TOTAL_TICKS = 48;

export function UsageAndCreditsRow({
  usedCredits,
  quotaCredits,
  onBuyCredits,
}: UsageAndCreditsRowProps) {
  const [creditView, setCreditView] = useState<"model" | "member">("model");
  const [hoveredTick, setHoveredTick] = useState<number | null>(null);
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(true);
  const [barsReady, setBarsReady] = useState(false);

  useEffect(() => {
    setBarsReady(false);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setBarsReady(true));
    });
    return () => cancelAnimationFrame(id);
  }, [creditView, expanded]);

  const usagePercent = Math.min(100, Math.round((usedCredits / quotaCredits) * 100));
  const filledTicks = Math.max(
    1,
    Math.min(TOTAL_TICKS, Math.round((usedCredits / quotaCredits) * TOTAL_TICKS))
  );

  const items: AiCreditItem[] = useMemo(() => {
    const base =
      creditView === "model" ? AI_CREDITS_BY_MODEL : AI_CREDITS_BY_MEMBER;
    return expanded ? base : base.slice(0, 4);
  }, [creditView, expanded]);

  const maxCredits = useMemo(
    () => Math.max(...items.map((i) => i.credits), 1),
    [items]
  );

  const tickMetadata = (idx: number) => {
    const pct = Math.round(((idx + 1) / TOTAL_TICKS) * 100);
    const dayNum = Math.max(1, Math.min(30, Math.round(((idx + 1) / TOTAL_TICKS) * 30)));
    const cumulative = Math.round(((idx + 1) / TOTAL_TICKS) * quotaCredits);
    const isUsed = idx < filledTicks;
    return {
      dayLabel: `Cycle day ${dayNum}`,
      pct,
      cumulative,
      isUsed,
    };
  };

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Usage this cycle Card */}
      <div className="surface-card animate-enter stagger-2 flex flex-col justify-between p-4 lg:col-span-5">
        <div className="flex flex-col gap-3">
          <span
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-default-size)",
              fontWeight: "var(--typography-font-weight-medium)",
            }}
          >
            Usage this cycle
          </span>

          <div className="flex flex-wrap items-baseline gap-2">
            <span
              className="tabular-nums tracking-[-0.02em]"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-xlarge-size)",
                lineHeight: "var(--typography-heading-xlarge-line-height)",
                fontWeight: "var(--typography-font-weight-bold)",
              }}
            >
              <AnimatedNumber
                value={usedCredits}
                formatter={(v) => Math.round(v).toLocaleString("en-US")}
              />
            </span>
            <span
              className="tabular-nums"
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            >
              of{" "}
              <AnimatedNumber
                value={quotaCredits}
                formatter={(v) => Math.round(v).toLocaleString("en-US")}
              />{" "}
              credits
            </span>
          </div>

          {/* Interactive 48-Tick Segmented Meter */}
          <div className="relative pt-2 pb-1">
            {hoveredTick !== null && (() => {
              const info = tickMetadata(hoveredTick);
              const leftPct = ((hoveredTick + 0.5) / TOTAL_TICKS) * 100;
              return (
                <div
                  className="pointer-events-none absolute -top-9 z-20 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 animate-scale-in"
                  style={{
                    left: `${Math.min(86, Math.max(14, leftPct))}%`,
                    backgroundColor: "var(--semantic-surface-inverse)",
                    color: "var(--semantic-text-inverse)",
                    borderRadius: "var(--primitive-radius-control)",
                    fontSize: "11px",
                    boxShadow: "var(--shadow-popover)",
                  }}
                >
                  <span className="font-semibold">{info.dayLabel}</span> ·{" "}
                  <span className="tabular-nums">{info.pct}%</span> (
                  {info.cumulative.toLocaleString("en-US")} cr) ·{" "}
                  <span
                    style={{
                      color: info.isUsed
                        ? "var(--primitive-color-purple-light-1)"
                        : "var(--primitive-color-gray-token-light-1)",
                    }}
                  >
                    {info.isUsed ? "Used" : "Available"}
                  </span>
                </div>
              );
            })()}

            <div
              className="flex w-full items-center gap-[3px]"
              role="meter"
              aria-label="AI credits used this cycle"
              aria-valuemin={0}
              aria-valuemax={quotaCredits}
              aria-valuenow={usedCredits}
              onMouseLeave={() => setHoveredTick(null)}
            >
              {Array.from({ length: TOTAL_TICKS }).map((_, idx) => {
                const isFilled = idx < filledTicks;
                const isHovered = hoveredTick === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Tick ${idx + 1} of ${TOTAL_TICKS}`}
                    onMouseEnter={() => setHoveredTick(idx)}
                    onFocus={() => setHoveredTick(idx)}
                    onBlur={() => setHoveredTick(null)}
                    className="flex-1 cursor-pointer border-0 p-0 transition-all"
                    style={{
                      height: isHovered ? "24px" : "20px",
                      borderRadius: "2px",
                      backgroundColor: isFilled
                        ? isHovered
                          ? "var(--semantic-brand-bright)"
                          : "var(--semantic-brand-primary)"
                        : isHovered
                        ? "var(--primitive-color-gray-token-light-1)"
                        : "var(--semantic-surface-control-hover)",
                      transitionDuration: "var(--duration-base)",
                      transitionTimingFunction: "var(--ease-standard)",
                      transitionDelay: `${Math.min(idx * 6, 180)}ms`,
                    }}
                  />
                );
              })}
            </div>
          </div>

          <p
            className="m-0"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
              lineHeight: "var(--typography-text-paragraph-small-line-height)",
            }}
          >
            <strong
              className="tabular-nums font-semibold"
              style={{ color: "var(--semantic-text-strong)" }}
            >
              {usagePercent}%
            </strong>{" "}
            used since 14 Nov. Credits reset on 14 Dec 2026.
          </p>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onBuyCredits}
            className="tactile-btn flex w-full items-center justify-center gap-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{
              height: "var(--primitive-control-height-lg)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            <Plus size={14} strokeWidth={2} />
            <span>Buy credits</span>
          </button>
        </div>
      </div>

      {/* Right: AI CREDITS Breakdown Card */}
      <div className="surface-card animate-enter stagger-3 flex flex-col justify-between p-4 lg:col-span-7">
        <div className="flex flex-col gap-3">
          {/* Header with Sub-Tabs & All-Caps Label */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex items-center gap-4"
              style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
            >
              {[
                { id: "model" as const, label: "By model" },
                { id: "member" as const, label: "By member" },
              ].map((t) => {
                const active = creditView === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCreditView(t.id)}
                    className="tactile-btn relative pb-2 cursor-pointer"
                    style={{
                      color: active
                        ? "var(--semantic-brand-primary)"
                        : "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                      fontWeight: active
                        ? "var(--typography-font-weight-semibold)"
                        : "var(--typography-font-weight-medium)",
                    }}
                  >
                    {t.label}
                    <span
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] transition-transform"
                      style={{
                        backgroundColor: active
                          ? "var(--semantic-brand-primary)"
                          : "transparent",
                        transform: active ? "scaleX(1)" : "scaleX(0)",
                        transitionDuration: "var(--duration-fast)",
                      }}
                    />
                  </button>
                );
              })}
            </div>

            <span
              className="uppercase tracking-[0.05em]"
              style={{
                color: "var(--semantic-text-muted)",
                fontSize: "var(--typography-heading-all-caps-xsmall-size)",
                fontWeight: "var(--typography-font-weight-semibold)",
              }}
            >
              AI CREDITS
            </span>
          </div>

          {/* Horizontal Bar Rows */}
          <div className="flex flex-col gap-2">
            {items.map((item, index) => {
              const pctOfMax = Math.max(8, Math.round((item.credits / maxCredits) * 100));
              const sharePct = ((item.credits / usedCredits) * 100).toFixed(1);
              const isHovered = hoveredBar === item.id;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredBar(item.id)}
                  onMouseLeave={() => setHoveredBar(null)}
                  className="group relative flex items-center justify-between overflow-hidden px-3 transition-colors"
                  style={{
                    height: "34px",
                    borderRadius: "var(--primitive-radius-control)",
                    backgroundColor: isHovered
                      ? "var(--semantic-surface-canvas)"
                      : "transparent",
                  }}
                >
                  {/* Animated progress bar track behind label */}
                  <div
                    className="pointer-events-none absolute top-0 bottom-0 left-0 transition-all"
                    style={{
                      width: barsReady ? `${Math.min(86, pctOfMax * 0.86)}%` : "0%",
                      backgroundColor: isHovered
                        ? "var(--primitive-color-purple-light-2)"
                        : "var(--semantic-surface-linked-record)",
                      borderRadius: "var(--primitive-radius-control)",
                      transitionDuration: "var(--duration-slow)",
                      transitionTimingFunction: "var(--ease-standard)",
                      transitionDelay: `${index * 35}ms`,
                    }}
                  />

                  <div className="relative z-10 flex items-center gap-2 min-w-0">
                    {item.initials && (
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center font-semibold"
                        style={{
                          borderRadius: "var(--primitive-radius-full)",
                          backgroundColor: "var(--semantic-surface-canvas)",
                          border: "1px solid var(--semantic-border-default)",
                          color: "var(--semantic-brand-ink)",
                          fontSize: "10px",
                        }}
                      >
                        {item.initials}
                      </span>
                    )}
                    <span
                      className="truncate"
                      style={{
                        color: "var(--semantic-text-strong)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                        fontWeight: "var(--typography-font-weight-medium)",
                      }}
                    >
                      {item.name}
                    </span>
                    {item.role && (
                      <span
                        className="hidden sm:inline truncate"
                        style={{
                          color: "var(--semantic-text-secondary)",
                          fontSize: "var(--typography-text-single-line-small-size)",
                        }}
                      >
                        · {item.role}
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 flex items-center gap-2 shrink-0">
                    {isHovered && (
                      <span
                        className="tabular-nums animate-scale-in"
                        style={{
                          color: "var(--semantic-text-secondary)",
                          fontSize: "11px",
                        }}
                      >
                        {sharePct}%
                      </span>
                    )}
                    <span
                      className="tabular-nums"
                      style={{
                        color: "var(--semantic-text-strong)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                        fontWeight: "var(--typography-font-weight-semibold)",
                      }}
                    >
                      {item.credits.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Collapse Toggle */}
        <div
          className="mt-3 flex justify-center pt-2"
          style={{ borderTop: "1px solid var(--semantic-border-subtle)" }}
        >
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? "Show compact breakdown" : "Show all items"}
            title={expanded ? "Show top 4" : "Show all 6"}
            className="tactile-btn flex h-6 w-10 items-center justify-center rounded-[4px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}
