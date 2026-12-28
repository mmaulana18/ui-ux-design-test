"use client";

import type {
  BillingProfileInfo,
  PaymentCardInfo,
} from "@/data/billingData";

interface PaymentAndDetailsRowProps {
  card: PaymentCardInfo;
  autoTopUp: boolean;
  emailReceipts: boolean;
  billingProfile: BillingProfileInfo;
  onToggleAutoTopUp: () => void;
  onToggleEmailReceipts: () => void;
  onUpdateCard: () => void;
  onEditField: (field: "email" | "address" | "taxId") => void;
}

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className="tactile-btn relative inline-flex h-[22px] w-[40px] shrink-0 items-center cursor-pointer border-0 p-[2px]"
      style={{
        borderRadius: "var(--primitive-radius-full)",
        backgroundColor: checked
          ? "var(--semantic-brand-primary)"
          : "var(--semantic-border-default)",
        transition:
          "background-color var(--duration-fast) var(--ease-standard)",
      }}
    >
      <span
        className="block h-[18px] w-[18px] transition-transform"
        style={{
          borderRadius: "var(--primitive-radius-full)",
          backgroundColor: "var(--semantic-surface-canvas)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.16)",
          transform: checked ? "translateX(18px)" : "translateX(0px)",
          transitionDuration: "var(--duration-fast)",
          transitionTimingFunction: "var(--ease-standard)",
        }}
      />
    </button>
  );
}

export function PaymentAndDetailsRow({
  card,
  autoTopUp,
  emailReceipts,
  billingProfile,
  onToggleAutoTopUp,
  onToggleEmailReceipts,
  onUpdateCard,
  onEditField,
}: PaymentAndDetailsRowProps) {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Left: Payment method */}
      <div className="surface-card animate-enter stagger-4 flex flex-col gap-3 p-4">
        <div className="flex flex-col gap-0.5">
          <h2
            className="m-0"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-small-size)",
              lineHeight: "var(--typography-heading-small-line-height)",
              fontWeight: "var(--typography-font-weight-bold)",
            }}
          >
            Payment method
          </h2>
          <p
            className="m-0"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            Every invoice and credit pack is charged to this card.
          </p>
        </div>

        {/* Card Row */}
        <div
          className="flex items-center justify-between gap-3 p-3"
          style={{
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-subtle)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="inline-flex h-7 w-11 shrink-0 items-center justify-center font-bold tracking-wider"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-control)",
                color: "var(--semantic-action-primary-dark)",
                fontSize: "10px",
              }}
            >
              {card.brand}
            </span>
            <div className="flex flex-col gap-0.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="font-semibold"
                  style={{
                    color: "var(--semantic-text-strong)",
                    fontSize: "var(--typography-text-single-line-default-size)",
                  }}
                >
                  {card.brand === "VISA" ? "Visa" : "Mastercard"} ending in{" "}
                  {card.last4}
                </span>
                <span
                  className="px-2 py-0.5"
                  style={{
                    backgroundColor: "var(--semantic-surface-control)",
                    color: "var(--semantic-text-secondary)",
                    borderRadius: "var(--primitive-radius-control)",
                    fontSize: "11px",
                    fontWeight: "var(--typography-font-weight-medium)",
                  }}
                >
                  Default
                </span>
              </div>
              <span
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Valid until {card.expiry}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onUpdateCard}
            className="tactile-btn shrink-0 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
            style={{
              height: "var(--primitive-control-height-sm)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
              fontSize: "var(--typography-text-single-line-default-size)",
              fontWeight: "var(--typography-font-weight-medium)",
            }}
          >
            Update
          </button>
        </div>

        {/* Auto top-up Row */}
        <div
          className="flex items-center justify-between gap-4 p-3"
          style={{
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-subtle)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <div className="flex flex-col gap-0.5 min-w-0">
            <span
              className="font-semibold"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            >
              Auto top-up
            </span>
            <span
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              Buy 25,000 credits for €20 when fewer than 5,000 are left.
            </span>
          </div>
          <ToggleSwitch
            checked={autoTopUp}
            onChange={onToggleAutoTopUp}
            label="Toggle auto top-up"
          />
        </div>

        {/* Email receipts Row */}
        <div
          className="flex items-center justify-between gap-4 p-3"
          style={{
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-subtle)",
            borderRadius: "var(--primitive-radius-dialog)",
          }}
        >
          <div className="flex flex-col gap-0.5 min-w-0">
            <span
              className="font-semibold"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            >
              Email receipts
            </span>
            <span
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              Send a receipt to {billingProfile.email} after every payment.
            </span>
          </div>
          <ToggleSwitch
            checked={emailReceipts}
            onChange={onToggleEmailReceipts}
            label="Toggle email receipts"
          />
        </div>
      </div>

      {/* Right: Billing details */}
      <div className="surface-card animate-enter stagger-5 flex flex-col gap-3 p-4">
        <div className="flex flex-col gap-0.5">
          <h2
            className="m-0"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-small-size)",
              lineHeight: "var(--typography-heading-small-line-height)",
              fontWeight: "var(--typography-font-weight-bold)",
            }}
          >
            Billing details
          </h2>
          <p
            className="m-0"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            Shown on invoices. Changes apply from the next invoice.
          </p>
        </div>

        {[
          {
            key: "email" as const,
            label: "Billing email",
            value: billingProfile.email,
          },
          {
            key: "address" as const,
            label: "Billing address",
            value: billingProfile.address,
          },
          {
            key: "taxId" as const,
            label: "Tax ID",
            value: billingProfile.taxId,
          },
        ].map((row) => (
          <div
            key={row.key}
            className="flex items-center justify-between gap-3 p-3"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-subtle)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <div className="flex flex-col gap-0.5 min-w-0">
              <span
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                {row.label}
              </span>
              <span
                className="truncate font-semibold"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-text-single-line-default-size)",
                }}
              >
                {row.value}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onEditField(row.key)}
              className="tactile-btn shrink-0 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                height: "var(--primitive-control-height-sm)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-default-size)",
                fontWeight: "var(--typography-font-weight-medium)",
              }}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
