"use client";

import { useEffect, useState } from "react";
import { DAILY_ACTIVITY_RINGS } from "@/data/medicalData";

export function ActivityRingsCard() {
  const [hoveredRing, setHoveredRing] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  const activeItem = DAILY_ACTIVITY_RINGS.find((r) => r.id === hoveredRing) ?? null;

  return (
    <section className="surface-card animate-enter stagger-5 flex flex-col justify-between p-4 min-h-[310px]">
      <div className="flex flex-col gap-3">
        <h2
          className="m-0 font-semibold"
          style={{
            color: "var(--semantic-text-strong)",
            fontSize: "var(--typography-text-single-line-default-size)",
            lineHeight: "var(--typography-text-single-line-default-line-height)",
          }}
        >
          Activity for July 10, 2026
        </h2>

        {/* 3 Mini Stat Pills */}
        <div className="grid grid-cols-3 gap-2">
          {DAILY_ACTIVITY_RINGS.map((ring) => {
            const isActive = hoveredRing === ring.id;
            const isDimmed = hoveredRing !== null && !isActive;
            return (
              <div
                key={ring.id}
                onMouseEnter={() => setHoveredRing(ring.id)}
                onMouseLeave={() => setHoveredRing(null)}
                className="flex flex-col gap-1 p-2 cursor-pointer transition-all"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: `1px solid ${
                    isActive
                      ? ring.colorVar
                      : "var(--semantic-border-subtle)"
                  }`,
                  borderRadius: "var(--primitive-radius-control)",
                  opacity: isDimmed ? 0.55 : 1,
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: ring.colorVar }}
                  />
                  <span
                    className="truncate"
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                    }}
                  >
                    {ring.label}
                  </span>
                </div>
                <span
                  className="font-semibold tabular-nums truncate"
                  style={{
                    color: "var(--semantic-text-strong)",
                    fontSize: "var(--typography-text-single-line-default-size)",
                  }}
                >
                  {ring.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Large Concentric Rings */}
      <div className="relative flex flex-1 items-center justify-center pt-2">
        <svg
          width="156"
          height="156"
          viewBox="0 0 156 156"
          className="-rotate-90 overflow-visible"
        >
          {DAILY_ACTIVITY_RINGS.map((ring) => {
            const circumference = 2 * Math.PI * ring.radius;
            const targetOffset = circumference * (1 - (mounted ? ring.pct : 0));
            const isActive = hoveredRing === ring.id;
            const isDimmed = hoveredRing !== null && !isActive;

            return (
              <g
                key={ring.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredRing(ring.id)}
                onMouseLeave={() => setHoveredRing(null)}
                style={{
                  opacity: isDimmed ? 0.28 : 1,
                  transition: "opacity var(--duration-fast) var(--ease-standard)",
                }}
              >
                <circle
                  cx="78"
                  cy="78"
                  r={ring.radius}
                  fill="none"
                  stroke="var(--semantic-surface-control)"
                  strokeWidth={isActive ? 14 : 12}
                  style={{
                    transition: "stroke-width var(--duration-fast) var(--ease-standard)",
                  }}
                />
                <circle
                  cx="78"
                  cy="78"
                  r={ring.radius}
                  fill="none"
                  stroke={ring.colorVar}
                  strokeWidth={isActive ? 14 : 12}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={targetOffset}
                  style={{
                    transition:
                      "stroke-dashoffset 680ms var(--ease-standard), stroke-width var(--duration-fast) var(--ease-standard)",
                  }}
                />
              </g>
            );
          })}
        </svg>

        {activeItem && (
          <div
            className="animate-scale-in pointer-events-none absolute flex flex-col items-center justify-center rounded-full px-2 py-1 text-center"
            style={{
              backgroundColor: "rgba(255,255,255,0.92)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
            }}
          >
            <span
              className="text-[12px] font-bold tabular-nums"
              style={{ color: "var(--semantic-text-strong)" }}
            >
              {Math.round(activeItem.pct * 100)}%
            </span>
            <span
              className="text-[9px] font-medium"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              {activeItem.label}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
