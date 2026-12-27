"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, SlidersHorizontal, Plus, Menu, CheckCheck } from "lucide-react";

interface MedicalTopbarProps {
  onOpenMobileMenu: () => void;
  onOpenFileReport: () => void;
  onFocusFilters: () => void;
  activeFilterCount: number;
}

const INITIAL_CLINICAL_NOTIFS = [
  { id: "mn1", text: "High Heart rate (>120 BPM) logged for Alex Morgan", time: "12m ago", unread: true },
  { id: "mn2", text: "Livia Saris admitted to Emergency telemetry unit", time: "45m ago", unread: true },
  { id: "mn3", text: "Medical ID emergency contacts updated", time: "2h ago", unread: true },
  { id: "mn4", text: "Maria Lubin maternal BP checkup due in 30m", time: "3h ago", unread: true },
  { id: "mn5", text: "Weekly CoreOps Clinical summary ready", time: "6h ago", unread: true },
];

export function MedicalTopbar({
  onOpenMobileMenu,
  onOpenFileReport,
  onFocusFilters,
  activeFilterCount,
}: MedicalTopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_CLINICAL_NOTIFS);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="flex flex-col gap-2">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="tactile-btn flex lg:hidden h-7 w-7 items-center justify-center rounded-[6px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
          style={{
            border: "1px solid var(--semantic-border-default)",
            color: "var(--semantic-text-control)",
          }}
        >
          <Menu size={15} />
        </button>
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5"
          style={{
            color: "var(--semantic-text-secondary)",
            fontSize: "var(--typography-text-single-line-small-size)",
            lineHeight: "var(--typography-text-single-line-small-line-height)",
          }}
        >
          <span>CoreOps</span>
          <span aria-hidden="true">›</span>
          <span>Clinical</span>
          <span aria-hidden="true">›</span>
          <span style={{ color: "var(--semantic-text-control)", fontWeight: 500 }}>
            Medical Report
          </span>
        </nav>
      </div>

      {/* Main Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1
          className="m-0 tracking-[-0.015em]"
          style={{
            color: "var(--semantic-text-strong)",
            fontSize: "var(--typography-heading-large-size)",
            lineHeight: "var(--typography-heading-large-line-height)",
            fontWeight: "var(--typography-font-weight-bold)",
            fontFamily: "var(--typography-font-family-display)",
          }}
        >
          Medical Report
        </h1>

        <div className="flex items-center gap-2">
          {/* Notification Bell + Popover */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label={`Clinical alerts (${unreadCount} unread)`}
              className="tactile-btn relative flex items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                width: "var(--primitive-control-height-default)",
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
              }}
            >
              <Bell size={15} strokeWidth={1.7} />
              {unreadCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center px-1 font-semibold tabular-nums"
                  style={{
                    backgroundColor: "var(--semantic-status-critical)",
                    color: "var(--semantic-text-inverse)",
                    borderRadius: "var(--primitive-radius-full)",
                    fontSize: "10px",
                    lineHeight: "12px",
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div
                className="animate-scale-in absolute right-0 z-40 mt-2 w-[310px] overflow-hidden"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  boxShadow: "var(--shadow-popover)",
                }}
              >
                <div
                  className="flex items-center justify-between px-3 py-2.5"
                  style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
                >
                  <span
                    className="font-semibold"
                    style={{ color: "var(--semantic-text-strong)" }}
                  >
                    Clinical Alerts
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                      }
                      className="tactile-btn flex items-center gap-1 cursor-pointer hover:opacity-75"
                      style={{
                        color: "var(--semantic-brand-primary)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                        fontWeight: 500,
                      }}
                    >
                      <CheckCheck size={12} />
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="divide-y divide-[var(--semantic-border-subtle)]">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-start gap-2.5 px-3 py-2.5 transition-colors hover:bg-[var(--semantic-surface-subtle)]"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{
                          backgroundColor: n.unread
                            ? "var(--semantic-status-critical)"
                            : "var(--semantic-border-default)",
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className="m-0 leading-[16px]"
                          style={{
                            color: n.unread
                              ? "var(--semantic-text-strong)"
                              : "var(--semantic-text-secondary)",
                            fontSize: "12px",
                          }}
                        >
                          {n.text}
                        </p>
                        <span
                          style={{
                            color: "var(--semantic-text-muted)",
                            fontSize: "11px",
                          }}
                        >
                          {n.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Filters Button */}
          <button
            type="button"
            onClick={onFocusFilters}
            className="tactile-btn flex items-center gap-1.5 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
              fontWeight: "var(--typography-font-weight-medium)",
            }}
          >
            <SlidersHorizontal size={14} strokeWidth={1.7} />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span
                className="flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--semantic-brand-subtle)",
                  color: "var(--semantic-brand-ink)",
                }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Primary CTA: + File a report */}
          <button
            type="button"
            onClick={onOpenFileReport}
            className="tactile-btn flex items-center gap-1.5 px-3.5 cursor-pointer hover:brightness-110"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-brand-primary)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            <Plus size={15} strokeWidth={2.1} />
            <span>File a report</span>
          </button>
        </div>
      </div>
    </header>
  );
}
