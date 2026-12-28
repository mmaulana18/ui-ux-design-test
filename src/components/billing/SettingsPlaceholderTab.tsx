"use client";

import {
  Users,
  Building2,
  Blocks,
  Bell,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import type { SettingsTab } from "@/data/billingData";

interface SettingsPlaceholderTabProps {
  tab: Exclude<SettingsTab, "Billing">;
  onReturnToBilling: () => void;
  returnLabel?: string;
  onAction: (message: string) => void;
}

const TAB_CONFIG: Record<
  Exclude<SettingsTab, "Billing">,
  {
    icon: typeof Users;
    title: string;
    description: string;
    items: { label: string; meta: string; status: string }[];
    cta: string;
  }
> = {
  People: {
    icon: Users,
    title: "Team members & seat allocation",
    description: "24 of 30 Pro team seats currently active across CoreOps.",
    items: [
      { label: "Alex Morgan", meta: "hello@coreops.app · Owner", status: "Active" },
      { label: "Livia Saris", meta: "livia@coreops.app · Finance Admin", status: "Active" },
      { label: "Aspen Lubin", meta: "aspen@coreops.app · Clinical Lead", status: "Active" },
      { label: "Jaydon Aminoff", meta: "jaydon@coreops.app · Growth", status: "Active" },
    ],
    cta: "Invite team member",
  },
  Company: {
    icon: Building2,
    title: "Workspace identity & domain",
    description: "Manage legal entity, workspace slug, and SAML SSO domains.",
    items: [
      { label: "Workspace name", meta: "CoreOps", status: "Verified" },
      { label: "Primary domain", meta: "coreops.app", status: "DNS active" },
      { label: "Data region", meta: "EU-West (Amsterdam)", status: "Compliant" },
    ],
    cta: "Update workspace details",
  },
  Integrations: {
    icon: Blocks,
    title: "Connected SaaS & developer apps",
    description: "Sync billing events, analytics, and team alerts automatically.",
    items: [
      { label: "Slack Workspace", meta: "#coreops-billing-alerts", status: "Connected" },
      { label: "Okta SSO", meta: "SAML 2.0 directory sync", status: "Connected" },
      { label: "Stripe Billing", meta: "Webhook v2026-10", status: "Healthy" },
    ],
    cta: "Browse integrations",
  },
  Notifications: {
    icon: Bell,
    title: "Alert routing & threshold rules",
    description: "Control when CoreOps emails or alerts workspace administrators.",
    items: [
      { label: "Credit usage threshold", meta: "Alert at 80% & 95% monthly quota", status: "Enabled" },
      { label: "Failed payment alerts", meta: "Immediate email + in-app banner", status: "Enabled" },
      { label: "Monthly invoice digest", meta: "Sent to hello@coreops.app", status: "Enabled" },
    ],
    cta: "Edit notification rules",
  },
  Account: {
    icon: ShieldCheck,
    title: "Security & personal preferences",
    description: "Two-factor authentication, active sessions, and API tokens.",
    items: [
      { label: "Two-factor authentication", meta: "Hardware key + authenticator app", status: "Protected" },
      { label: "Active sessions", meta: "MacBook Pro · Amsterdam, NL", status: "Current" },
      { label: "Personal API keys", meta: "2 active scoped tokens", status: "Rotated 12d ago" },
    ],
    cta: "Manage security keys",
  },
};

export function SettingsPlaceholderTab({
  tab,
  onReturnToBilling,
  returnLabel = "Back to Billing",
  onAction,
}: SettingsPlaceholderTabProps) {
  const cfg = TAB_CONFIG[tab];
  const Icon = cfg.icon;

  return (
    <section className="surface-card animate-enter flex flex-col gap-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center"
            style={{
              backgroundColor: "var(--semantic-brand-subtle)",
              color: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <Icon size={18} />
          </div>
          <div className="flex flex-col gap-0.5">
            <h2
              className="m-0"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-small-size)",
                fontWeight: "var(--typography-font-weight-bold)",
              }}
            >
              {cfg.title}
            </h2>
            <p
              className="m-0"
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            >
              {cfg.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReturnToBilling}
            className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
              fontWeight: "var(--typography-font-weight-medium)",
            }}
          >
            <ArrowLeft size={14} />
            <span>{returnLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => onAction(`${cfg.cta} opened in CoreOps ${tab} settings`)}
            className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:opacity-95"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-inverse)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            {cfg.cta}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {cfg.items.map((item) => (
          <div
            key={item.label}
            className="flex flex-wrap items-center justify-between gap-2 p-3"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-subtle)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <div className="flex flex-col gap-0.5">
              <span
                className="font-semibold"
                style={{ color: "var(--semantic-text-strong)" }}
              >
                {item.label}
              </span>
              <span
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                {item.meta}
              </span>
            </div>
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 font-medium"
              style={{
                backgroundColor: "var(--semantic-status-positive-subtle)",
                color: "var(--semantic-status-positive-text)",
                borderRadius: "var(--primitive-radius-control)",
                fontSize: "11px",
              }}
            >
              <CheckCircle2 size={11} />
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
