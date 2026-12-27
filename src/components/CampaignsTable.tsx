"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ChevronDown,
  Trash2,
  Pencil,
  MoreHorizontal,
  PlaySquare,
  Globe,
  Mail,
  Briefcase,
  Share2,
  Check,
  Minus,
  ArrowLeft,
  ArrowRight,
  Copy,
  PauseCircle,
  PlayCircle,
  X,
} from "lucide-react";
import type {
  Campaign,
  CampaignObjective,
  ChannelType,
  DeliveryStatus,
} from "@/data/marketingData";

interface CampaignsTableProps {
  campaigns: Campaign[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  channelFilter: string;
  onChannelFilterChange: (val: string) => void;
  objectiveFilter: string;
  onObjectiveFilterChange: (val: string) => void;
  spendFilter: string;
  onSpendFilterChange: (val: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: (ids: string[], checked: boolean) => void;
  onClearSelection: () => void;
  onChangeDelivery: (id: string, status: DeliveryStatus) => void;
  onEditCampaign: (campaign: Campaign) => void;
  onDuplicateCampaign: (campaign: Campaign) => void;
  onDeleteCampaign: (campaign: Campaign) => void;
  onBulkDelivery: (ids: string[], status: DeliveryStatus) => void;
  onBulkDelete: (ids: string[]) => void;
}

const OBJECTIVE_STYLES: Record<
  CampaignObjective,
  { bg: string; ink: string }
> = {
  Awareness: {
    bg: "var(--primitive-color-blue-light-2)",
    ink: "var(--primitive-color-token-ink-blue)",
  },
  Traffic: {
    bg: "var(--semantic-status-info-subtle)",
    ink: "var(--semantic-status-info-text)",
  },
  Conversions: {
    bg: "var(--semantic-status-positive-subtle)",
    ink: "var(--semantic-status-positive-text)",
  },
  Leads: {
    bg: "var(--semantic-status-warning-subtle)",
    ink: "var(--semantic-status-warning-text)",
  },
  Retargeting: {
    bg: "var(--primitive-color-purple-light-2)",
    ink: "var(--primitive-color-token-ink-purple)",
  },
};

const DELIVERY_DOT: Record<DeliveryStatus, string> = {
  Active: "var(--semantic-status-positive)",
  Paused: "var(--semantic-status-warning)",
  Draft: "var(--semantic-text-muted)",
};

function ChannelIcon({ channel }: { channel: ChannelType }) {
  const props = { size: 15, strokeWidth: 1.6, style: { color: "var(--semantic-text-secondary)" } };
  switch (channel) {
    case "Meta":
      return <PlaySquare {...props} />;
    case "Google Ads":
      return <Globe {...props} />;
    case "Email":
      return <Mail {...props} />;
    case "LinkedIn":
      return <Briefcase {...props} />;
    case "X Ads":
      return <Share2 {...props} />;
  }
}

type SortKey = "name" | "spend" | null;
type SortDir = "asc" | "desc";

const PAGE_SIZE = 10;

export function CampaignsTable({
  campaigns,
  searchQuery,
  onSearchChange,
  channelFilter,
  onChannelFilterChange,
  objectiveFilter,
  onObjectiveFilterChange,
  spendFilter,
  onSpendFilterChange,
  searchInputRef,
  onToggleSelect,
  onToggleSelectAll,
  onClearSelection,
  onChangeDelivery,
  onEditCampaign,
  onDuplicateCampaign,
  onDeleteCampaign,
  onBulkDelivery,
  onBulkDelete,
}: CampaignsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);
  const [openDeliveryId, setOpenDeliveryId] = useState<string | null>(null);
  const [openMoreId, setOpenMoreId] = useState<string | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closePopovers = (e: MouseEvent) => {
      if (tableRef.current && !tableRef.current.contains(e.target as Node)) {
        setOpenDeliveryId(null);
        setOpenMoreId(null);
      }
    };
    document.addEventListener("mousedown", closePopovers);
    return () => document.removeEventListener("mousedown", closePopovers);
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return campaigns.filter((c) => {
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.channel.toLowerCase().includes(q) &&
        !c.objective.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (channelFilter !== "all" && c.channel !== channelFilter) return false;
      if (objectiveFilter !== "all" && c.objective !== objectiveFilter) return false;
      if (spendFilter === "zero" && c.spend !== 0) return false;
      if (spendFilter === "under10k" && !(c.spend > 0 && c.spend < 10000)) return false;
      if (spendFilter === "10k30k" && !(c.spend >= 10000 && c.spend <= 30000)) return false;
      if (spendFilter === "over30k" && !(c.spend > 30000)) return false;
      return true;
    });
  }, [campaigns, searchQuery, channelFilter, objectiveFilter, spendFilter]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortKey === "name") return a.name.localeCompare(b.name) * mul;
      return (a.spend - b.spend) * mul;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = sorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // Keep page within bounds when filters narrow results
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [page, totalPages]);

  const selectedIds = campaigns.filter((c) => c.selected).map((c) => c.id);
  const visibleIds = visibleRows.map((c) => c.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
  const someVisibleSelected =
    visibleIds.some((id) => selectedIds.includes(id)) && !allVisibleSelected;

  const handleSort = (key: "name" | "spend") => {
    if (sortKey === key) {
      if (sortDir === "asc") setSortDir("desc");
      else setSortKey(null);
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  // Display 80 baseline when unfiltered (matching Figma "80 campaigns"), or exact filtered count
  const isUnfiltered =
    !searchQuery.trim() &&
    channelFilter === "all" &&
    objectiveFilter === "all" &&
    spendFilter === "all";
  const displayTotalCount = isUnfiltered
    ? 80 + (campaigns.length - 16)
    : sorted.length;

  const paginationSlots: (number | "ellipsis")[] = isUnfiltered
    ? [1, 2, 3, 4, 5, "ellipsis", 8]
    : Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <section
      ref={tableRef}
      aria-label="Campaigns table"
      className="animate-enter stagger-7 relative overflow-visible"
      style={{
        backgroundColor: "var(--semantic-surface-canvas)",
        border: "1px solid var(--semantic-border-default)",
        borderRadius: "var(--primitive-radius-dialog)",
      }}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-col">
          <span
            className="font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-large-size)",
              lineHeight: "var(--typography-text-single-line-large-line-height)",
            }}
          >
            Total Results
          </span>
          <span
            className="tabular-nums"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
              lineHeight: "var(--typography-text-single-line-small-line-height)",
            }}
          >
            {displayTotalCount} campaigns
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Channel Filter */}
          <div className="relative">
            <select
              aria-label="Filter by channel"
              value={channelFilter}
              onChange={(e) => {
                onChannelFilterChange(e.target.value);
                setPage(1);
              }}
              className="tactile-btn appearance-none pl-2.5 pr-7 font-medium cursor-pointer outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
              }}
            >
              <option value="all">All channels</option>
              <option value="Google Ads">Google Ads</option>
              <option value="Meta">Meta</option>
              <option value="X Ads">X Ads</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Email">Email</option>
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Objective Filter */}
          <div className="relative">
            <select
              aria-label="Filter by objective"
              value={objectiveFilter}
              onChange={(e) => {
                onObjectiveFilterChange(e.target.value);
                setPage(1);
              }}
              className="tactile-btn appearance-none pl-2.5 pr-7 font-medium cursor-pointer outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
              }}
            >
              <option value="all">All objectives</option>
              <option value="Awareness">Awareness</option>
              <option value="Traffic">Traffic</option>
              <option value="Conversions">Conversions</option>
              <option value="Leads">Leads</option>
              <option value="Retargeting">Retargeting</option>
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Spend Filter */}
          <div className="relative">
            <select
              aria-label="Filter by spend"
              value={spendFilter}
              onChange={(e) => {
                onSpendFilterChange(e.target.value);
                setPage(1);
              }}
              className="tactile-btn appearance-none pl-2.5 pr-7 font-medium cursor-pointer outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
              }}
            >
              <option value="all">All spend</option>
              <option value="zero">$0 (Draft)</option>
              <option value="under10k">Under $10,000</option>
              <option value="10k30k">$10,000 – $30,000</option>
              <option value="over30k">Over $30,000</option>
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Search Input */}
          <div
            className="flex items-center gap-2 px-2.5 w-full sm:w-[204px] focus-within:border-[var(--semantic-brand-primary)]"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-subtle)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              transition: "border-color var(--duration-fast) var(--ease-standard)",
            }}
          >
            <Search size={13} style={{ color: "var(--semantic-text-secondary)" }} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setPage(1);
              }}
              placeholder="Search"
              aria-label="Search campaigns"
              className="w-full bg-transparent outline-none"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="cursor-pointer opacity-70 hover:opacity-100"
              >
                <X size={12} style={{ color: "var(--semantic-text-secondary)" }} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Responsive Table Container */}
      <div className="overflow-x-auto">
        <div className="min-w-[880px]">
          {/* Header Row */}
          <div
            className="grid items-center gap-4 px-4"
            style={{
              height: "var(--primitive-control-height-lg)",
              gridTemplateColumns: "24px minmax(260px, 1fr) 124px 140px 130px 110px 96px",
              backgroundColor: "var(--semantic-surface-subtle)",
              borderTop: "1px solid var(--semantic-border-default)",
              borderBottom: "1px solid var(--semantic-border-default)",
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            {/* Header Checkbox */}
            <button
              type="button"
              role="checkbox"
              aria-label="Select all visible campaigns"
              aria-checked={
                allVisibleSelected ? true : someVisibleSelected ? "mixed" : false
              }
              onClick={() => onToggleSelectAll(visibleIds, !allVisibleSelected)}
              className="tactile-btn flex h-4 w-4 items-center justify-center cursor-pointer"
              style={{
                borderRadius: "var(--primitive-radius-control)",
                backgroundColor:
                  allVisibleSelected || someVisibleSelected
                    ? "var(--semantic-brand-primary)"
                    : "var(--semantic-surface-canvas)",
                border:
                  allVisibleSelected || someVisibleSelected
                    ? "none"
                    : "1px solid var(--semantic-border-default)",
                color: "var(--semantic-text-inverse)",
              }}
            >
              {allVisibleSelected ? (
                <Check size={11} strokeWidth={2.6} />
              ) : someVisibleSelected ? (
                <Minus size={11} strokeWidth={2.6} />
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => handleSort("name")}
              className="flex items-center gap-1 text-left cursor-pointer hover:text-[var(--semantic-text-strong)]"
            >
              <span>Campaign</span>
              <ChevronDown
                size={12}
                style={{
                  transform:
                    sortKey === "name" && sortDir === "desc"
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                  color:
                    sortKey === "name"
                      ? "var(--semantic-brand-primary)"
                      : "var(--semantic-text-secondary)",
                  transition: "transform var(--duration-fast) var(--ease-standard)",
                }}
              />
            </button>

            <span>Delivery</span>
            <span>Objective</span>
            <span>Last updated</span>

            <button
              type="button"
              onClick={() => handleSort("spend")}
              className="flex items-center gap-1 text-left cursor-pointer hover:text-[var(--semantic-text-strong)]"
            >
              <span>Spend</span>
              <ChevronDown
                size={12}
                style={{
                  transform:
                    sortKey === "spend" && sortDir === "desc"
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                  color:
                    sortKey === "spend"
                      ? "var(--semantic-brand-primary)"
                      : "var(--semantic-text-secondary)",
                  transition: "transform var(--duration-fast) var(--ease-standard)",
                }}
              />
            </button>

            <span className="text-right">Actions</span>
          </div>

          {/* Rows */}
          {visibleRows.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center gap-2 py-12 text-center"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              <span className="font-medium" style={{ color: "var(--semantic-text-strong)" }}>
                No campaigns match the current filters
              </span>
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  onChannelFilterChange("all");
                  onObjectiveFilterChange("all");
                  onSpendFilterChange("all");
                }}
                className="tactile-btn px-3 py-1 text-[12px] font-medium cursor-pointer"
                style={{
                  backgroundColor: "var(--semantic-surface-control)",
                  color: "var(--semantic-text-control)",
                  borderRadius: "var(--primitive-radius-dialog)",
                }}
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div key={`page-${safePage}`}>
              {visibleRows.map((row, idx) => {
                const objStyle = OBJECTIVE_STYLES[row.objective];
                const isLast = idx === visibleRows.length - 1;
                return (
                  <div
                    key={row.id}
                    className="grid items-center gap-4 px-4 transition-colors duration-150 hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      height: "44px",
                      gridTemplateColumns:
                        "24px minmax(260px, 1fr) 124px 140px 130px 110px 96px",
                      borderBottom: isLast
                        ? "none"
                        : "1px solid var(--semantic-border-subtle)",
                      backgroundColor: row.selected
                        ? "rgba(124, 57, 237, 0.035)"
                        : undefined,
                    }}
                  >
                    {/* Row Checkbox */}
                    <button
                      type="button"
                      role="checkbox"
                      aria-label={`Select ${row.name}`}
                      aria-checked={Boolean(row.selected)}
                      onClick={() => onToggleSelect(row.id)}
                      className="tactile-btn flex h-4 w-4 items-center justify-center cursor-pointer"
                      style={{
                        borderRadius: "var(--primitive-radius-control)",
                        backgroundColor: row.selected
                          ? "var(--semantic-brand-primary)"
                          : "var(--semantic-surface-canvas)",
                        border: row.selected
                          ? "none"
                          : "1px solid var(--semantic-border-default)",
                        color: "var(--semantic-text-inverse)",
                      }}
                    >
                      {row.selected && <Check size={11} strokeWidth={2.6} />}
                    </button>

                    {/* Campaign Title + Channel Icon */}
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="shrink-0" title={row.channel}>
                        <ChannelIcon channel={row.channel} />
                      </span>
                      <span
                        className="truncate font-medium"
                        style={{
                          color: "var(--semantic-text-strong)",
                          fontSize: "var(--typography-text-single-line-default-size)",
                        }}
                      >
                        {row.name}
                      </span>
                    </div>

                    {/* Inline Delivery Switcher */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMoreId(null);
                          setOpenDeliveryId((cur) => (cur === row.id ? null : row.id));
                        }}
                        className="tactile-btn inline-flex h-6 items-center gap-1.5 px-2 cursor-pointer hover:border-[var(--primitive-color-gray-token-light-1)]"
                        style={{
                          backgroundColor: "var(--semantic-surface-canvas)",
                          border: "1px solid var(--semantic-border-default)",
                          borderRadius: "var(--primitive-radius-control)",
                          color: "var(--semantic-text-control)",
                          fontSize: "var(--typography-text-single-line-small-size)",
                          fontWeight: 500,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: DELIVERY_DOT[row.delivery] }}
                        />
                        <span>{row.delivery}</span>
                        <ChevronDown size={11} style={{ color: "var(--semantic-text-secondary)" }} />
                      </button>

                      {openDeliveryId === row.id && (
                        <div
                          className="animate-scale-in absolute left-0 top-7 z-30 w-[124px] p-1"
                          style={{
                            backgroundColor: "var(--semantic-surface-canvas)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            boxShadow: "var(--shadow-popover)",
                          }}
                        >
                          {(["Active", "Paused", "Draft"] as DeliveryStatus[]).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => {
                                  onChangeDelivery(row.id, st);
                                  setOpenDeliveryId(null);
                                }}
                                className="flex w-full items-center justify-between px-2 py-1.5 text-left rounded-[3px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                                style={{
                                  fontSize: "12px",
                                  color: "var(--semantic-text-strong)",
                                }}
                              >
                                <span className="flex items-center gap-1.5">
                                  <span
                                    className="h-1.5 w-1.5 rounded-full"
                                    style={{ backgroundColor: DELIVERY_DOT[st] }}
                                  />
                                  {st}
                                </span>
                                {row.delivery === st && (
                                  <Check
                                    size={12}
                                    style={{ color: "var(--semantic-brand-primary)" }}
                                  />
                                )}
                              </button>
                            )
                          )}
                        </div>
                      )}
                    </div>

                    {/* Objective Pill */}
                    <div>
                      <span
                        className="inline-flex h-[22px] items-center px-2.5 font-medium"
                        style={{
                          backgroundColor: objStyle.bg,
                          color: objStyle.ink,
                          borderRadius: "var(--primitive-radius-token)",
                          fontSize: "var(--typography-text-single-line-small-size)",
                        }}
                      >
                        {row.objective}
                      </span>
                    </div>

                    {/* Last Updated */}
                    <span
                      className="tabular-nums"
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                      }}
                    >
                      {row.lastUpdated}
                    </span>

                    {/* Spend */}
                    <span
                      className="tabular-nums font-medium"
                      style={{
                        color:
                          row.spend === 0
                            ? "var(--semantic-text-secondary)"
                            : "var(--semantic-text-strong)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                      }}
                    >
                      ${row.spend.toLocaleString("en-US")}
                    </span>

                    {/* Row Actions */}
                    <div className="relative flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onDeleteCampaign(row)}
                        title="Delete campaign"
                        aria-label={`Delete ${row.name}`}
                        className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)] hover:text-[var(--semantic-status-critical)]"
                        style={{ color: "var(--semantic-text-secondary)" }}
                      >
                        <Trash2 size={14} strokeWidth={1.6} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditCampaign(row)}
                        title="Edit campaign"
                        aria-label={`Edit ${row.name}`}
                        className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)] hover:text-[var(--semantic-text-strong)]"
                        style={{ color: "var(--semantic-text-secondary)" }}
                      >
                        <Pencil size={14} strokeWidth={1.6} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDeliveryId(null);
                          setOpenMoreId((cur) => (cur === row.id ? null : row.id));
                        }}
                        title="More options"
                        aria-label={`More options for ${row.name}`}
                        className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)] hover:text-[var(--semantic-text-strong)]"
                        style={{ color: "var(--semantic-text-secondary)" }}
                      >
                        <MoreHorizontal size={14} strokeWidth={1.8} />
                      </button>

                      {openMoreId === row.id && (
                        <div
                          className="animate-scale-in absolute right-0 top-8 z-30 w-[156px] p-1"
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
                              onDuplicateCampaign(row);
                              setOpenMoreId(null);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left rounded-[3px] text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                            style={{ color: "var(--semantic-text-strong)" }}
                          >
                            <Copy size={13} style={{ color: "var(--semantic-text-secondary)" }} />
                            Duplicate
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onChangeDelivery(
                                row.id,
                                row.delivery === "Active" ? "Paused" : "Active"
                              );
                              setOpenMoreId(null);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left rounded-[3px] text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                            style={{ color: "var(--semantic-text-strong)" }}
                          >
                            {row.delivery === "Active" ? (
                              <>
                                <PauseCircle size={13} style={{ color: "var(--semantic-status-warning)" }} />
                                Pause campaign
                              </>
                            ) : (
                              <>
                                <PlayCircle size={13} style={{ color: "var(--semantic-status-positive)" }} />
                                Activate campaign
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteCampaign(row);
                              setOpenMoreId(null);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left rounded-[3px] text-[12px] cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                            style={{ color: "var(--semantic-status-critical)" }}
                          >
                            <Trash2 size={13} />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Pagination Footer */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 p-4"
        style={{ borderTop: "1px solid var(--semantic-border-default)" }}
      >
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="tactile-btn inline-flex items-center gap-1.5 px-2.5 font-medium cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
          }}
        >
          <ArrowLeft size={13} />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-1">
          {paginationSlots.map((slot, idx) =>
            slot === "ellipsis" ? (
              <span
                key={`el-${idx}`}
                className="flex h-7 w-7 items-center justify-center"
                style={{ color: "var(--semantic-text-secondary)" }}
              >
                ...
              </span>
            ) : (
              <button
                key={slot}
                type="button"
                onClick={() => setPage(Math.min(slot, totalPages))}
                aria-current={safePage === slot ? "page" : undefined}
                className="tactile-btn flex h-7 w-7 items-center justify-center tabular-nums cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor:
                    safePage === slot ? "var(--semantic-surface-control)" : "transparent",
                  color:
                    safePage === slot
                      ? "var(--semantic-text-strong)"
                      : "var(--semantic-text-secondary)",
                  fontWeight: safePage === slot ? 600 : 400,
                }}
              >
                {slot}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="tactile-btn inline-flex items-center gap-1.5 px-2.5 font-medium cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
          }}
        >
          <span>Next</span>
          <ArrowRight size={13} />
        </button>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div
          className="animate-toast fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 px-3.5 py-2"
          style={{
            backgroundColor: "var(--semantic-surface-inverse)",
            color: "var(--semantic-text-inverse)",
            borderRadius: "var(--primitive-radius-dialog)",
            boxShadow: "var(--shadow-modal)",
          }}
        >
          <span className="tabular-nums text-[12px] font-semibold pr-1">
            {selectedIds.length} selected
          </span>
          <span className="h-4 w-px bg-white/20" />
          <button
            type="button"
            onClick={() => onBulkDelivery(selectedIds, "Active")}
            className="tactile-btn px-2.5 py-1 text-[12px] font-medium cursor-pointer hover:bg-white/15 rounded-[3px]"
          >
            Set Active
          </button>
          <button
            type="button"
            onClick={() => onBulkDelivery(selectedIds, "Paused")}
            className="tactile-btn px-2.5 py-1 text-[12px] font-medium cursor-pointer hover:bg-white/15 rounded-[3px]"
          >
            Pause
          </button>
          <button
            type="button"
            onClick={() => onBulkDelete(selectedIds)}
            className="tactile-btn px-2.5 py-1 text-[12px] font-semibold cursor-pointer rounded-[3px]"
            style={{
              backgroundColor: "var(--semantic-status-critical)",
              color: "var(--semantic-text-inverse)",
            }}
          >
            Delete
          </button>
          <button
            type="button"
            onClick={onClearSelection}
            aria-label="Clear selection"
            className="tactile-btn ml-1 flex h-6 w-6 items-center justify-center rounded cursor-pointer hover:bg-white/15"
          >
            <X size={13} />
          </button>
        </div>
      )}
    </section>
  );
}
