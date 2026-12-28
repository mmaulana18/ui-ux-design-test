"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Settings,
  Link2,
  MoreHorizontal,
  X,
  Check,
  ShieldCheck,
  RefreshCw,
  Unplug,
} from "lucide-react";
import {
  APP_CATEGORIES,
  type AppCategory,
  type AppIconKey,
  type IntegrationApp,
} from "@/data/integrationsData";

interface AppsGridSectionProps {
  apps: IntegrationApp[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onConnectApp: (appId: string) => void;
  onUpdateAppConfig: (
    appId: string,
    config: IntegrationApp["config"]
  ) => void;
  onDisconnectApp: (app: IntegrationApp) => void;
  onSyncApp: (app: IntegrationApp) => void;
}

function BrandLogo({ icon }: { icon: AppIconKey }) {
  switch (icon) {
    case "slack":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="9" width="7" height="3" rx="1.5" fill="var(--primitive-color-cyan-bright)" />
          <rect x="9" y="3" width="3" height="7" rx="1.5" fill="var(--primitive-color-green-bright)" />
          <rect x="14" y="12" width="7" height="3" rx="1.5" fill="var(--primitive-color-yellow-bright)" />
          <rect x="12" y="14" width="3" height="7" rx="1.5" fill="var(--primitive-color-red-bright)" />
        </svg>
      );
    case "teams":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="5"
            width="12"
            height="14"
            rx="2.5"
            stroke="var(--primitive-color-purple-base)"
            strokeWidth="2"
          />
          <path
            d="M6.5 9.5h5M9 9.5v5.5"
            stroke="var(--primitive-color-purple-base)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="18.5" cy="9" r="2.2" fill="var(--primitive-color-purple-bright)" />
          <path
            d="M16 14.5c0-1.2 1.1-2 2.5-2s2.5.8 2.5 2v2h-5v-2z"
            fill="var(--primitive-color-purple-bright)"
          />
        </svg>
      );
    case "discord":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M7.5 6.5c2.8-.8 6.2-.8 9 0l1.5 3.5c.8 2.3.9 4.8.2 7.2-1.8 1.2-3.6 1.8-5.4 1.8l-.8-1.5h-4l-.8 1.5c-1.8 0-3.6-.6-5.4-1.8-.7-2.4-.6-4.9.2-7.2L7.5 6.5z"
            stroke="var(--primitive-color-purple-bright)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="12.5" r="1.2" fill="var(--primitive-color-purple-bright)" />
          <circle cx="14.5" cy="12.5" r="1.2" fill="var(--primitive-color-purple-bright)" />
        </svg>
      );
    case "github":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.8a9.2 9.2 0 0 0-2.9 17.9c.5.1.6-.2.6-.5v-1.7c-2.6.6-3.1-1.1-3.1-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .8 1.5 2.2 1.1 2.7.8.1-.6.3-1.1.6-1.3-2-.2-4.2-1-4.2-4.5 0-1 .4-1.8 1-2.5-.1-.2-.4-1.2.1-2.4 0 0 .8-.3 2.5 1a8.7 8.7 0 0 1 4.6 0c1.7-1.3 2.5-1 2.5-1 .5 1.2.2 2.2.1 2.4.6.7 1 1.5 1 2.5 0 3.5-2.2 4.3-4.2 4.5.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A9.2 9.2 0 0 0 12 2.8z"
            stroke="var(--semantic-text-strong)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "gitlab":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 20.5 3.5 14l2.3-9 3 6.2h6.4l3-6.2 2.3 9L12 20.5z"
            stroke="var(--primitive-color-orange-base)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "issue-tracker":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke="var(--primitive-color-blue-bright)"
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="3" fill="var(--primitive-color-blue-bright)" />
          <path
            d="M12 4v3"
            stroke="var(--primitive-color-blue-bright)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "figma":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M9 3h3v6H9a3 3 0 1 1 0-6z" fill="var(--primitive-color-orange-base)" />
          <path d="M12 3h3a3 3 0 1 1 0 6h-3V3z" fill="var(--primitive-color-red-bright)" />
          <path d="M9 9h3v6H9a3 3 0 1 1 0-6z" fill="var(--primitive-color-purple-bright)" />
          <circle cx="15" cy="12" r="3" fill="var(--primitive-color-cyan-bright)" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3z" fill="var(--primitive-color-green-bright)" />
        </svg>
      );
    case "notion":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="2.5"
            stroke="var(--semantic-text-strong)"
            strokeWidth="1.8"
          />
          <path
            d="M8.5 16V8l7 8V8"
            stroke="var(--semantic-text-strong)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "google-drive":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M9.5 4h5l5.5 9.5-2.5 4.5h-11L4 13.5 9.5 4z"
            stroke="var(--primitive-color-green-base)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 18h11M14.5 4 9.5 13.5"
            stroke="var(--primitive-color-blue-bright)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "dropbox":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M7.5 4.5 3 7.5l4.5 3L12 7.5l-4.5-3zm9 0L12 7.5l4.5 3 4.5-3-4.5-3zM3 13.5l4.5 3 4.5-3-4.5-3-4.5 3zm13.5-3L12 13.5l4.5 3 4.5-3-4.5-3z"
            stroke="var(--primitive-color-blue-bright)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "okta":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke="var(--primitive-color-blue-base)"
            strokeWidth="2.4"
          />
          <circle
            cx="12"
            cy="12"
            r="3.2"
            stroke="var(--primitive-color-blue-bright)"
            strokeWidth="2"
          />
        </svg>
      );
    case "auth0":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3 5 6v5.5c0 4.6 3 8.1 7 9.5 4-1.4 7-4.9 7-9.5V6l-7-3z"
            stroke="var(--primitive-color-orange-base)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.5" r="2.2" fill="var(--primitive-color-orange-base)" />
        </svg>
      );
  }
}

export function AppsGridSection({
  apps,
  searchQuery,
  onSearchChange,
  onConnectApp,
  onUpdateAppConfig,
  onDisconnectApp,
  onSyncApp,
}: AppsGridSectionProps) {
  const [category, setCategory] = useState<AppCategory>("All");
  const [connectModalApp, setConnectModalApp] = useState<IntegrationApp | null>(
    null
  );
  const [configModalApp, setConfigModalApp] = useState<IntegrationApp | null>(
    null
  );
  const [draftConfig, setDraftConfig] = useState<IntegrationApp["config"] | null>(
    null
  );
  const [menuAppId, setMenuAppId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuAppId) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuAppId(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuAppId]);

  const connectedCount = useMemo(
    () => apps.filter((a) => a.connected).length,
    [apps]
  );

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesCat = category === "All" || app.category === category;
      const matchesQuery =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [apps, category, searchQuery]);

  const openConfigure = (app: IntegrationApp) => {
    setConfigModalApp(app);
    setDraftConfig({ ...app.config });
    setMenuAppId(null);
  };

  return (
    <section className="animate-enter stagger-1 flex flex-col gap-3">
      {/* Section Header */}
      <div className="flex flex-col gap-0.5">
        <h2
          className="m-0"
          style={{
            color: "var(--semantic-text-strong)",
            fontSize: "var(--typography-heading-xsmall-size)",
            lineHeight: "var(--typography-heading-xsmall-line-height)",
            fontWeight: "var(--typography-font-weight-semibold)",
          }}
        >
          Apps
        </h2>
        <p
          className="m-0"
          style={{
            color: "var(--semantic-text-secondary)",
            fontSize: "var(--typography-text-single-line-small-size)",
            lineHeight: "var(--typography-text-single-line-small-line-height)",
          }}
        >
          {connectedCount} of {apps.length} apps connected to CoreOps.
        </p>
      </div>

      {/* Category Filter Pills + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label="Filter apps by category"
        >
          {APP_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="tactile-btn px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  height: "var(--primitive-control-height-sm)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor: active
                    ? "var(--semantic-surface-control)"
                    : "transparent",
                  color: active
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-default-size)",
                  fontWeight: active
                    ? "var(--typography-font-weight-semibold)"
                    : "var(--typography-font-weight-medium)",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div
          className="flex items-center gap-2 px-2.5 w-full sm:w-[220px]"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-subtle)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <Search
            size={14}
            className="shrink-0"
            style={{ color: "var(--semantic-text-muted)" }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search apps"
            aria-label="Search apps"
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
              aria-label="Clear app search"
              className="cursor-pointer hover:opacity-75"
              style={{ color: "var(--semantic-text-muted)" }}
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* 12 App Cards Grid (3 cols on xl) */}
      {filteredApps.length === 0 ? (
        <div
          className="surface-card flex flex-col items-center justify-center gap-2 py-10 text-center"
          style={{ color: "var(--semantic-text-secondary)" }}
        >
          <p className="m-0 font-medium" style={{ color: "var(--semantic-text-strong)" }}>
            No apps match &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              onSearchChange("");
            }}
            className="tactile-btn px-3 py-1.5 cursor-pointer"
            style={{
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              backgroundColor: "var(--semantic-surface-canvas)",
              color: "var(--semantic-text-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredApps.map((app) => (
            <div
              key={app.id}
              className="surface-card flex flex-col justify-between gap-3 p-4"
            >
              <div className="flex flex-col gap-3">
                {/* Card Top: Logo + Name/Category + Connected Pill */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="flex shrink-0 items-center justify-center"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "var(--primitive-radius-dialog)",
                        backgroundColor: "var(--semantic-surface-subtle)",
                        border: "1px solid var(--semantic-border-default)",
                      }}
                    >
                      <BrandLogo icon={app.icon} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span
                        className="truncate"
                        style={{
                          color: "var(--semantic-text-strong)",
                          fontSize: "var(--typography-text-single-line-default-size)",
                          lineHeight: "var(--typography-text-single-line-default-line-height)",
                          fontWeight: "var(--typography-font-weight-semibold)",
                        }}
                      >
                        {app.name}
                      </span>
                      <span
                        style={{
                          color: "var(--semantic-text-secondary)",
                          fontSize: "var(--typography-text-single-line-small-size)",
                          lineHeight: "var(--typography-text-single-line-small-line-height)",
                        }}
                      >
                        {app.category}
                      </span>
                    </div>
                  </div>

                  {app.connected && (
                    <span
                      className="shrink-0 px-2 py-0.5"
                      style={{
                        backgroundColor: "var(--semantic-status-positive-subtle)",
                        color: "var(--semantic-status-positive-text)",
                        borderRadius: "var(--primitive-radius-control)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                        fontWeight: "var(--typography-font-weight-medium)",
                      }}
                    >
                      Connected
                    </span>
                  )}
                </div>

                {/* Description */}
                <p
                  className="m-0"
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "12px",
                    lineHeight: "17px",
                  }}
                >
                  {app.description}
                </p>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between gap-2 pt-1">
                {app.connected ? (
                  <>
                    <button
                      type="button"
                      onClick={() => openConfigure(app)}
                      className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                      style={{
                        height: "var(--primitive-control-height-sm)",
                        backgroundColor: "var(--semantic-surface-canvas)",
                        border: "1px solid var(--semantic-border-default)",
                        borderRadius: "var(--primitive-radius-dialog)",
                        color: "var(--semantic-text-control)",
                        fontSize: "12px",
                        fontWeight: "var(--typography-font-weight-medium)",
                      }}
                    >
                      <Settings
                        size={12}
                        style={{ color: "var(--semantic-text-secondary)" }}
                      />
                      <span>Configure</span>
                    </button>

                    <div
                      className="relative"
                      ref={menuAppId === app.id ? menuRef : null}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMenuAppId((cur) => (cur === app.id ? null : app.id))
                        }
                        aria-label={`More options for ${app.name}`}
                        className="tactile-btn flex h-7 w-7 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                        style={{
                          borderRadius: "var(--primitive-radius-control)",
                          color: "var(--semantic-text-secondary)",
                        }}
                      >
                        <MoreHorizontal size={14} />
                      </button>

                      {menuAppId === app.id && (
                        <div
                          className="animate-scale-in absolute right-0 bottom-8 z-30 w-40 p-1"
                          style={{
                            backgroundColor: "var(--semantic-surface-canvas)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            boxShadow: "var(--shadow-popover)",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => openConfigure(app)}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                            style={{
                              borderRadius: "var(--primitive-radius-control)",
                              color: "var(--semantic-text-strong)",
                            }}
                          >
                            <Settings size={12} />
                            <span>Configure</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuAppId(null);
                              onSyncApp(app);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                            style={{
                              borderRadius: "var(--primitive-radius-control)",
                              color: "var(--semantic-text-strong)",
                            }}
                          >
                            <RefreshCw size={12} />
                            <span>Sync now</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuAppId(null);
                              onDisconnectApp(app);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                            style={{
                              borderRadius: "var(--primitive-radius-control)",
                              color: "var(--semantic-status-critical)",
                            }}
                          >
                            <Unplug size={12} />
                            <span>Disconnect</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConnectModalApp(app)}
                    className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      height: "var(--primitive-control-height-sm)",
                      backgroundColor: "var(--semantic-surface-canvas)",
                      border: "1px solid var(--semantic-border-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      color: "var(--semantic-text-control)",
                      fontSize: "12px",
                      fontWeight: "var(--typography-font-weight-medium)",
                    }}
                  >
                    <Link2
                      size={12}
                      style={{ color: "var(--semantic-text-secondary)" }}
                    />
                    <span>Connect</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Connect App Permissions Modal */}
      {connectModalApp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Connect ${connectModalApp.name}`}
        >
          <div
            className="animate-backdrop fixed inset-0 backdrop-blur-[2px]"
            style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
            onClick={() => setConnectModalApp(null)}
          />
          <div
            className="animate-scale-in relative z-10 flex w-full max-w-[440px] flex-col gap-4 p-5"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-modal)",
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center"
                  style={{
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-surface-subtle)",
                    border: "1px solid var(--semantic-border-default)",
                  }}
                >
                  <BrandLogo icon={connectModalApp.icon} />
                </div>
                <div>
                  <h3
                    className="m-0 font-semibold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "15px",
                    }}
                  >
                    Connect {connectModalApp.name}
                  </h3>
                  <span
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "11px",
                    }}
                  >
                    CoreOps · {connectModalApp.category}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConnectModalApp(null)}
                aria-label="Close modal"
                className="tactile-btn flex h-7 w-7 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  color: "var(--semantic-text-secondary)",
                }}
              >
                <X size={15} />
              </button>
            </div>

            <p
              className="m-0 text-[12px] leading-[18px]"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              {connectModalApp.description} Authorizing will grant CoreOps the
              following workspace permissions:
            </p>

            <div
              className="flex flex-col gap-2 p-3"
              style={{
                backgroundColor: "var(--semantic-surface-subtle)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
              }}
            >
              {connectModalApp.permissions.map((perm) => (
                <div key={perm} className="flex items-start gap-2 text-[12px]">
                  <ShieldCheck
                    size={14}
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--semantic-brand-primary)" }}
                  />
                  <span style={{ color: "var(--semantic-text-primary)" }}>
                    {perm}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConnectModalApp(null)}
                className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  height: "var(--primitive-control-height-default)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor: "var(--semantic-surface-canvas)",
                  color: "var(--semantic-text-control)",
                  fontSize: "13px",
                  fontWeight: "var(--typography-font-weight-medium)",
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onConnectApp(connectModalApp.id);
                  setConnectModalApp(null);
                }}
                className="tactile-btn inline-flex items-center gap-1.5 px-3.5 cursor-pointer hover:opacity-95"
                style={{
                  height: "var(--primitive-control-height-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor: "var(--semantic-brand-primary)",
                  color: "var(--semantic-text-inverse)",
                  fontSize: "13px",
                  fontWeight: "var(--typography-font-weight-medium)",
                }}
              >
                <Check size={14} />
                <span>Authorize &amp; connect</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Configure Connected App Modal */}
      {configModalApp && draftConfig && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Configure ${configModalApp.name}`}
        >
          <div
            className="animate-backdrop fixed inset-0 backdrop-blur-[2px]"
            style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
            onClick={() => setConfigModalApp(null)}
          />
          <div
            className="animate-scale-in relative z-10 flex w-full max-w-[460px] flex-col gap-4 p-5"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-modal)",
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center"
                  style={{
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-surface-subtle)",
                    border: "1px solid var(--semantic-border-default)",
                  }}
                >
                  <BrandLogo icon={configModalApp.icon} />
                </div>
                <div>
                  <h3
                    className="m-0 font-semibold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "15px",
                    }}
                  >
                    Configure {configModalApp.name}
                  </h3>
                  <span
                    style={{
                      color: "var(--semantic-status-positive-text)",
                      fontSize: "11px",
                      fontWeight: 500,
                    }}
                  >
                    Connected · CoreOps
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfigModalApp(null)}
                aria-label="Close modal"
                className="tactile-btn flex h-7 w-7 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  color: "var(--semantic-text-secondary)",
                }}
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span
                  className="text-[11px] font-medium"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  Target workspace / channel
                </span>
                <input
                  type="text"
                  value={draftConfig.targetWorkspace}
                  onChange={(e) =>
                    setDraftConfig({
                      ...draftConfig,
                      targetWorkspace: e.target.value,
                    })
                  }
                  className="px-2.5 outline-none"
                  style={{
                    height: "var(--primitive-control-height-default)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-surface-canvas)",
                    color: "var(--semantic-text-strong)",
                    fontSize: "13px",
                  }}
                />
              </label>

              {(
                [
                  {
                    key: "autoSync",
                    title: "Real-time bidirectional sync",
                    desc: "Keep events and status changes synchronized automatically.",
                  },
                  {
                    key: "channelAlerts",
                    title: "Deliver activity notifications",
                    desc: "Push important workspace updates to the linked target.",
                  },
                  {
                    key: "auditMetadata",
                    title: "Include audit log metadata",
                    desc: "Record user attribution and timestamps for compliance.",
                  },
                ] as const
              ).map((item) => {
                const enabled = draftConfig[item.key];
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 p-2.5"
                    style={{
                      backgroundColor: "var(--semantic-surface-subtle)",
                      border: "1px solid var(--semantic-border-subtle)",
                      borderRadius: "var(--primitive-radius-dialog)",
                    }}
                  >
                    <div className="flex flex-col">
                      <span
                        className="text-[12px] font-medium"
                        style={{ color: "var(--semantic-text-strong)" }}
                      >
                        {item.title}
                      </span>
                      <span
                        className="text-[11px]"
                        style={{ color: "var(--semantic-text-secondary)" }}
                      >
                        {item.desc}
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() =>
                        setDraftConfig({
                          ...draftConfig,
                          [item.key]: !enabled,
                        })
                      }
                      className="relative h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer"
                      style={{
                        backgroundColor: enabled
                          ? "var(--semantic-brand-primary)"
                          : "var(--semantic-border-default)",
                      }}
                    >
                      <span
                        className="block h-3.5 w-3.5 rounded-full bg-white transition-transform"
                        style={{
                          transform: enabled
                            ? "translateX(19px)"
                            : "translateX(3px)",
                        }}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const target = configModalApp;
                  setConfigModalApp(null);
                  onDisconnectApp(target);
                }}
                className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                style={{
                  height: "var(--primitive-control-height-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-status-critical)",
                  fontSize: "12px",
                  fontWeight: "var(--typography-font-weight-medium)",
                }}
              >
                <Unplug size={13} />
                <span>Disconnect</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfigModalApp(null)}
                  className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                  style={{
                    height: "var(--primitive-control-height-default)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-surface-canvas)",
                    color: "var(--semantic-text-control)",
                    fontSize: "13px",
                    fontWeight: "var(--typography-font-weight-medium)",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateAppConfig(configModalApp.id, draftConfig);
                    setConfigModalApp(null);
                  }}
                  className="tactile-btn px-3.5 cursor-pointer hover:opacity-95"
                  style={{
                    height: "var(--primitive-control-height-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-brand-primary)",
                    color: "var(--semantic-text-inverse)",
                    fontSize: "13px",
                    fontWeight: "var(--typography-font-weight-medium)",
                  }}
                >
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
