"use client";

import Link from "next/link";
import { Menu, Download, ChevronRight, Loader2 } from "lucide-react";
import { SETTINGS_TABS, type SettingsTab } from "@/data/billingData";

interface BillingTopbarProps {
  activeTab: SettingsTab;
  onSelectTab: (tab: SettingsTab) => void;
  onOpenMobileMenu: () => void;
  onDownloadAll: () => void;
  downloadingAll: boolean;
}

export function BillingTopbar({
  activeTab,
  onSelectTab,
  onOpenMobileMenu,
  onDownloadAll,
  downloadingAll,
}: BillingTopbarProps) {
  return (
    <header className="animate-enter flex flex-col gap-3">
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
            lineHeight: "var(--typography-text-single-line-small-line-height)",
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
            {activeTab}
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
          Settings
        </h1>

        <button
          type="button"
          onClick={onDownloadAll}
          disabled={downloadingAll}
          className="tactile-btn inline-flex items-center gap-2 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)] disabled:opacity-60"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-default-size)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          {downloadingAll ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Download size={14} style={{ color: "var(--semantic-text-secondary)" }} />
          )}
          <span>{downloadingAll ? "Preparing ZIP..." : "Download all invoices"}</span>
        </button>
      </div>

      {/* Settings Sub-Tabs */}
      <div
        className="flex items-center gap-5 overflow-x-auto"
        style={{
          borderBottom: "1px solid var(--semantic-border-default)",
        }}
        role="tablist"
        aria-label="Workspace settings sections"
      >
        {SETTINGS_TABS.map((tab) => {
          const isActive = activeTab === tab;
          const tabStyle = {
            color: isActive
              ? "var(--semantic-brand-primary)"
              : "var(--semantic-text-secondary)",
            fontSize: "var(--typography-text-single-line-default-size)",
            fontWeight: isActive
              ? "var(--typography-font-weight-semibold)"
              : "var(--typography-font-weight-medium)",
          };
          const underline = (
            <span
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] transition-all"
              style={{
                backgroundColor: isActive
                  ? "var(--semantic-brand-primary)"
                  : "transparent",
                transitionDuration: "var(--duration-fast)",
                transitionTimingFunction: "var(--ease-standard)",
                transform: isActive ? "scaleX(1)" : "scaleX(0)",
              }}
            />
          );

          if (tab === "Integrations") {
            return (
              <Link
                key={tab}
                href="/team/integrations"
                role="tab"
                aria-selected={isActive}
                className="tactile-btn relative shrink-0 pb-2.5 pt-1 cursor-pointer hover:text-[var(--semantic-text-strong)]"
                style={tabStyle}
              >
                {tab}
                {underline}
              </Link>
            );
          }

          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab)}
              className="tactile-btn relative shrink-0 pb-2.5 pt-1 cursor-pointer hover:text-[var(--semantic-text-strong)]"
              style={tabStyle}
            >
              {tab}
              {underline}
            </button>
          );
        })}
      </div>
    </header>
  );
}
