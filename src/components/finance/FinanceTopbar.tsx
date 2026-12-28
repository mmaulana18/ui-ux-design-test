"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, SlidersHorizontal, Plus, Menu, CheckCheck } from "lucide-react";

interface FinanceTopbarProps {
  onOpenMobileMenu: () => void;
  onOpenAddTransaction: () => void;
  onFocusFilters: () => void;
  activeFilterCount: number;
}

const INITIAL_FINANCE_NOTIFS = [
  {
    id: "fn1",
    text: "Acme Corp payroll (+$6,200) credited to Savings account",
    time: "8m ago",
    unread: true,
  },
  {
    id: "fn2",
    text: "Studio K invoice (+$1,286) settled in Checking",
    time: "32m ago",
    unread: true,
  },
  {
    id: "fn3",
    text: "Portfolio YTD return reached +7.0% (+6.2% vs benchmark)",
    time: "2h ago",
    unread: true,
  },
  {
    id: "fn4",
    text: "Monthly spending alert: Groceries reached $1,290",
    time: "4h ago",
    unread: true,
  },
  {
    id: "fn5",
    text: "Automated Investing allocation ($6,630) scheduled",
    time: "6h ago",
    unread: true,
  },
];

export function FinanceTopbar({
  onOpenMobileMenu,
  onOpenAddTransaction,
  onFocusFilters,
  activeFilterCount,
}: FinanceTopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_FINANCE_NOTIFS);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNotifOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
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
          <span>Treasury</span>
          <span aria-hidden="true">›</span>
          <span style={{ color: "var(--semantic-text-control)", fontWeight: 500 }}>
            Finance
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
          Finance
        </h1>

        <div className="flex items-center gap-2">
          {/* Notification Bell + Popover */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label={`Treasury notifications (${unreadCount} unread)`}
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
                    Treasury Alerts
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setNotifications((prev) =>
                          prev.map((n) => ({ ...n, unread: false }))
                        )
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
                            ? "var(--semantic-brand-primary)"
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

          {/* Primary CTA: + Add transaction */}
          <button
            type="button"
            onClick={onOpenAddTransaction}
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
            <span>Add transaction</span>
          </button>
        </div>
      </div>
    </header>
  );
}
