"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  Filter,
  MoreHorizontal,
  CheckCheck,
  X,
  UserPlus,
  Check,
} from "lucide-react";
import {
  AVATAR_TONE_STYLES,
  type ChatThread,
} from "@/data/chatData";
import type { QuickChatFilter } from "@/components/chat/ChatTopbar";

interface ThreadListPaneProps {
  threads: ChatThread[];
  activeThreadId: string;
  searchQuery: string;
  quickFilter: QuickChatFilter;
  onSearchChange: (q: string) => void;
  onSelectThread: (threadId: string) => void;
  onToggleUnreadFilter: () => void;
  onMarkAllRead: () => void;
  onInviteMembers: () => void;
}

export function ThreadListPane({
  threads,
  activeThreadId,
  searchQuery,
  quickFilter,
  onSearchChange,
  onSelectThread,
  onToggleUnreadFilter,
  onMarkAllRead,
  onInviteMembers,
}: ThreadListPaneProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("click", onOutside);
    return () => document.removeEventListener("click", onOutside);
  }, []);

  return (
    <aside
      className="flex h-full w-full flex-col md:w-[340px] md:shrink-0"
      style={{
        backgroundColor: "var(--semantic-surface-subtle)",
        borderRight: "1px solid var(--semantic-border-default)",
      }}
    >
      {/* Search + Filter + More Header */}
      <div
        className="flex items-center gap-2 p-3"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          borderBottom: "1px solid var(--semantic-border-default)",
        }}
      >
        <div
          className="flex flex-1 items-center gap-2 px-2.5 min-w-0"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <Search
            size={14}
            className="shrink-0"
            style={{ color: "var(--semantic-text-secondary)" }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search messages..."
            aria-label="Search messages"
            className="w-full bg-transparent outline-none min-w-0"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear message search"
              className="cursor-pointer"
              style={{ color: "var(--semantic-text-muted)" }}
            >
              <X size={12} />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleUnreadFilter}
          title={
            quickFilter === "unread" ? "Showing unread only" : "Filter unread"
          }
          aria-label="Toggle unread filter"
          className="tactile-btn flex shrink-0 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            width: "var(--primitive-control-height-default)",
            height: "var(--primitive-control-height-default)",
            backgroundColor:
              quickFilter === "unread"
                ? "var(--semantic-brand-subtle)"
                : "var(--semantic-surface-canvas)",
            border:
              quickFilter === "unread"
                ? "1px solid var(--semantic-brand-primary)"
                : "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color:
              quickFilter === "unread"
                ? "var(--semantic-brand-primary)"
                : "var(--semantic-text-control)",
          }}
        >
          <Filter size={14} />
        </button>

        <div className="relative" ref={moreRef}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMoreOpen((o) => !o);
            }}
            aria-label="Thread list options"
            className="tactile-btn flex shrink-0 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
            style={{
              width: "var(--primitive-control-height-default)",
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
            }}
          >
            <MoreHorizontal size={15} />
          </button>

          {moreOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-scale-in absolute right-0 top-full z-30 mt-1.5 w-[170px] p-1"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                boxShadow: "var(--shadow-popover)",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  onMarkAllRead();
                  setMoreOpen(false);
                }}
                className="tactile-btn flex w-full items-center gap-2 px-2.5 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  color: "var(--semantic-text-control)",
                  fontSize: "12px",
                }}
              >
                <Check size={13} />
                <span>Mark all as read</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onInviteMembers();
                  setMoreOpen(false);
                }}
                className="tactile-btn flex w-full items-center gap-2 px-2.5 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  color: "var(--semantic-text-control)",
                  fontSize: "12px",
                }}
              >
                <UserPlus size={13} />
                <span>Invite team member</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Action Banner */}
      <button
        type="button"
        onClick={onInviteMembers}
        className="tactile-btn flex shrink-0 items-center justify-center px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
        style={{
          height: "var(--primitive-control-height-lg)",
          backgroundColor: "var(--semantic-surface-canvas)",
          borderBottom: "1px solid var(--semantic-border-subtle)",
          color: "var(--semantic-text-secondary)",
          fontSize: "var(--typography-text-single-line-small-size)",
          fontWeight: "var(--typography-font-weight-medium)",
        }}
      >
        Find and invite team members
      </button>

      {/* Scrollable Threads List */}
      <div className="flex-1 overflow-y-auto">
        {threads.length === 0 ? (
          <div
            className="px-4 py-10 text-center"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            No matching conversations.
          </div>
        ) : (
          threads.map((thread) => {
            const active = thread.id === activeThreadId;
            const tone = AVATAR_TONE_STYLES[thread.tone];

            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left cursor-pointer transition-colors"
                style={{
                  backgroundColor: active
                    ? "var(--semantic-surface-linked-record)"
                    : "var(--semantic-surface-subtle)",
                  borderBottom: "1px solid var(--semantic-border-subtle)",
                }}
              >
                {/* Avatar + Online Indicator */}
                <div className="relative h-9 w-9 shrink-0">
                  <div
                    className="flex h-9 w-9 items-center justify-center font-bold"
                    style={{
                      backgroundColor: tone.bg,
                      color: tone.ink,
                      borderRadius: "var(--primitive-radius-full)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                    }}
                  >
                    {thread.initials}
                  </div>
                  {thread.online && (
                    <span
                      className="absolute right-0 bottom-0 h-2.5 w-2.5"
                      style={{
                        backgroundColor: "var(--semantic-status-positive)",
                        border: "1.5px solid var(--semantic-surface-canvas)",
                        borderRadius: "var(--primitive-radius-full)",
                      }}
                    />
                  )}
                </div>

                {/* Thread Meta */}
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="truncate font-semibold"
                      style={{
                        color: "var(--semantic-text-strong)",
                        fontSize:
                          "var(--typography-text-single-line-default-size)",
                      }}
                    >
                      {thread.name}
                    </span>
                    <span
                      className="shrink-0 tabular-nums"
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                      }}
                    >
                      {thread.lastTime}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    {thread.isTyping ? (
                      <span
                        className="inline-flex items-center gap-1 truncate font-medium"
                        style={{
                          color: "var(--semantic-status-positive)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                        }}
                      >
                        <span>{thread.name.split(" ")[0]} is typing</span>
                        <span className="inline-flex items-center gap-[2px]">
                          <span className="typing-dot" />
                          <span className="typing-dot" />
                          <span className="typing-dot" />
                        </span>
                      </span>
                    ) : (
                      <span
                        className="truncate"
                        style={{
                          color: "var(--semantic-text-secondary)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                        }}
                      >
                        {thread.preview}
                      </span>
                    )}

                    {thread.unreadCount > 0 ? (
                      <span
                        className="inline-flex h-4 min-w-[18px] shrink-0 items-center justify-center px-1.5 font-bold tabular-nums"
                        style={{
                          backgroundColor: "var(--semantic-brand-subtle)",
                          color: "var(--semantic-brand-ink)",
                          borderRadius: "var(--primitive-radius-full)",
                          fontSize: "10px",
                        }}
                      >
                        {thread.unreadCount}
                      </span>
                    ) : thread.readReceipt ? (
                      <CheckCheck
                        size={14}
                        className="shrink-0"
                        style={{ color: "var(--semantic-status-positive)" }}
                      />
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
