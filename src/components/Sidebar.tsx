"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  MessageSquare,
  Users,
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
  CreditCard,
  Building2,
  Blocks,
  Bell,
  ShieldCheck,
  Hash,
  AtSign,
  Pin,
  Archive,
  X,
  Layers,
  HeartPulse,
} from "lucide-react";
import type { ChatSidebarFilter } from "@/data/chatData";

export type NavSection =
  | "Home"
  | "Projects"
  | "Marketing"
  | "Calendar"
  | "Finance"
  | "Medical Report"
  | "Profile"
  | "Billing"
  | "People"
  | "Company"
  | "Integrations"
  | "Notifications"
  | "Account"
  | "Support"
  | "Settings";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSearch: () => void;
  chatFilter: ChatSidebarFilter;
  onSelectChatFilter: (filter: ChatSidebarFilter) => void;
  onPreviewSection: (label: NavSection) => void;
}

const WORKSPACE_MENU: {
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

const CHAT_MENU: {
  id: ChatSidebarFilter;
  label: string;
  icon: typeof MessageSquare;
  badge?: string;
}[] = [
  { id: "all", label: "All messages", icon: MessageSquare, badge: "8" },
  { id: "direct", label: "Direct messages", icon: User, badge: "4" },
  { id: "channels", label: "Channels", icon: Hash, badge: "3" },
  { id: "mentions", label: "Mentions", icon: AtSign, badge: "1" },
  { id: "pinned", label: "Pinned", icon: Pin },
  { id: "archived", label: "Archived", icon: Archive },
];

const TEAM_MENU: {
  label: NavSection;
  href?: "/team/billing" | "/team/integrations";
  icon: typeof CreditCard;
}[] = [
  { label: "Billing", href: "/team/billing", icon: CreditCard },
  { label: "People", icon: Users },
  { label: "Company", icon: Building2 },
  { label: "Integrations", href: "/team/integrations", icon: Blocks },
  { label: "Notifications", icon: Bell },
  { label: "Account", icon: ShieldCheck },
];

const NFTR_COMPARISON_MENU: {
  label: string;
  href: "/nftr/treasury" | "/nftr/clinical";
  icon: typeof Layers;
}[] = [
  { label: "NFTR Treasury", href: "/nftr/treasury", icon: Layers },
  { label: "NFTR Clinical Ops", href: "/nftr/clinical", icon: HeartPulse },
];

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenSearch,
  chatFilter,
  onSelectChatFilter,
  onPreviewSection,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const mode: "home" | "chat" | "team" = pathname.startsWith("/team")
    ? "team"
    : pathname.startsWith("/chat")
    ? "chat"
    : "home";

  const isRouteActive = (href?: string) => {
    if (!href) return false;
    if (href === "/home" && (pathname === "/" || pathname.startsWith("/home"))) {
      return true;
    }
    return pathname.startsWith(href);
  };

  const sidebarInner = (isDrawer: boolean) => {
    const isCompact = !isDrawer && collapsed;
    const showWorkspaceBadgeHeader = mode === "team" || mode === "chat";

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
          {/* 3-Mode Top Rail Switcher (Home | Chat | Team) */}
          {!isCompact ? (
            <div
              className="flex items-center gap-1"
              style={{ height: "var(--primitive-control-height-default)" }}
            >
              {(
                [
                  { id: "home", label: "Home", href: "/home", icon: Home },
                  { id: "chat", label: "Chat", href: "/chat", icon: MessageSquare },
                  { id: "team", label: "Team", href: "/team/billing", icon: Users },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (!active) router.push(tab.href);
                      if (isDrawer) onCloseMobile();
                    }}
                    title={tab.label}
                    aria-label={`Switch to ${tab.label}`}
                    className="tactile-btn flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                    style={{
                      flex: active ? "1.35" : "0.7",
                      height: "var(--primitive-control-height-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      backgroundColor: active
                        ? "var(--semantic-surface-canvas)"
                        : "transparent",
                      border: active
                        ? "1px solid var(--semantic-border-default)"
                        : "1px solid transparent",
                      color: active
                        ? "var(--semantic-text-strong)"
                        : "var(--semantic-text-secondary)",
                      fontWeight: active
                        ? "var(--typography-font-weight-semibold)"
                        : "var(--typography-font-weight-medium)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                    }}
                  >
                    <Icon size={14} strokeWidth={1.7} />
                    {active && <span>{tab.label}</span>}
                  </button>
                );
              })}

              {isDrawer && (
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation"
                  className="tactile-btn ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] hover:bg-[var(--semantic-surface-control)] cursor-pointer"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5">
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
              <div className="flex flex-col items-center gap-1">
                {(
                  [
                    { id: "home", href: "/home", icon: Home, label: "Home" },
                    { id: "chat", href: "/chat", icon: MessageSquare, label: "Chat" },
                    { id: "team", href: "/team/billing", icon: Users, label: "Team" },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = mode === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => router.push(t.href)}
                      title={t.label}
                      aria-label={t.label}
                      className="tactile-btn flex h-7 w-8 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                      style={{
                        borderRadius: "var(--primitive-radius-dialog)",
                        backgroundColor: active
                          ? "var(--semantic-surface-canvas)"
                          : "transparent",
                        border: active
                          ? "1px solid var(--semantic-border-default)"
                          : "1px solid transparent",
                        color: active
                          ? "var(--semantic-brand-primary)"
                          : "var(--semantic-text-secondary)",
                      }}
                    >
                      <Icon size={14} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Workspace / User Identity Row */}
          <div
            className={`flex items-center ${
              isCompact ? "justify-center" : "justify-between"
            } gap-2`}
          >
            <div className="flex items-center gap-2 min-w-0">
              {showWorkspaceBadgeHeader ? (
                <div
                  className="flex shrink-0 items-center justify-center font-bold"
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-brand-primary)",
                    color: "var(--semantic-text-inverse)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                  title="CoreOps"
                >
                  C
                </div>
              ) : (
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
              )}

              {!isCompact && (
                <button
                  type="button"
                  onClick={() =>
                    onPreviewSection(
                      showWorkspaceBadgeHeader ? "Company" : "Profile"
                    )
                  }
                  className="tactile-btn flex items-center gap-1 truncate cursor-pointer hover:opacity-80"
                  style={{
                    color: "var(--semantic-text-strong)",
                    fontWeight: "var(--typography-font-weight-semibold)",
                    fontSize: "var(--typography-text-single-line-default-size)",
                  }}
                >
                  <span className="truncate">
                    {showWorkspaceBadgeHeader ? "CoreOps" : "Alex Morgan"}
                  </span>
                  <ChevronDown
                    size={13}
                    style={{ color: "var(--semantic-text-secondary)" }}
                  />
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

          {/* Primary Menu (Workspace / Chat / Team Mode) */}
          {mode === "chat" ? (
            <nav className="flex flex-col gap-1" aria-label="Chat navigation">
              {CHAT_MENU.map((item) => {
                const Icon = item.icon;
                const active = chatFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectChatFilter(item.id);
                      if (isDrawer) onCloseMobile();
                    }}
                    title={isCompact ? item.label : undefined}
                    className={`tactile-btn group relative flex items-center ${
                      isCompact ? "justify-center px-0" : "justify-between px-2.5"
                    } w-full cursor-pointer ${
                      active ? "" : "hover:bg-[var(--semantic-surface-control)]"
                    }`}
                    style={{
                      height: "var(--primitive-control-height-lg)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      backgroundColor: active
                        ? "var(--semantic-brand-primary)"
                        : "transparent",
                      color: active
                        ? "var(--semantic-text-inverse)"
                        : "var(--semantic-text-control)",
                      fontWeight: active
                        ? "var(--typography-font-weight-semibold)"
                        : "var(--typography-font-weight-medium)",
                    }}
                  >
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
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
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
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                          boxShadow: "var(--shadow-popover)",
                        }}
                      >
                        {item.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          ) : (
            <nav
              className="flex flex-col gap-1"
              aria-label={mode === "team" ? "Team navigation" : "Main navigation"}
            >
              {(mode === "team" ? TEAM_MENU : WORKSPACE_MENU).map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(item.href);
                const badge = "badge" in item ? item.badge : undefined;

                const sharedClass = `tactile-btn group relative flex items-center ${
                  isCompact ? "justify-center px-0" : "justify-between px-2.5"
                } w-full cursor-pointer no-underline ${
                  active ? "" : "hover:bg-[var(--semantic-surface-control)]"
                }`;

                const sharedStyle = {
                  height: "var(--primitive-control-height-lg)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor: active
                    ? "var(--semantic-brand-primary)"
                    : "transparent",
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
                    {!isCompact && badge && (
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
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                        }}
                      >
                        {badge}
                      </span>
                    )}
                    {isCompact && (
                      <span
                        className="pointer-events-none absolute left-full z-40 ml-2.5 whitespace-nowrap px-2 py-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        style={{
                          backgroundColor: "var(--semantic-surface-inverse)",
                          color: "var(--semantic-text-inverse)",
                          borderRadius: "var(--primitive-radius-control)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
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
          )}

          {/* NFTR COMPARISON Section (Isolated Dual-Platform Apple HIG Preview) */}
          <div
            className="flex flex-col gap-1 pt-3"
            style={{ borderTop: "1px solid var(--semantic-border-subtle)" }}
          >
            {!isCompact && (
              <div
                className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: "var(--semantic-text-muted)" }}
              >
                NFTR Comparison
              </div>
            )}
            <nav
              className="flex flex-col gap-1"
              aria-label="NFTR Comparison navigation"
            >
              {NFTR_COMPARISON_MENU.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      if (isDrawer) onCloseMobile();
                    }}
                    title={isCompact ? `${item.label} (NFTR)` : undefined}
                    aria-current={active ? "page" : undefined}
                    className={`tactile-btn group relative flex items-center ${
                      isCompact
                        ? "justify-center px-0"
                        : "justify-between px-2.5"
                    } w-full cursor-pointer no-underline ${
                      active ? "" : "hover:bg-[var(--semantic-surface-control)]"
                    }`}
                    style={{
                      height: "var(--primitive-control-height-lg)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      backgroundColor: active
                        ? "var(--semantic-brand-primary)"
                        : "transparent",
                      color: active
                        ? "var(--semantic-text-inverse)"
                        : "var(--semantic-text-control)",
                      fontWeight: active
                        ? "var(--typography-font-weight-semibold)"
                        : "var(--typography-font-weight-medium)",
                    }}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        size={16}
                        strokeWidth={1.65}
                        style={{
                          color: active
                            ? "var(--semantic-text-inverse)"
                            : "var(--semantic-brand-primary)",
                        }}
                      />
                      {!isCompact && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </span>
                    {!isCompact && (
                      <span
                        className="px-1.5 py-0.5 font-semibold tracking-wide shrink-0"
                        style={{
                          borderRadius: "var(--primitive-radius-control)",
                          backgroundColor: active
                            ? "rgba(255,255,255,0.22)"
                            : "var(--semantic-brand-subtle)",
                          color: active
                            ? "var(--semantic-text-inverse)"
                            : "var(--semantic-brand-ink)",
                          fontSize: "10px",
                          lineHeight: "12px",
                        }}
                      >
                        NFTR
                      </span>
                    )}
                    {isCompact && (
                      <span
                        className="pointer-events-none absolute left-full z-40 ml-2.5 whitespace-nowrap px-2 py-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        style={{
                          backgroundColor: "var(--semantic-surface-inverse)",
                          color: "var(--semantic-text-inverse)",
                          borderRadius: "var(--primitive-radius-control)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                          boxShadow: "var(--shadow-popover)",
                        }}
                      >
                        {item.label} (NFTR)
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Block */}
        <div className="flex flex-col gap-3 pt-4">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                onPreviewSection("Support");
                if (isDrawer) onCloseMobile();
              }}
              title={isCompact ? "Support" : undefined}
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
              <LifeBuoy
                size={16}
                strokeWidth={1.6}
                style={{ color: "var(--semantic-text-secondary)" }}
              />
              {!isCompact && <span className="truncate">Support</span>}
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
                  Support
                </span>
              )}
            </button>

            <Link
              href="/team/billing"
              onClick={() => {
                if (isDrawer) onCloseMobile();
              }}
              title={isCompact ? "Settings (Billing)" : undefined}
              className={`tactile-btn group relative flex items-center ${
                isCompact ? "justify-center px-0" : "gap-2.5 px-2.5"
              } w-full cursor-pointer no-underline hover:bg-[var(--semantic-surface-control)]`}
              style={{
                height: "var(--primitive-control-height-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                backgroundColor: "transparent",
                color: "var(--semantic-text-control)",
                fontWeight: "var(--typography-font-weight-medium)",
              }}
            >
              <Settings
                size={16}
                strokeWidth={1.6}
                style={{ color: "var(--semantic-text-secondary)" }}
              />
              {!isCompact && <span className="truncate">Settings</span>}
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
                  Settings
                </span>
              )}
            </Link>
          </div>

          {/* Footer Card */}
          <Link
            href={mode === "home" ? "/team/billing" : "/home"}
            onClick={() => {
              if (isDrawer) onCloseMobile();
            }}
            className={`tactile-btn flex items-center ${
              isCompact ? "justify-center p-1.5" : "justify-between p-2.5"
            } cursor-pointer no-underline hover:border-[var(--primitive-color-gray-token-light-1)]`}
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
            title={
              showWorkspaceBadgeHeader
                ? "Alex Morgan (hello@coreops.app)"
                : "CoreOps (hello@coreops.app)"
            }
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {showWorkspaceBadgeHeader ? (
                <div
                  className="flex shrink-0 items-center justify-center font-semibold"
                  style={{
                    width: "var(--primitive-control-height-default)",
                    height: "var(--primitive-control-height-default)",
                    borderRadius: "var(--primitive-radius-full)",
                    backgroundColor: "var(--semantic-brand-subtle)",
                    color: "var(--semantic-brand-ink)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  AM
                </div>
              ) : (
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
              )}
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
                    {showWorkspaceBadgeHeader ? "Alex Morgan" : "CoreOps"}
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
          </Link>
        </div>
      </div>
    );
  };

  return (
    <>
      <aside
        className="hidden lg:block shrink-0 sticky top-0 h-screen"
        style={{
          width: collapsed ? "72px" : "240px",
          transition: "width var(--duration-base) var(--ease-standard)",
        }}
      >
        {sidebarInner(false)}
      </aside>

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
