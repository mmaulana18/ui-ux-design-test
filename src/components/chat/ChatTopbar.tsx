"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  ChevronRight,
  Bell,
  SlidersHorizontal,
  Plus,
  Check,
} from "lucide-react";

export type QuickChatFilter = "all" | "unread" | "online";

interface ChatTopbarProps {
  onOpenMobileMenu: () => void;
  quickFilter: QuickChatFilter;
  onQuickFilterChange: (filter: QuickChatFilter) => void;
  onNewMessage: () => void;
  onMarkAllNotificationsRead: () => void;
}

const NOTIFICATIONS = [
  { id: "n1", title: "Livia Saris is typing...", time: "Just now" },
  { id: "n2", title: "Jaydon Aminoff mentioned you in Q4 pacing", time: "2m ago" },
  { id: "n3", title: "Maria Lubin shared 3 messages in Channels", time: "5m ago" },
  { id: "n4", title: "Ann Press flagged INV-2080 webhook retry", time: "8m ago" },
  { id: "n5", title: "Aspen Lubin commented on Clinic Report", time: "12m ago" },
];

export function ChatTopbar({
  onOpenMobileMenu,
  quickFilter,
  onQuickFilterChange,
  onNewMessage,
  onMarkAllNotificationsRead,
}: ChatTopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadNotifs, setUnreadNotifs] = useState(5);
  const [filterOpen, setFilterOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setNotifOpen(false);
        setFilterOpen(false);
      }
    };
    document.addEventListener("click", onOutside);
    return () => document.removeEventListener("click", onOutside);
  }, []);

  return (
    <header className="animate-enter flex flex-col gap-2" ref={ref}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="tactile-btn flex h-8 w-8 items-center justify-center rounded-[6px] lg:hidden cursor-pointer hover:bg-[var(--semantic-surface-control)]"
          style={{
            border: "1px solid var(--semantic-border-default)",
            color: "var(--semantic-text-control)",
          }}
        >
          <Menu size={16} />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5"
          style={{
            color: "var(--semantic-text-secondary)",
            fontSize: "var(--typography-text-single-line-small-size)",
          }}
        >
          <span>CoreOps</span>
          <ChevronRight size={12} style={{ color: "var(--semantic-text-muted)" }} />
          <span>Workspace</span>
          <ChevronRight size={12} style={{ color: "var(--semantic-text-muted)" }} />
          <span
            style={{
              color: "var(--semantic-text-strong)",
              fontWeight: "var(--typography-font-weight-medium)",
            }}
          >
            Messages
          </span>
        </nav>
      </div>

      {/* Page Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1
          className="m-0 tracking-[-0.015em]"
          style={{
            color: "var(--semantic-text-strong)",
            fontSize: "var(--typography-heading-large-size)",
            lineHeight: "var(--typography-heading-large-line-height)",
            fontWeight: "var(--typography-font-weight-bold)",
          }}
        >
          Messages
        </h1>

        <div className="flex items-center gap-2">
          {/* Bell Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFilterOpen(false);
                setNotifOpen((o) => !o);
              }}
              aria-label="Notifications"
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
              <Bell size={15} />
              {unreadNotifs > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center px-1 font-bold tabular-nums"
                  style={{
                    backgroundColor: "var(--semantic-status-critical)",
                    color: "var(--semantic-text-inverse)",
                    borderRadius: "var(--primitive-radius-full)",
                    fontSize: "10px",
                    lineHeight: "10px",
                  }}
                >
                  {unreadNotifs}
                </span>
              )}
            </button>

            {notifOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="animate-scale-in absolute right-0 top-full z-40 mt-2 w-[300px] overflow-hidden"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  boxShadow: "var(--shadow-popover)",
                }}
              >
                <div
                  className="flex items-center justify-between px-3.5 py-2.5"
                  style={{
                    borderBottom: "1px solid var(--semantic-border-subtle)",
                  }}
                >
                  <span
                    className="font-semibold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "12px",
                    }}
                  >
                    Message alerts
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setUnreadNotifs(0);
                      onMarkAllNotificationsRead();
                      setNotifOpen(false);
                    }}
                    className="cursor-pointer font-medium hover:underline"
                    style={{
                      color: "var(--semantic-brand-primary)",
                      fontSize: "11px",
                    }}
                  >
                    Mark all read
                  </button>
                </div>
                <div className="flex flex-col divide-y divide-[var(--semantic-border-subtle)]">
                  {NOTIFICATIONS.map((n) => (
                    <div
                      key={n.id}
                      className="flex flex-col gap-0.5 px-3.5 py-2.5 hover:bg-[var(--semantic-surface-subtle)]"
                    >
                      <span
                        style={{
                          color: "var(--semantic-text-strong)",
                          fontSize: "12px",
                        }}
                      >
                        {n.title}
                      </span>
                      <span
                        style={{
                          color: "var(--semantic-text-muted)",
                          fontSize: "11px",
                        }}
                      >
                        {n.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Filters Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setNotifOpen(false);
                setFilterOpen((o) => !o);
              }}
              className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor:
                  quickFilter !== "all"
                    ? "var(--semantic-brand-subtle)"
                    : "var(--semantic-surface-canvas)",
                border:
                  quickFilter !== "all"
                    ? "1px solid var(--semantic-brand-primary)"
                    : "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color:
                  quickFilter !== "all"
                    ? "var(--semantic-brand-ink)"
                    : "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-default-size)",
                fontWeight: "var(--typography-font-weight-medium)",
              }}
            >
              <SlidersHorizontal size={13} />
              <span>
                {quickFilter === "all"
                  ? "Filters"
                  : quickFilter === "unread"
                  ? "Unread"
                  : "Online"}
              </span>
            </button>

            {filterOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="animate-scale-in absolute right-0 top-full z-40 mt-2 w-[170px] p-1"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  boxShadow: "var(--shadow-popover)",
                }}
              >
                {(
                  [
                    { id: "all", label: "All conversations" },
                    { id: "unread", label: "Unread only" },
                    { id: "online", label: "Online members" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onQuickFilterChange(opt.id);
                      setFilterOpen(false);
                    }}
                    className="tactile-btn flex w-full items-center justify-between px-2.5 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                    style={{
                      borderRadius: "var(--primitive-radius-control)",
                      color:
                        quickFilter === opt.id
                          ? "var(--semantic-brand-primary)"
                          : "var(--semantic-text-control)",
                      fontWeight:
                        quickFilter === opt.id
                          ? "var(--typography-font-weight-semibold)"
                          : "var(--typography-font-weight-regular)",
                      fontSize: "12px",
                    }}
                  >
                    <span>{opt.label}</span>
                    {quickFilter === opt.id && <Check size={12} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* + New message CTA */}
          <button
            type="button"
            onClick={onNewMessage}
            className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:opacity-95"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-inverse)",
              fontSize: "var(--typography-text-single-line-default-size)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            <Plus size={14} strokeWidth={2.2} />
            <span>New message</span>
          </button>
        </div>
      </div>
    </header>
  );
}
