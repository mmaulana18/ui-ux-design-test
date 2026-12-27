"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Megaphone,
  FileHeart,
  ArrowRight,
  Plus,
  Compass,
  UserRound,
} from "lucide-react";
import type { Campaign } from "@/data/marketingData";
import type { PatientRecord } from "@/data/medicalData";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  campaigns: Campaign[];
  patients: PatientRecord[];
  onNavigate: (route: "/marketing" | "/medical-report") => void;
  onSelectCampaign: (campaign: Campaign) => void;
  onSelectPatient: (patient: PatientRecord) => void;
  onNewCampaign: () => void;
  onNewReport: () => void;
}

export function CommandPalette({
  open,
  onClose,
  campaigns,
  patients,
  onNavigate,
  onSelectCampaign,
  onSelectPatient,
  onNewCampaign,
  onNewReport,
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
      group: "Navigation" | "Actions" | "Campaigns" | "Patients";
      label: string;
      meta: string;
      run: () => void;
    }[] = [];

    if (!q || "marketing dashboard analytics campaigns".includes(q)) {
      items.push({
        id: "nav-marketing",
        group: "Navigation",
        label: "Go to Marketing Dashboard",
        meta: "/marketing",
        run: () => {
          onNavigate("/marketing");
          onClose();
        },
      });
    }

    if (!q || "medical report clinical patients health".includes(q)) {
      items.push({
        id: "nav-medical",
        group: "Navigation",
        label: "Go to Medical Report Dashboard",
        meta: "/medical-report",
        run: () => {
          onNavigate("/medical-report");
          onClose();
        },
      });
    }

    if (!q || "new campaign create add marketing".includes(q)) {
      items.push({
        id: "action-new-campaign",
        group: "Actions",
        label: "Create new campaign",
        meta: "Marketing",
        run: () => {
          onClose();
          onNewCampaign();
        },
      });
    }

    if (!q || "file report new patient clinical add".includes(q)) {
      items.push({
        id: "action-new-report",
        group: "Actions",
        label: "File a medical report",
        meta: "Medical Report",
        run: () => {
          onClose();
          onNewReport();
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
      .slice(0, q ? 5 : 3)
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

    patients
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.status.toLowerCase().includes(q) ||
          p.admission.toLowerCase().includes(q) ||
          p.conditions.some((cond) => cond.toLowerCase().includes(q))
      )
      .slice(0, q ? 6 : 4)
      .forEach((p) => {
        items.push({
          id: p.id,
          group: "Patients",
          label: p.name,
          meta: `${p.admission} · ${p.status} · ${p.conditions.join(", ")}`,
          run: () => {
            onSelectPatient(p);
            onClose();
          },
        });
      });

    return items;
  }, [
    query,
    campaigns,
    patients,
    onClose,
    onNavigate,
    onNewCampaign,
    onNewReport,
    onSelectCampaign,
    onSelectPatient,
  ]);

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
      aria-label="Global Command Palette"
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[3px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />
      <div
        className="animate-scale-in relative z-10 w-full max-w-[560px] overflow-hidden"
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
            placeholder="Search pages, campaigns, patients, or conditions..."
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

        <div className="max-h-[380px] overflow-y-auto p-1.5">
          {results.length === 0 ? (
            <div
              className="py-8 text-center"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              No matching pages, campaigns, or patients found.
            </div>
          ) : (
            results.map((item, idx) => {
              const selected = idx === activeIdx;
              const prevGroup = idx > 0 ? results[idx - 1].group : null;
              const showGroupHeader = item.group !== prevGroup;

              return (
                <div key={item.id}>
                  {showGroupHeader && (
                    <div
                      className="px-2.5 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.05em]"
                      style={{ color: "var(--semantic-text-muted)" }}
                    >
                      {item.group}
                    </div>
                  )}
                  <button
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
                      ) : item.group === "Patients" ? (
                        <UserRound size={14} style={{ color: "var(--primitive-color-teal-dark-1)" }} />
                      ) : item.id === "nav-medical" ? (
                        <FileHeart size={14} style={{ color: "var(--semantic-brand-primary)" }} />
                      ) : (
                        <Compass size={14} style={{ color: "var(--semantic-brand-primary)" }} />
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
                        className="max-w-[220px] truncate"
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
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
