"use client";

import { Users, Package, ShoppingBag, MessageCircle } from "lucide-react";
import { HOME_KPIS } from "@/data/homeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const ICONS = {
  users: Users,
  package: Package,
  "shopping-bag": ShoppingBag,
  "message-circle": MessageCircle,
};

export function HomeKpiRow() {
  return (
    <section
      aria-label="Workspace key performance indicators"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {HOME_KPIS.map((kpi, idx) => {
        const Icon = ICONS[kpi.icon];
        const pillStyle =
          kpi.tone === "positive"
            ? {
                backgroundColor: "var(--semantic-status-positive-subtle)",
                color: "var(--semantic-status-positive-text)",
              }
            : kpi.tone === "critical"
            ? {
                backgroundColor: "var(--semantic-status-critical-subtle)",
                color: "var(--semantic-status-critical-text)",
              }
            : {
                backgroundColor: "var(--semantic-surface-control)",
                color: "var(--semantic-text-secondary)",
              };

        return (
          <article
            key={kpi.id}
            className={`surface-card animate-enter stagger-${idx + 2} group flex flex-col gap-2 p-4`}
          >
            <div className="flex items-center gap-2">
              <Icon
                size={15}
                strokeWidth={1.65}
                className="transition-transform duration-150 group-hover:scale-110"
                style={{ color: "var(--semantic-text-secondary)" }}
              />
              <span
                className="font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-default-size)",
                }}
              >
                {kpi.label}
              </span>
            </div>

            <div className="flex items-end justify-between gap-2">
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
                  value={kpi.value}
                  formatter={(v) => Math.round(v).toLocaleString("en-US")}
                />
              </span>
              <span
                className="inline-flex items-center px-2 py-0.5 font-semibold tabular-nums"
                style={{
                  ...pillStyle,
                  borderRadius: "var(--primitive-radius-token)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                {kpi.delta}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
