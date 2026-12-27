"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ArrowLeft, ArrowRight } from "lucide-react";
import {
  AVATAR_TONE_STYLES,
  HIRE_TOTAL_BY_TEAM,
  RECENT_HIRES,
  type HireTeam,
} from "@/data/homeData";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const TEAMS: HireTeam[] = ["CoreOps", "Engineering", "Design"];
const PAGE_SIZE = 4;

export function RecentHiresCard() {
  const [team, setTeam] = useState<HireTeam>("CoreOps");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    if (team === "CoreOps") return RECENT_HIRES;
    return RECENT_HIRES.filter((h) => h.team === team);
  }, [team]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visible = filtered.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE
  );

  return (
    <section className="surface-card animate-enter stagger-1 flex flex-col justify-between gap-3 p-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span
            className="font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-default-size)",
            }}
          >
            Recent hires
          </span>
          <div
            className="font-bold tracking-[-0.02em]"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-xlarge-size)",
              lineHeight: "var(--typography-heading-xlarge-line-height)",
              fontFamily: "var(--typography-font-family-display)",
            }}
          >
            <AnimatedNumber
              value={HIRE_TOTAL_BY_TEAM[team]}
              formatter={(v) => Math.round(v).toString()}
            />
          </div>
        </div>

        <div className="relative">
          <select
            aria-label="Filter recent hires by team"
            value={team}
            onChange={(e) => {
              setTeam(e.target.value as HireTeam);
              setPage(0);
            }}
            className="tactile-btn appearance-none cursor-pointer pr-6 pl-2.5 font-medium outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
            style={{
              height: "var(--primitive-control-height-sm)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-control)",
              color: "var(--semantic-text-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {TEAMS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <ChevronDown
            size={12}
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
            style={{ color: "var(--semantic-text-secondary)" }}
          />
        </div>
      </div>

      {/* 2x2 Member Grid */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {visible.map((hire) => {
          const tone = AVATAR_TONE_STYLES[hire.tone];
          return (
            <div
              key={hire.id}
              className="tactile-btn flex flex-col gap-2 p-2.5 hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-subtle)",
                borderRadius: "var(--primitive-radius-dialog)",
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center font-semibold"
                  style={{
                    borderRadius: "var(--primitive-radius-full)",
                    backgroundColor: tone.bg,
                    color: tone.color,
                    border: "1px solid var(--semantic-border-avatar)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {hire.initials}
                </div>
                <div className="flex flex-col min-w-0">
                  <span
                    className="truncate font-semibold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                      lineHeight: "16px",
                    }}
                  >
                    {hire.name}
                  </span>
                  <span
                    className="truncate"
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                      lineHeight: "14px",
                    }}
                  >
                    {hire.joined}
                  </span>
                </div>
              </div>
              <div>
                <span
                  className="inline-flex items-center px-2 py-0.5 font-medium"
                  style={{
                    backgroundColor: "var(--semantic-surface-control)",
                    color: "var(--semantic-text-control)",
                    borderRadius: "var(--primitive-radius-control)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {hire.role}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Prev/Next */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
          disabled={totalPages <= 1}
          className="tactile-btn flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          <ArrowLeft size={12} />
          <span>Previous</span>
        </button>
        <button
          type="button"
          onClick={() => setPage((p) => (p + 1) % totalPages)}
          disabled={totalPages <= 1}
          className="tactile-btn flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          <span>Next</span>
          <ArrowRight size={12} />
        </button>
      </div>
    </section>
  );
}
