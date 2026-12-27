"use client";

import { useState } from "react";
import { Activity, Plus, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { ALERT_WEEKS, type ClinicalAlertItem } from "@/data/medicalData";

interface ImportantAlertsCardProps {
  alerts: ClinicalAlertItem[];
  onToggleAcknowledge: (alert: ClinicalAlertItem) => void;
}

export function ImportantAlertsCard({
  alerts,
  onToggleAcknowledge,
}: ImportantAlertsCardProps) {
  const [weekIdx, setWeekIdx] = useState(1); // "29 Jun - 5 Jul"
  const activeWeek = ALERT_WEEKS[weekIdx];
  const weekAlerts = alerts.filter((a) => a.weekLabel === activeWeek);

  const weeklyBadgeCount = weekIdx === 1 ? 12 : weekIdx === 0 ? 8 : 10;

  return (
    <section className="surface-card animate-enter stagger-6 flex flex-col justify-between p-4 min-h-[310px]">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h2
            className="m-0 font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
              lineHeight: "var(--typography-text-single-line-default-line-height)",
            }}
          >
            Important alerts
          </h2>
          <div className="flex items-baseline gap-1.5">
            <span
              className="font-bold tabular-nums tracking-[-0.02em]"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-xlarge-size)",
                lineHeight: "var(--typography-heading-xlarge-line-height)",
                fontFamily: "var(--typography-font-family-display)",
              }}
            >
              {weeklyBadgeCount}
            </span>
            <span
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              this week
            </span>
          </div>
        </div>

        {/* Date Nav Pill */}
        <div
          className="flex shrink-0 items-center gap-1 px-1.5"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <button
            type="button"
            onClick={() => setWeekIdx((i) => Math.max(0, i - 1))}
            disabled={weekIdx === 0}
            aria-label="Previous alerts week"
            className="tactile-btn flex h-5 w-5 items-center justify-center rounded cursor-pointer disabled:opacity-35 hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-control)" }}
          >
            <ChevronLeft size={12} />
          </button>
          <span
            className="px-1 font-medium tabular-nums whitespace-nowrap"
            style={{
              color: "var(--semantic-text-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {activeWeek}
          </span>
          <button
            type="button"
            onClick={() => setWeekIdx((i) => Math.min(ALERT_WEEKS.length - 1, i + 1))}
            disabled={weekIdx === ALERT_WEEKS.length - 1}
            aria-label="Next alerts week"
            className="tactile-btn flex h-5 w-5 items-center justify-center rounded cursor-pointer disabled:opacity-35 hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-control)" }}
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* Alert Cards */}
      <div className="mt-3 flex flex-1 flex-col gap-2">
        {weekAlerts.map((alert) => {
          const isCritical = alert.severity === "critical";
          return (
            <div
              key={alert.id}
              className="group flex flex-col gap-1.5 p-2.5 transition-all hover:border-[var(--primitive-color-gray-token-light-1)] hover:shadow-[var(--shadow-card-hover)]"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-subtle)",
                borderRadius: "var(--primitive-radius-dialog)",
                opacity: alert.acknowledged ? 0.65 : 1,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center"
                    style={{
                      backgroundColor: isCritical
                        ? "var(--semantic-status-critical)"
                        : "var(--semantic-status-warning)",
                      color: "var(--semantic-text-inverse)",
                      borderRadius: "var(--primitive-radius-control)",
                    }}
                  >
                    {isCritical ? (
                      <Activity size={13} strokeWidth={2.2} />
                    ) : (
                      <Plus size={13} strokeWidth={2.4} />
                    )}
                  </div>
                  <span
                    className="truncate font-semibold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                      textDecoration: alert.acknowledged ? "line-through" : "none",
                    }}
                  >
                    {alert.title}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                    }}
                  >
                    {alert.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleAcknowledge(alert)}
                    title={alert.acknowledged ? "Mark unread" : "Acknowledge alert"}
                    className="tactile-btn flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium cursor-pointer hover:brightness-95"
                    style={{
                      backgroundColor: alert.acknowledged
                        ? "var(--semantic-status-positive-subtle)"
                        : "var(--semantic-surface-control)",
                      color: alert.acknowledged
                        ? "var(--semantic-status-positive-text)"
                        : "var(--semantic-text-control)",
                      borderRadius: "var(--primitive-radius-control)",
                    }}
                  >
                    <Check size={10} />
                    <span>{alert.acknowledged ? "Read" : "Ack"}</span>
                  </button>
                </div>
              </div>

              <p
                className="m-0"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-paragraph-small-size)",
                  lineHeight: "var(--typography-text-paragraph-small-line-height)",
                }}
              >
                {alert.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
