"use client";

import type { KpiItem } from "@/data/marketingData";
import { AnimatedNumber } from "./AnimatedNumber";

interface KpiRowProps {
  items: KpiItem[];
}

function formatKpi(item: KpiItem, val: number): string {
  switch (item.format) {
    case "currency":
      return `$${Math.round(val).toLocaleString("en-US")}`;
    case "compact":
      return `${val.toFixed(2)}M`;
    case "integer":
      return Math.round(val).toLocaleString("en-US");
    case "decimalCurrency":
      return `$${val.toFixed(2)}`;
  }
}

export function KpiRow({ items }: KpiRowProps) {
  return (
    <section
      aria-label="Key performance metrics"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
    >
      {items.map((item, idx) => (
        <div
          key={item.id}
          className={`surface-card animate-enter stagger-${idx + 1} flex flex-col justify-between gap-2 p-4`}
        >
          <span
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-default-size)",
              lineHeight: "var(--typography-text-single-line-default-line-height)",
              fontWeight: "var(--typography-font-weight-regular)",
            }}
          >
            {item.label}
          </span>

          <div className="flex items-center justify-between gap-2">
            <span
              className="tracking-[-0.02em]"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-large-size)",
                lineHeight: "var(--typography-heading-large-line-height)",
                fontWeight: "var(--typography-font-weight-bold)",
                fontFamily: "var(--typography-font-family-display)",
              }}
            >
              <AnimatedNumber
                value={item.value}
                formatter={(v) => formatKpi(item, v)}
              />
            </span>

            <span
              className="inline-flex items-center px-2 py-0.5 tabular-nums font-semibold"
              style={{
                borderRadius: "var(--primitive-radius-token)",
                backgroundColor: item.positive
                  ? "var(--semantic-status-positive-subtle)"
                  : "var(--semantic-status-critical-subtle)",
                color: item.positive
                  ? "var(--semantic-status-positive-text)"
                  : "var(--semantic-status-critical-text)",
                fontSize: "var(--typography-text-single-line-small-size)",
                lineHeight: "var(--typography-text-single-line-small-line-height)",
              }}
            >
              {item.delta}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
