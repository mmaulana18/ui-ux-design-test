"use client";

import { useEffect, useState } from "react";
import {
  CHANNEL_TABS_DATA,
  type ChannelTabKey,
} from "@/data/marketingData";

const TABS: ChannelTabKey[] = ["Channels", "Campaigns", "Landing pages", "Sessions"];

export function ChannelTabsCard() {
  const [activeTab, setActiveTab] = useState<ChannelTabKey>("Channels");
  const [animated, setAnimated] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  useEffect(() => {
    setAnimated(false);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimated(true));
    });
    return () => cancelAnimationFrame(id);
  }, [activeTab]);

  const rows = CHANNEL_TABS_DATA[activeTab];

  return (
    <div className="surface-card animate-enter stagger-5 flex flex-col justify-between p-4 min-h-[304px]">
      {/* Tabs Header */}
      <div
        className="flex items-center justify-between gap-2 overflow-x-auto"
        style={{
          borderBottom: "1px solid var(--semantic-border-default)",
        }}
        role="tablist"
        aria-label="Traffic breakdown tabs"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className="relative shrink-0 pb-2 text-left cursor-pointer transition-colors"
              style={{
                color: active
                  ? "var(--semantic-text-strong)"
                  : "var(--semantic-text-secondary)",
                fontSize: "12px",
                fontWeight: active ? 600 : 500,
              }}
            >
              {tab}
              <span
                className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                style={{
                  backgroundColor: "var(--semantic-brand-primary)",
                  transform: active ? "scaleX(1)" : "scaleX(0)",
                  opacity: active ? 1 : 0,
                  transition:
                    "transform var(--duration-base) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)",
                }}
              />
            </button>
          );
        })}
      </div>

      {/* 5 Animated Progress Bars */}
      <div className="mt-4 flex flex-1 flex-col justify-between gap-2.5">
        {rows.map((row, idx) => {
          const isHovered = hoveredRow === row.label;
          // Scale bar width visually so 44% reads prominently like the design (max ~82%)
          const visualWidth = Math.min(84, Math.max(16, Math.round(row.pct * 1.95)));
          return (
            <div
              key={`${activeTab}-${row.label}`}
              onMouseEnter={() => setHoveredRow(row.label)}
              onMouseLeave={() => setHoveredRow(null)}
              className="relative flex items-center justify-between px-2.5 cursor-pointer"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: isHovered
                  ? "var(--semantic-surface-control)"
                  : "var(--semantic-surface-canvas)",
                borderRadius: "var(--primitive-radius-control)",
                transition: "background-color var(--duration-fast) var(--ease-standard)",
              }}
            >
              {/* Animated Proportional Fill Bar */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0"
                style={{
                  width: animated ? `${visualWidth}%` : "0%",
                  backgroundColor: isHovered
                    ? "var(--primitive-color-blue-light-2)"
                    : "var(--semantic-surface-linked-record)",
                  borderRadius: "var(--primitive-radius-control)",
                  transition: `width ${360 + idx * 45}ms var(--ease-standard), background-color var(--duration-fast) var(--ease-standard)`,
                }}
              />

              {/* Label & Percentage */}
              <span
                className="relative z-10 truncate font-medium pr-2"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-text-single-line-default-size)",
                }}
              >
                {row.label}
              </span>
              <span
                className="relative z-10 shrink-0 tabular-nums font-semibold"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-text-single-line-default-size)",
                }}
              >
                {row.pct}%
              </span>

              {/* Mini Hover Tooltip */}
              {isHovered && (
                <div
                  className="animate-scale-in pointer-events-none absolute right-2 -top-8 z-20 whitespace-nowrap px-2 py-1"
                  style={{
                    backgroundColor: "var(--semantic-surface-inverse)",
                    color: "var(--semantic-text-inverse)",
                    borderRadius: "var(--primitive-radius-control)",
                    fontSize: "11px",
                    boxShadow: "var(--shadow-popover)",
                  }}
                >
                  {row.sessions} · {row.clicks}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
