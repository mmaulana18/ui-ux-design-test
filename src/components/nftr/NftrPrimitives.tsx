"use client";

import React from "react";
import Link from "next/link";
import {
  Check,
  Minus,
  X,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Info,
  Laptop,
  Smartphone,
  ArrowRight,
  Menu,
  Loader2,
} from "lucide-react";
import { useAppShell } from "@/components/AppShell";

export type NftrPlatform = "macos" | "ios";

export interface NftrToastItem {
  id: string;
  tone: "positive" | "critical" | "warning" | "neutral";
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function iconStroke(platform: NftrPlatform): number {
  return platform === "macos" ? 1.5 : 1.75;
}

export function iconPx(platform: NftrPlatform, small = false): number {
  if (small) return platform === "macos" ? 12 : 14;
  return platform === "macos" ? 16 : 20;
}

/* ============================================================================
 * Comparison Bar Mini (Platform Switcher + Quick Compare vs Airtable)
 * ============================================================================ */
export function NftrComparisonBar({
  platform,
  onPlatformChange,
  compareHref,
  compareLabel,
}: {
  platform: NftrPlatform;
  onPlatformChange: (p: NftrPlatform) => void;
  compareHref: string;
  compareLabel: string;
}) {
  const { openMobileMenu } = useAppShell();
  const sw = iconStroke(platform);

  return (
    <div
      className="nftr-card flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 animate-enter"
      style={{
        backgroundColor: "var(--nftr-semantic-surface-subtle)",
      }}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={openMobileMenu}
          aria-label="Open menu"
          className="lg:hidden nftr-btn nftr-focusable flex h-8 w-8 items-center justify-center cursor-pointer"
          style={{
            borderRadius: "var(--nftr-r-ctrl)",
            border: "1px solid var(--nftr-semantic-border-default)",
            backgroundColor: "var(--nftr-semantic-surface-canvas)",
            color: "var(--nftr-semantic-text-control)",
          }}
        >
          <Menu size={16} strokeWidth={sw} />
        </button>

        <span
          className="inline-flex items-center px-2 py-0.5 font-semibold tracking-wide shrink-0"
          style={{
            backgroundColor: "var(--nftr-primitives-color-purple-light-2)",
            color: "var(--nftr-primitives-color-token-ink-purple)",
            borderRadius: "var(--nftr-r-pill-rounded)",
            fontSize: "11px",
            lineHeight: "16px",
          }}
        >
          NFTR DS
        </span>

        <span
          className="truncate font-medium"
          style={{
            color: "var(--nftr-semantic-text-strong)",
            fontSize: "12px",
          }}
        >
          {platform === "macos"
            ? "macOS Desktop · 32px controls · 13pt body · r=6/10/12 · Flat Hairline"
            : "iOS Touch · 44px controls · 17pt body · r=12/16/22 · 2-Layer Focus"}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Live Platform Switcher */}
        <div
          className="inline-flex items-center p-0.5"
          role="tablist"
          aria-label="NFTR Platform Switcher"
          style={{
            backgroundColor: "var(--nftr-semantic-surface-control)",
            border: "1px solid var(--nftr-semantic-border-default)",
            borderRadius: "var(--nftr-r-ctrl)",
          }}
        >
          {(
            [
              { id: "macos", label: "macOS Desktop", Icon: Laptop },
              { id: "ios", label: "iOS Touch", Icon: Smartphone },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = platform === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onPlatformChange(id)}
                className="nftr-btn nftr-focusable inline-flex items-center gap-1.5 px-2.5 py-1 cursor-pointer"
                style={{
                  borderRadius: "4px",
                  backgroundColor: active
                    ? "var(--nftr-semantic-surface-canvas)"
                    : "transparent",
                  color: active
                    ? "var(--nftr-semantic-text-strong)"
                    : "var(--nftr-semantic-text-secondary)",
                  fontWeight: active ? 600 : 500,
                  fontSize: "12px",
                  lineHeight: "16px",
                }}
              >
                <Icon size={13} strokeWidth={1.6} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Compare Link */}
        <Link
          href={compareHref}
          className="nftr-btn nftr-focusable inline-flex items-center gap-1.5 px-2.5 py-1.5 no-underline cursor-pointer"
          style={{
            backgroundColor: "var(--nftr-semantic-surface-canvas)",
            border: "1px solid var(--nftr-semantic-border-default)",
            borderRadius: "var(--nftr-r-ctrl)",
            color: "var(--nftr-semantic-brand-primary)",
            fontWeight: 600,
            fontSize: "12px",
            lineHeight: "16px",
          }}
        >
          <span>{compareLabel}</span>
          <ArrowRight size={13} strokeWidth={1.7} />
        </Link>
      </div>
    </div>
  );
}

/* ============================================================================
 * Button
 * ============================================================================ */
export function NftrButton({
  variant = "secondary",
  size = "md",
  platform,
  leftIcon,
  rightIcon,
  children,
  className = "",
  disabled,
  loading,
  type = "button",
  onClick,
  style,
}: {
  variant?: "primary" | "secondary" | "ghost" | "subtle" | "destructive";
  size?: "sm" | "md" | "lg";
  platform: NftrPlatform;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  style?: React.CSSProperties;
}) {
  const heightVar =
    size === "sm"
      ? "var(--nftr-ctrl-sm)"
      : size === "lg"
      ? "var(--nftr-ctrl-lg)"
      : "var(--nftr-ctrl-md)";

  const padX =
    size === "sm"
      ? "var(--nftr-btn-px-sm)"
      : size === "lg"
      ? "16px"
      : "var(--nftr-btn-px)";

  const stylesByVariant: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: loading
        ? "var(--nftr-semantic-brand-primary-hover)"
        : "var(--nftr-semantic-brand-primary)",
      color: "var(--nftr-semantic-text-inverse)",
      border: "1px solid transparent",
    },
    destructive: {
      backgroundColor: "var(--nftr-semantic-status-critical)",
      color: "var(--nftr-semantic-text-inverse)",
      border: "1px solid transparent",
    },
    secondary: {
      backgroundColor: "var(--nftr-semantic-surface-canvas)",
      color: "var(--nftr-semantic-text-strong)",
      border: "1px solid var(--nftr-semantic-border-default)",
    },
    subtle: {
      backgroundColor: "var(--nftr-semantic-surface-control)",
      color: "var(--nftr-semantic-text-strong)",
      border: "1px solid transparent",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--nftr-semantic-text-control)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`nftr-btn nftr-focusable inline-flex items-center justify-center whitespace-nowrap font-semibold cursor-pointer disabled:cursor-not-allowed ${className}`}
      style={{
        height: heightVar,
        paddingLeft: padX,
        paddingRight: padX,
        gap: "var(--nftr-btn-gap)",
        borderRadius: "var(--nftr-r-ctrl)",
        fontSize:
          size === "sm" && platform === "ios"
            ? "13px"
            : "var(--nftr-fs-headline)",
        lineHeight: "var(--nftr-lh-headline)",
        ...(disabled
          ? {
              backgroundColor: "var(--nftr-semantic-surface-control)",
              color: "var(--nftr-semantic-text-muted)",
              border: "1px solid var(--nftr-semantic-border-subtle)",
            }
          : stylesByVariant[variant]),
        ...style,
      }}
    >
      {loading ? (
        <Loader2
          size={iconPx(platform)}
          strokeWidth={iconStroke(platform)}
          className="animate-spin"
        />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}

/* ============================================================================
 * Icon Button
 * ============================================================================ */
export function NftrIconButton({
  variant = "outline",
  size = "md",
  showBadge = false,
  ariaLabel,
  onClick,
  children,
}: {
  variant?: "outline" | "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  showBadge?: boolean;
  ariaLabel: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const dim =
    size === "sm"
      ? "var(--nftr-ctrl-sm)"
      : size === "lg"
      ? "var(--nftr-ctrl-lg)"
      : "var(--nftr-ctrl-md)";

  const vStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--nftr-semantic-brand-primary)",
          color: "var(--nftr-semantic-text-inverse)",
          border: "1px solid transparent",
        }
      : variant === "outline"
      ? {
          backgroundColor: "var(--nftr-semantic-surface-canvas)",
          color: "var(--nftr-semantic-text-control)",
          border: "1px solid var(--nftr-semantic-border-default)",
        }
      : {
          backgroundColor: "transparent",
          color: "var(--nftr-semantic-text-control)",
          border: "1px solid transparent",
        };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className="nftr-btn nftr-focusable relative inline-flex shrink-0 items-center justify-center cursor-pointer hover:opacity-90"
      style={{
        width: dim,
        height: dim,
        borderRadius: "var(--nftr-r-ctrl)",
        ...vStyle,
      }}
    >
      {children}
      {showBadge && (
        <span
          className="absolute rounded-full"
          style={{
            top: "5px",
            right: "5px",
            width: "6px",
            height: "6px",
            backgroundColor: "var(--nftr-semantic-status-critical)",
          }}
        />
      )}
    </button>
  );
}

/* ============================================================================
 * Pill Badge
 * ============================================================================ */
export function NftrPillBadge({
  tone = "neutral",
  shape = "pill",
  dot = false,
  children,
}: {
  tone?: "positive" | "critical" | "warning" | "info" | "purple" | "cyan" | "neutral";
  shape?: "pill" | "rounded";
  dot?: boolean;
  children: React.ReactNode;
}) {
  const palette: Record<string, { bg: string; fg: string; dot: string }> = {
    positive: {
      bg: "var(--nftr-primitives-color-green-light-2)",
      fg: "var(--nftr-primitives-color-token-ink-green)",
      dot: "var(--nftr-primitives-color-green-bright)",
    },
    critical: {
      bg: "var(--nftr-primitives-color-red-light-2)",
      fg: "var(--nftr-primitives-color-token-ink-red)",
      dot: "var(--nftr-primitives-color-red-base)",
    },
    warning: {
      bg: "var(--nftr-primitives-color-yellow-light-2)",
      fg: "var(--nftr-primitives-color-token-ink-yellow)",
      dot: "var(--nftr-primitives-color-yellow-bright)",
    },
    info: {
      bg: "var(--nftr-primitives-color-blue-light-2)",
      fg: "var(--nftr-primitives-color-token-ink-blue)",
      dot: "var(--nftr-primitives-color-blue-bright)",
    },
    purple: {
      bg: "var(--nftr-primitives-color-purple-light-2)",
      fg: "var(--nftr-primitives-color-token-ink-purple)",
      dot: "var(--nftr-primitives-color-purple-base)",
    },
    cyan: {
      bg: "var(--nftr-primitives-color-cyan-light-2)",
      fg: "var(--nftr-primitives-color-token-ink-cyan)",
      dot: "var(--nftr-primitives-color-cyan-bright)",
    },
    neutral: {
      bg: "var(--nftr-semantic-surface-control)",
      fg: "var(--nftr-semantic-text-secondary)",
      dot: "var(--nftr-semantic-text-muted)",
    },
  };
  const p = palette[tone];

  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium"
      style={{
        height: "24px",
        paddingLeft: "8px",
        paddingRight: "8px",
        backgroundColor: p.bg,
        color: p.fg,
        borderRadius:
          shape === "pill" ? "9999px" : "var(--nftr-r-pill-rounded)",
        fontSize: "var(--nftr-fs-footnote)",
        lineHeight: "var(--nftr-lh-footnote)",
      }}
    >
      {dot && (
        <span
          className="inline-block rounded-full"
          style={{ width: "6px", height: "6px", backgroundColor: p.dot }}
        />
      )}
      {children}
    </span>
  );
}

/* ============================================================================
 * Checkbox (16x16 macOS / 20x20 iOS)
 * ============================================================================ */
export function NftrCheckbox({
  checked,
  indeterminate = false,
  label,
  onChange,
}: {
  checked: boolean;
  indeterminate?: boolean;
  label?: string;
  onChange: () => void;
}) {
  const active = checked || indeterminate;
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? "mixed" : checked}
        onClick={onChange}
        className="nftr-btn nftr-focusable inline-flex shrink-0 items-center justify-center cursor-pointer"
        style={{
          width: "var(--nftr-checkbox-sz)",
          height: "var(--nftr-checkbox-sz)",
          borderRadius: "var(--nftr-checkbox-r)",
          backgroundColor: active
            ? "var(--nftr-semantic-brand-primary)"
            : "var(--nftr-semantic-surface-canvas)",
          border: active
            ? "1px solid var(--nftr-semantic-brand-primary)"
            : "1px solid var(--nftr-semantic-border-default)",
          color: "var(--nftr-semantic-text-inverse)",
        }}
      >
        {indeterminate ? (
          <Minus size={12} strokeWidth={2.2} />
        ) : checked ? (
          <Check size={12} strokeWidth={2.2} />
        ) : null}
      </button>
      {label && (
        <span
          style={{
            color: "var(--nftr-semantic-text-strong)",
            fontSize: "var(--nftr-fs-body)",
            lineHeight: "var(--nftr-lh-body)",
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
}

/* ============================================================================
 * Switch (38x22 macOS / 51x31 iOS, shadow/sm ONLY on Thumb)
 * ============================================================================ */
export function NftrSwitch({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label?: string;
  onChange: () => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className="nftr-btn nftr-focusable relative inline-flex shrink-0 items-center p-[2px] cursor-pointer"
        style={{
          width: "var(--nftr-toggle-w)",
          height: "var(--nftr-toggle-h)",
          borderRadius: "9999px",
          backgroundColor: checked
            ? "var(--nftr-semantic-brand-primary)"
            : "var(--nftr-semantic-border-default)",
          border: "none",
          justifyContent: checked ? "flex-end" : "flex-start",
        }}
      >
        <span
          className="block rounded-full transition-all"
          style={{
            width: "var(--nftr-toggle-thumb)",
            height: "var(--nftr-toggle-thumb)",
            backgroundColor: "var(--nftr-semantic-surface-canvas)",
            boxShadow: "var(--nftr-shadow-sm)",
          }}
        />
      </button>
      {label && (
        <span
          style={{
            color: "var(--nftr-semantic-text-strong)",
            fontSize: "var(--nftr-fs-body)",
            lineHeight: "var(--nftr-lh-body)",
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
}

/* ============================================================================
 * Radio Card
 * ============================================================================ */
export function NftrRadioCard({
  selected,
  title,
  description,
  onSelect,
}: {
  selected: boolean;
  title: string;
  description: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className="nftr-btn nftr-focusable flex w-full items-start gap-3 p-3 text-left cursor-pointer"
      style={{
        borderRadius: "var(--nftr-r-card)",
        backgroundColor: selected
          ? "var(--nftr-primitives-color-purple-light-2)"
          : "var(--nftr-semantic-surface-canvas)",
        border: selected
          ? "1px solid var(--nftr-semantic-brand-primary)"
          : "1px solid var(--nftr-semantic-border-default)",
      }}
    >
      <span
        className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full"
        style={{
          width: "var(--nftr-checkbox-sz)",
          height: "var(--nftr-checkbox-sz)",
          backgroundColor: selected
            ? "var(--nftr-semantic-brand-primary)"
            : "var(--nftr-semantic-surface-canvas)",
          border: selected
            ? "1px solid var(--nftr-semantic-brand-primary)"
            : "1px solid var(--nftr-semantic-border-default)",
        }}
      >
        {selected && (
          <span
            className="block rounded-full"
            style={{
              width: "6px",
              height: "6px",
              backgroundColor: "var(--nftr-semantic-surface-canvas)",
            }}
          />
        )}
      </span>
      <span className="flex flex-col gap-0.5 min-w-0">
        <span
          className="font-semibold"
          style={{
            color: selected
              ? "var(--nftr-primitives-color-token-ink-purple)"
              : "var(--nftr-semantic-text-strong)",
            fontSize: "var(--nftr-fs-headline)",
            lineHeight: "var(--nftr-lh-headline)",
          }}
        >
          {title}
        </span>
        <span
          style={{
            color: "var(--nftr-semantic-text-secondary)",
            fontSize: "var(--nftr-fs-footnote)",
            lineHeight: "var(--nftr-lh-footnote)",
          }}
        >
          {description}
        </span>
      </span>
    </button>
  );
}

/* ============================================================================
 * Modal Overlay (28% #0F0F0F Scrim + shadow/xl Dialog)
 * ============================================================================ */
export function NftrModal({
  open,
  onClose,
  title,
  subtitle,
  tone = "default",
  width = 560,
  platform,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  tone?: "default" | "destructive";
  width?: number;
  platform: NftrPlatform;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="animate-backdrop fixed inset-0"
        style={{ backgroundColor: "rgba(15, 15, 15, 0.28)" }}
        onClick={onClose}
      />
      <div
        className="animate-scale-in relative z-10 flex w-full flex-col gap-4 p-6"
        style={{
          maxWidth: `${width}px`,
          backgroundColor: "var(--nftr-semantic-surface-canvas)",
          border: "1px solid var(--nftr-semantic-border-default)",
          borderRadius: "var(--nftr-r-dialog)",
          boxShadow: "var(--nftr-shadow-xl)",
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {tone === "destructive" && (
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center"
                style={{
                  borderRadius: "var(--nftr-r-ctrl)",
                  backgroundColor: "var(--nftr-semantic-status-critical-subtle)",
                  color: "var(--nftr-primitives-color-token-ink-red)",
                }}
              >
                <AlertCircle size={16} strokeWidth={iconStroke(platform)} />
              </span>
            )}
            <div className="flex flex-col gap-1 min-w-0">
              <h3
                className="m-0 font-semibold"
                style={{
                  color: "var(--nftr-semantic-text-strong)",
                  fontSize: "var(--nftr-fs-title2)",
                  lineHeight: "var(--nftr-lh-title2)",
                }}
              >
                {title}
              </h3>
              {subtitle && (
                <p
                  className="m-0"
                  style={{
                    color: "var(--nftr-semantic-text-secondary)",
                    fontSize: "var(--nftr-fs-body)",
                    lineHeight: "var(--nftr-lh-body)",
                  }}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <NftrIconButton
            variant="ghost"
            size="sm"
            ariaLabel="Close dialog"
            onClick={onClose}
          >
            <X size={iconPx(platform)} strokeWidth={iconStroke(platform)} />
          </NftrIconButton>
        </div>

        {children}

        {footer && (
          <div className="flex items-center justify-end gap-2 pt-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * Floating Toast Stack (shadow/lg)
 * ============================================================================ */
export function NftrToastStack({
  toasts,
  onDismiss,
  platform,
}: {
  toasts: NftrToastItem[];
  onDismiss: (id: string) => void;
  platform: NftrPlatform;
}) {
  if (toasts.length === 0) return null;

  const toneMap = {
    positive: {
      bg: "var(--nftr-primitives-color-green-light-2)",
      fg: "var(--nftr-primitives-color-token-ink-green)",
      Icon: CheckCircle2,
    },
    critical: {
      bg: "var(--nftr-semantic-status-critical-subtle)",
      fg: "var(--nftr-primitives-color-token-ink-red)",
      Icon: AlertCircle,
    },
    warning: {
      bg: "var(--nftr-semantic-status-warning-subtle)",
      fg: "var(--nftr-primitives-color-token-ink-yellow)",
      Icon: AlertTriangle,
    },
    neutral: {
      bg: "var(--nftr-semantic-surface-control)",
      fg: "var(--nftr-semantic-text-control)",
      Icon: Info,
    },
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5 max-w-[400px] w-[calc(100vw-32px)]">
      {toasts.map((t) => {
        const cfg = toneMap[t.tone];
        const Icon = cfg.Icon;
        return (
          <div
            key={t.id}
            className="animate-toast flex items-center justify-between gap-3 p-3"
            style={{
              backgroundColor: "var(--nftr-semantic-surface-canvas)",
              border: "1px solid var(--nftr-semantic-border-default)",
              borderRadius: "var(--nftr-r-card)",
              boxShadow: "var(--nftr-shadow-lg)",
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center"
                style={{
                  borderRadius: "var(--nftr-r-ctrl)",
                  backgroundColor: cfg.bg,
                  color: cfg.fg,
                }}
              >
                <Icon size={16} strokeWidth={iconStroke(platform)} />
              </span>
              <div className="flex flex-col min-w-0">
                <span
                  className="font-semibold truncate"
                  style={{
                    color: "var(--nftr-semantic-text-strong)",
                    fontSize: "var(--nftr-fs-headline)",
                    lineHeight: "var(--nftr-lh-headline)",
                  }}
                >
                  {t.title}
                </span>
                <span
                  className="truncate"
                  style={{
                    color: "var(--nftr-semantic-text-secondary)",
                    fontSize: "var(--nftr-fs-footnote)",
                    lineHeight: "var(--nftr-lh-footnote)",
                  }}
                >
                  {t.message}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {t.actionLabel && t.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    t.onAction?.();
                    onDismiss(t.id);
                  }}
                  className="nftr-btn px-2 py-1 font-semibold cursor-pointer"
                  style={{
                    color: "var(--nftr-semantic-text-strong)",
                    fontSize: "var(--nftr-fs-footnote)",
                    borderRadius: "var(--nftr-r-ctrl)",
                  }}
                >
                  {t.actionLabel}
                </button>
              )}
              <button
                type="button"
                aria-label="Dismiss toast"
                onClick={() => onDismiss(t.id)}
                className="nftr-btn p-1 cursor-pointer"
                style={{
                  color: "var(--nftr-semantic-text-secondary)",
                  borderRadius: "var(--nftr-r-ctrl)",
                }}
              >
                <X size={14} strokeWidth={iconStroke(platform)} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
