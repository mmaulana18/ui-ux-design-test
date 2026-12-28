"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  MessageSquare,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  FolderKanban,
  Megaphone,
  Calendar,
  Wallet,
  FileHeart,
  User,
  LifeBuoy,
  Settings,
  ChevronsUpDown,
  ChevronDown,
  X,
} from "lucide-react";

export type NavSection =
  | "Home"
  | "Projects"
  | "Marketing"
  | "Calendar"
  | "Finance"
  | "Medical Report"
  | "Profile"
  | "Support"
  | "Settings";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSearch: () => void;
  onPreviewSection: (label: NavSection) => void;
}

const MAIN_MENU: {
  label: NavSection;
  href?: "/home" | "/marketing" | "/finance" | "/medical-report";
  icon: typeof Home;
  badge?: string;
}[] = [
  { label: "Home", href: "/home", icon: Home, badge: "152" },
  { label: "Projects", icon: FolderKanban },
  { label: "Marketing", href: "/marketing", icon: Megaphone },
  { label: "Calendar", icon: Calendar },
  { label: "Finance", href: "/finance", icon: Wallet },
  { label: "Medical Report", href: "/medical-report", icon: FileHeart },
  { label: "Profile", icon: User },
];

const BOTTOM_MENU: { label: NavSection; icon: typeof LifeBuoy }[] = [
  { label: "Support", icon: LifeBuoy },
  { label: "Settings", icon: Settings },
];

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenSearch,
  onPreviewSection,
}: SidebarProps) {
  const pathname = usePathname();
  const [activeTopTab, setActiveTopTab] = useState<"home" | "messages" | "workspace">("home");

  const isRouteActive = (href?: string) => {
    if (!href) return false;
    if (href === "/home" && (pathname === "/" || pathname.startsWith("/home"))) {
      return true;
    }
    return pathname.startsWith(href);
  };

  const sidebarInner = (isDrawer: boolean) => {
    const isCompact = !isDrawer && collapsed;
    return (
      <div
        className="flex h-full flex-col justify-between select-none"
        style={{
          backgroundColor: "var(--semantic-surface-subtle)",
          borderRight: "1px solid var(--semantic-border-default)",
          padding: isCompact ? "16px 12px" : "16px",
        }}
      >
        {/* Top Block */}
        <div className="flex flex-col gap-4">
          {/* Top 3 Icon Tabs */}
          {!isCompact ? (
            <div
              className="flex items-center gap-1"
              style={{ height: "var(--primitive-control-height-default)" }}
            >
              {[
                { id: "home" as const, icon: Home, label: "Overview" },
                { id: "messages" as const, icon: MessageSquare, label: "Messages" },
                { id: "workspace" as const, icon: LayoutGrid, label: "Workspace" },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTopTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTopTab(tab.id)}
                    title={tab.label}
                    aria-label={tab.label}
                    className="tactile-btn flex flex-1 items-center justify-center cursor-pointer"
                    style={{
                      height: "var(--primitive-control-height-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      backgroundColor: active ? "var(--semantic-surface-canvas)" : "transparent",
                      border: active
                        ? "1px solid var(--semantic-border-default)"
                        : "1px solid transparent",
                      color: active
                        ? "var(--semantic-text-strong)"
                        : "var(--semantic-text-secondary)",
                    }}
                  >
                    <Icon size={15} strokeWidth={1.6} />
                  </button>
                );
              })}
              {isDrawer && (
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation"
                  className="tactile-btn ml-1 flex h-8 w-8 items-center justify-center rounded-[6px] hover:bg-[var(--semantic-surface-control)] cursor-pointer"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          ) : (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={onToggleCollapse}
                title="Expand sidebar"
                aria-label="Expand sidebar"
                className="tactile-btn flex h-8 w-8 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-dialog)",
                  border: "1px solid var(--semantic-border-default)",
                  backgroundColor: "var(--semantic-surface-canvas)",
                  color: "var(--semantic-text-control)",
                }}
              >
                <PanelLeftOpen size={15} />
              </button>
            </div>
          )}

          {/* User Profile Row */}
          <div
            className={`flex items-center ${isCompact ? "justify-center" : "justify-between"} gap-2`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div
                className="flex shrink-0 items-center justify-center font-semibold"
                style={{
                  width: "var(--primitive-control-height-sm)",
                  height: "var(--primitive-control-height-sm)",
                  borderRadius: "var(--primitive-radius-full)",
                  backgroundColor: "var(--semantic-brand-subtle)",
                  color: "var(--semantic-brand-ink)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                  border: "1px solid var(--semantic-border-avatar)",
                }}
                title="Alex Morgan"
              >
                AM
              </div>
              {!isCompact && (
                <button
                  type="button"
                  onClick={() => onPreviewSection("Profile")}
                  className="tactile-btn flex items-center gap-1 truncate cursor-pointer hover:opacity-80"
                  style={{
                    color: "var(--semantic-text-strong)",
                    fontWeight: "var(--typography-font-weight-semibold)",
                    fontSize: "var(--typography-text-single-line-default-size)",
                  }}
                >
                  <span className="truncate">Alex Morgan</span>
                  <ChevronDown size={13} style={{ color: "var(--semantic-text-secondary)" }} />
                </button>
              )}
            </div>
            {!isCompact && !isDrawer && (
              <button
                type="button"
                onClick={onToggleCollapse}
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
                className="tactile-btn flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{ color: "var(--semantic-text-secondary)" }}
              >
                <PanelLeftClose size={15} strokeWidth={1.6} />
              </button>
            )}
          </div>

          {/* Quick Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            title="Quick Search (⌘K / ⌘L)"
            className={`tactile-btn flex items-center ${
              isCompact ? "justify-center px-0" : "justify-between px-2.5"
            } w-full cursor-pointer hover:border-[var(--primitive-color-gray-token-light-1)]`}
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Search size={14} style={{ color: "var(--semantic-text-muted)" }} />
              {!isCompact && (
                <span
                  className="truncate"
                  style={{
                    color: "var(--semantic-text-muted)",
                    fontSize: "var(--typography-text-single-line-default-size)",
                  }}
                >
                  Quick Search
                </span>
              )}
            </span>
            {!isCompact && (
              <kbd
                className="shrink-0 px-1.5 py-0.5 font-medium"
                style={{
                  backgroundColor: "var(--semantic-surface-control)",
                  color: "var(--semantic-text-secondary)",
                  borderRadius: "var(--primitive-radius-control)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                  lineHeight: "12px",
                }}
              >
                ⌘L
              </kbd>
            )}
          </button>

          {/* Primary Menu */}
          <nav className="flex flex-col gap-1" aria-label="Main navigation">
            {MAIN_MENU.map((item) => {
              const Icon = item.icon;
              const active = isRouteActive(item.href);

              const sharedClass = `tactile-btn group relative flex items-center ${
                isCompact ? "justify-center px-0" : "justify-between px-2.5"
              } w-full cursor-pointer no-underline ${
                active ? "" : "hover:bg-[var(--semantic-surface-control)]"
              }`;

              const sharedStyle = {
                height: "var(--primitive-control-height-lg)",
                borderRadius: "var(--primitive-radius-dialog)",
                backgroundColor: active ? "var(--semantic-brand-primary)" : "transparent",
                color: active
                  ? "var(--semantic-text-inverse)"
                  : "var(--semantic-text-control)",
                fontWeight: active
                  ? "var(--typography-font-weight-semibold)"
                  : "var(--typography-font-weight-medium)",
              } as const;

              const innerContent = (
                <>
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      size={16}
                      strokeWidth={1.65}
                      style={{
                        color: active
                          ? "var(--semantic-text-inverse)"
                          : "var(--semantic-text-secondary)",
                      }}
                    />
                    {!isCompact && <span className="truncate">{item.label}</span>}
                  </span>
                  {!isCompact && item.badge && (
                    <span
                      className="px-1.5 py-0.5 tabular-nums font-medium"
                      style={{
                        borderRadius: "var(--primitive-radius-token)",
                        backgroundColor: active
                          ? "rgba(255,255,255,0.2)"
                          : "var(--semantic-surface-control)",
                        color: active
                          ? "var(--semantic-text-inverse)"
                          : "var(--semantic-text-secondary)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isCompact && (
                    <span
                      className="pointer-events-none absolute left-full z-40 ml-2.5 whitespace-nowrap px-2 py-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      style={{
                        backgroundColor: "var(--semantic-surface-inverse)",
                        color: "var(--semantic-text-inverse)",
                        borderRadius: "var(--primitive-radius-control)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                        boxShadow: "var(--shadow-popover)",
                      }}
                    >
                      {item.label}
                    </span>
                  )}
                </>
              );

              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      if (isDrawer) onCloseMobile();
                    }}
                    title={isCompact ? item.label : undefined}
                    className={sharedClass}
                    style={sharedStyle}
                    aria-current={active ? "page" : undefined}
                  >
                    {innerContent}
                  </Link>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    onPreviewSection(item.label);
                    if (isDrawer) onCloseMobile();
                  }}
                  title={isCompact ? item.label : undefined}
                  className={sharedClass}
                  style={sharedStyle}
                >
                  {innerContent}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Block */}
        <div className="flex flex-col gap-3 pt-4">
          <div className="flex flex-col gap-1">
            {BOTTOM_MENU.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    onPreviewSection(item.label);
                    if (isDrawer) onCloseMobile();
                  }}
                  title={isCompact ? item.label : undefined}
                  className={`tactile-btn group relative flex items-center ${
                    isCompact ? "justify-center px-0" : "gap-2.5 px-2.5"
                  } w-full cursor-pointer hover:bg-[var(--semantic-surface-control)]`}
                  style={{
                    height: "var(--primitive-control-height-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "transparent",
                    color: "var(--semantic-text-control)",
                    fontWeight: "var(--typography-font-weight-medium)",
                  }}
                >
                  <Icon
                    size={16}
                    strokeWidth={1.6}
                    style={{ color: "var(--semantic-text-secondary)" }}
                  />
                  {!isCompact && <span className="truncate">{item.label}</span>}
                  {isCompact && (
                    <span
                      className="pointer-events-none absolute left-full z-40 ml-2.5 whitespace-nowrap px-2 py-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      style={{
                        backgroundColor: "var(--semantic-surface-inverse)",
                        color: "var(--semantic-text-inverse)",
                        borderRadius: "var(--primitive-radius-control)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                        boxShadow: "var(--shadow-popover)",
                      }}
                    >
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Workspace Switcher Card */}
          <div
            className={`tactile-btn flex items-center ${
              isCompact ? "justify-center p-1.5" : "justify-between p-2.5"
            } cursor-pointer hover:border-[var(--primitive-color-gray-token-light-1)]`}
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
            title="CoreOps (hello@coreops.app)"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="flex shrink-0 items-center justify-center font-bold"
                style={{
                  width: "var(--primitive-control-height-default)",
                  height: "var(--primitive-control-height-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor: "var(--semantic-brand-primary)",
                  color: "var(--semantic-text-inverse)",
                  fontSize: "var(--typography-text-single-line-default-size)",
                }}
              >
                C
              </div>
              {!isCompact && (
                <div className="flex flex-col min-w-0">
                  <span
                    className="truncate font-semibold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                      lineHeight: "16px",
                    }}
                  >
                    CoreOps
                  </span>
                  <span
                    className="truncate"
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                      lineHeight: "14px",
                    }}
                  >
                    hello@coreops.app
                  </span>
                </div>
              )}
            </div>
            {!isCompact && (
              <ChevronsUpDown
                size={14}
                className="shrink-0"
                style={{ color: "var(--semantic-text-secondary)" }}
              />
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        className="hidden lg:block shrink-0 sticky top-0 h-screen"
        style={{
          width: collapsed ? "72px" : "240px",
          transition: "width var(--duration-base) var(--ease-standard)",
        }}
      >
        {sidebarInner(false)}
      </aside>

      {/* Mobile/Tablet slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="animate-backdrop fixed inset-0 backdrop-blur-[2px]"
            style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-[260px] max-w-[85vw] animate-scale-in">
            {sidebarInner(true)}
          </aside>
        </div>
      )}
    </>
  );
}
