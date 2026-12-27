"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Megaphone, ArrowRight, Plus, Compass } from "lucide-react";
import type { Campaign } from "@/data/marketingData";
import type { NavSection } from "./Sidebar";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  campaigns: Campaign[];
  onSelectCampaign: (campaign: Campaign) => void;
  onSelectNav: (nav: NavSection) => void;
  onNewCampaign: () => void;
}

const NAV_ITEMS: NavSection[] = [
  "Marketing",
  "Home",
  "Projects",
  "Calendar",
  "Finance",
  "Medical Report",
  "Profile",
  "Settings",
];

export function CommandPalette({
  open,
  onClose,
  campaigns,
  onSelectCampaign,
  onSelectNav,
  onNewCampaign,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: {
      id: string;
      group: "Actions" | "Campaigns" | "Navigation";
      label: string;
      meta: string;
      run: () => void;
    }[] = [];

    if (!q || "new campaign create add".includes(q)) {
      items.push({
        id: "action-new",
        group: "Actions",
        label: "Create new campaign",
        meta: "Action",
        run: () => {
          onClose();
          onNewCampaign();
        },
      });
    }

    campaigns
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.channel.toLowerCase().includes(q) ||
          c.objective.toLowerCase().includes(q)
      )
      .slice(0, 6)
      .forEach((c) => {
        items.push({
          id: c.id,
          group: "Campaigns",
          label: c.name,
          meta: `${c.channel} · ${c.delivery} · $${c.spend.toLocaleString()}`,
          run: () => {
            onSelectCampaign(c);
            onClose();
          },
        });
      });

    NAV_ITEMS.filter((n) => !q || n.toLowerCase().includes(q))
      .slice(0, 4)
      .forEach((n) => {
        items.push({
          id: `nav-${n}`,
          group: "Navigation",
          label: `Go to ${n}`,
          meta: "Section",
          run: () => {
            onSelectNav(n);
            onClose();
          },
        });
      });

    return items;
  }, [query, campaigns, onClose, onNewCampaign, onSelectCampaign, onSelectNav]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) =>
          results.length ? (i - 1 + results.length) % results.length : 0
        );
      } else if (e.key === "Enter" && results[activeIdx]) {
        e.preventDefault();
        results[activeIdx].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Search Command Palette"
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[3px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />
      <div
        className="animate-scale-in relative z-10 w-full max-w-[540px] overflow-hidden"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
          boxShadow: "var(--shadow-modal)",
        }}
      >
        <div
          className="flex items-center gap-2.5 px-3.5"
          style={{
            height: "46px",
            borderBottom: "1px solid var(--semantic-border-subtle)",
          }}
        >
          <Search size={16} style={{ color: "var(--semantic-text-muted)" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search campaigns, channels, or jump to a view..."
            className="w-full bg-transparent outline-none"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "14px",
            }}
          />
          <kbd
            className="shrink-0 px-1.5 py-0.5 text-[11px]"
            style={{
              backgroundColor: "var(--semantic-surface-control)",
              color: "var(--semantic-text-secondary)",
              borderRadius: "var(--primitive-radius-control)",
            }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-1.5">
          {results.length === 0 ? (
            <div
              className="py-8 text-center"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              No matching campaigns or pages found.
            </div>
          ) : (
            results.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={item.run}
                  className="tactile-btn flex w-full items-center justify-between gap-3 px-2.5 py-2 text-left cursor-pointer"
                  style={{
                    borderRadius: "var(--primitive-radius-control)",
                    backgroundColor: selected
                      ? "var(--semantic-surface-control)"
                      : "transparent",
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.group === "Actions" ? (
                      <Plus size={14} style={{ color: "var(--semantic-brand-primary)" }} />
                    ) : item.group === "Campaigns" ? (
                      <Megaphone size={14} style={{ color: "var(--semantic-text-secondary)" }} />
                    ) : (
                      <Compass size={14} style={{ color: "var(--semantic-text-secondary)" }} />
                    )}
                    <span
                      className="truncate font-medium"
                      style={{ color: "var(--semantic-text-strong)" }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "11px",
                      }}
                    >
                      {item.meta}
                    </span>
                    {selected && (
                      <ArrowRight size={13} style={{ color: "var(--semantic-text-muted)" }} />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
