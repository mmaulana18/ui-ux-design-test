"use client";

import { useState, type FormEvent } from "react";
import { X, Check, CreditCard, Sparkles, FileText } from "lucide-react";
import {
  CREDIT_PACKS,
  PLAN_TIERS,
  formatEuro,
  type BillingProfileInfo,
  type CreditPack,
  type InvoiceRecord,
  type InvoiceStatus,
  type PaymentCardInfo,
  type PlanTier,
} from "@/data/billingData";

function ModalFrame({
  title,
  subtitle,
  onClose,
  maxWidth = "480px",
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidth?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[3px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />
      <div
        className="animate-scale-in relative z-10 w-full overflow-hidden"
        style={{
          maxWidth,
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
          boxShadow: "var(--shadow-modal)",
        }}
      >
        <div
          className="flex items-start justify-between gap-3 px-5 py-4"
          style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
        >
          <div className="flex flex-col gap-0.5">
            <h3
              className="m-0"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-small-size)",
                fontWeight: "var(--typography-font-weight-bold)",
              }}
            >
              {title}
            </h3>
            {subtitle && (
              <p
                className="m-0"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[5px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            <X size={15} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

/* 1. Change Plan Modal */
export function ChangePlanModal({
  currentPlanId,
  onSelectPlan,
  onClose,
}: {
  currentPlanId: PlanTier["id"];
  onSelectPlan: (plan: PlanTier) => void;
  onClose: () => void;
}) {
  const [selectedId, setSelectedId] = useState<PlanTier["id"]>(currentPlanId);

  return (
    <ModalFrame
      title="Change workspace plan"
      subtitle="Upgrade or downgrade seats and monthly AI credit quotas instantly."
      onClose={onClose}
      maxWidth="720px"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {PLAN_TIERS.map((tier) => {
          const active = selectedId === tier.id;
          const isCurrent = currentPlanId === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedId(tier.id)}
              className="tactile-btn flex flex-col justify-between gap-3 p-3.5 text-left cursor-pointer"
              style={{
                backgroundColor: active
                  ? "var(--semantic-brand-subtle)"
                  : "var(--semantic-surface-subtle)",
                border: active
                  ? "1.5px solid var(--semantic-brand-primary)"
                  : "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
              }}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-bold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "15px",
                    }}
                  >
                    {tier.name}
                  </span>
                  {isCurrent && (
                    <span
                      className="px-1.5 py-0.5 font-semibold"
                      style={{
                        backgroundColor: "var(--semantic-surface-canvas)",
                        color: "var(--semantic-brand-primary)",
                        borderRadius: "var(--primitive-radius-control)",
                        fontSize: "10px",
                      }}
                    >
                      Current
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-bold tabular-nums"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "22px",
                    }}
                  >
                    €{tier.pricePerSeat}
                  </span>
                  <span
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "11px",
                    }}
                  >
                    / seat / mo
                  </span>
                </div>
                <ul className="m-0 flex flex-col gap-1.5 p-0 list-none">
                  {tier.features.slice(0, 4).map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-1.5"
                      style={{
                        color: "var(--semantic-text-primary)",
                        fontSize: "11px",
                      }}
                    >
                      <Check
                        size={12}
                        className="shrink-0"
                        style={{ color: "var(--semantic-brand-primary)" }}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            const chosen = PLAN_TIERS.find((p) => p.id === selectedId);
            if (chosen) onSelectPlan(chosen);
          }}
          className="tactile-btn px-4 cursor-pointer hover:opacity-95"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-brand-primary)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-inverse)",
            fontWeight: "var(--typography-font-weight-semibold)",
          }}
        >
          Confirm plan change
        </button>
      </div>
    </ModalFrame>
  );
}

/* 2. Buy AI Credits Modal */
export function BuyCreditsModal({
  currentQuota,
  card,
  onPurchase,
  onClose,
}: {
  currentQuota: number;
  card: PaymentCardInfo;
  onPurchase: (pack: CreditPack) => void;
  onClose: () => void;
}) {
  const [selectedPackId, setSelectedPackId] = useState<string>(CREDIT_PACKS[1].id);
  const chosen = CREDIT_PACKS.find((p) => p.id === selectedPackId) ?? CREDIT_PACKS[0];

  return (
    <ModalFrame
      title="Buy AI credit pack"
      subtitle={`Charged immediately to ${card.brand === "VISA" ? "Visa" : "Mastercard"} ending ${card.last4}.`}
      onClose={onClose}
    >
      <div className="flex flex-col gap-2.5">
        {CREDIT_PACKS.map((pack) => {
          const active = pack.id === selectedPackId;
          return (
            <button
              key={pack.id}
              type="button"
              onClick={() => setSelectedPackId(pack.id)}
              className="tactile-btn flex items-center justify-between p-3.5 text-left cursor-pointer"
              style={{
                backgroundColor: active
                  ? "var(--semantic-brand-subtle)"
                  : "var(--semantic-surface-subtle)",
                border: active
                  ? "1.5px solid var(--semantic-brand-primary)"
                  : "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles
                  size={16}
                  style={{
                    color: active
                      ? "var(--semantic-brand-primary)"
                      : "var(--semantic-text-secondary)",
                  }}
                />
                <div className="flex flex-col">
                  <span
                    className="font-semibold"
                    style={{ color: "var(--semantic-text-strong)" }}
                  >
                    +{pack.label}
                  </span>
                  <span
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "11px",
                    }}
                  >
                    New cycle quota:{" "}
                    {(currentQuota + pack.credits).toLocaleString("en-US")} credits
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {pack.savings && (
                  <span
                    className="px-2 py-0.5 font-medium"
                    style={{
                      backgroundColor: "var(--semantic-surface-canvas)",
                      color: "var(--semantic-brand-primary)",
                      borderRadius: "var(--primitive-radius-control)",
                      fontSize: "10px",
                    }}
                  >
                    {pack.savings}
                  </span>
                )}
                <span
                  className="font-bold tabular-nums"
                  style={{ color: "var(--semantic-text-strong)" }}
                >
                  {formatEuro(pack.price)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onPurchase(chosen)}
          className="tactile-btn px-4 cursor-pointer hover:opacity-95"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-brand-primary)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-inverse)",
            fontWeight: "var(--typography-font-weight-semibold)",
          }}
        >
          Buy +{chosen.credits.toLocaleString("en-US")} ({formatEuro(chosen.price)})
        </button>
      </div>
    </ModalFrame>
  );
}

/* 3. Update Card Modal */
export function UpdateCardModal({
  card,
  onSave,
  onClose,
}: {
  card: PaymentCardInfo;
  onSave: (next: PaymentCardInfo) => void;
  onClose: () => void;
}) {
  const [brand, setBrand] = useState<PaymentCardInfo["brand"]>(card.brand);
  const [last4, setLast4] = useState(card.last4);
  const [expiry, setExpiry] = useState(card.expiry);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedLast4 = last4.replace(/\D/g, "").slice(-4) || "4242";
    onSave({
      brand,
      last4: cleanedLast4.padStart(4, "0"),
      expiry: expiry.trim() || "08/28",
    });
  };

  return (
    <ModalFrame
      title="Update payment card"
      subtitle="Used for automatic plan renewals and AI credit top-ups."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div className="flex gap-2">
          {(["VISA", "MASTERCARD"] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrand(b)}
              className="tactile-btn flex flex-1 items-center justify-center gap-1.5 py-2 cursor-pointer"
              style={{
                backgroundColor:
                  brand === b
                    ? "var(--semantic-brand-subtle)"
                    : "var(--semantic-surface-subtle)",
                border:
                  brand === b
                    ? "1.5px solid var(--semantic-brand-primary)"
                    : "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
                fontWeight: "var(--typography-font-weight-semibold)",
                fontSize: "12px",
              }}
            >
              <CreditCard size={14} />
              <span>{b}</span>
            </button>
          ))}
        </div>

        <label className="flex flex-col gap-1">
          <span
            className="font-medium"
            style={{
              color: "var(--semantic-text-control)",
              fontSize: "12px",
            }}
          >
            Last 4 digits (demo card)
          </span>
          <input
            type="text"
            maxLength={4}
            value={last4}
            onChange={(e) => setLast4(e.target.value)}
            className="px-3 outline-none"
            style={{
              height: "var(--primitive-control-height-lg)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-strong)",
            }}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span
            className="font-medium"
            style={{
              color: "var(--semantic-text-control)",
              fontSize: "12px",
            }}
          >
            Expiry (MM/YY)
          </span>
          <input
            type="text"
            maxLength={5}
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="px-3 outline-none"
            style={{
              height: "var(--primitive-control-height-lg)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-strong)",
            }}
          />
        </label>

        <div className="mt-2 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="tactile-btn px-4 cursor-pointer hover:opacity-95"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-inverse)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            Save card
          </button>
        </div>
      </form>
    </ModalFrame>
  );
}

/* 4. Edit Billing Detail Modal */
export function EditBillingFieldModal({
  field,
  profile,
  onSave,
  onClose,
}: {
  field: "email" | "address" | "taxId";
  profile: BillingProfileInfo;
  onSave: (field: "email" | "address" | "taxId", value: string) => void;
  onClose: () => void;
}) {
  const labels = {
    email: "Billing email",
    address: "Billing address",
    taxId: "Tax ID",
  };
  const [value, setValue] = useState(profile[field]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSave(field, value.trim());
  };

  return (
    <ModalFrame
      title={`Edit ${labels[field].toLowerCase()}`}
      subtitle="Updated details appear automatically on upcoming PDF invoices."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span
            className="font-medium"
            style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
          >
            {labels[field]}
          </span>
          <input
            type={field === "email" ? "email" : "text"}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            className="px-3 outline-none"
            style={{
              height: "var(--primitive-control-height-lg)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-strong)",
            }}
          />
        </label>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="tactile-btn px-4 cursor-pointer hover:opacity-95"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-inverse)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            Save changes
          </button>
        </div>
      </form>
    </ModalFrame>
  );
}

/* 5. Credit Note / Invoice Summary Modal */
export function CreditNoteModal({
  invoice,
  profile,
  onDownload,
  onClose,
}: {
  invoice: InvoiceRecord;
  profile: BillingProfileInfo;
  onDownload: (invoice: InvoiceRecord) => void;
  onClose: () => void;
}) {
  return (
    <ModalFrame
      title={
        invoice.status === "Refunded"
          ? `Credit note · ${invoice.invoiceNumber}`
          : `Invoice summary · ${invoice.invoiceNumber}`
      }
      subtitle={`Issued ${invoice.date} to ${profile.email}`}
      onClose={onClose}
    >
      <div
        className="flex flex-col gap-3 p-3.5"
        style={{
          backgroundColor: "var(--semantic-surface-subtle)",
          border: "1px solid var(--semantic-border-subtle)",
          borderRadius: "var(--primitive-radius-dialog)",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-semibold" style={{ color: "var(--semantic-text-strong)" }}>
            <FileText size={15} style={{ color: "var(--semantic-brand-primary)" }} />
            {invoice.description}
          </span>
          <span className="font-bold tabular-nums" style={{ color: "var(--semantic-text-strong)" }}>
            {invoice.status === "Refunded" ? `-${formatEuro(invoice.amount)}` : formatEuro(invoice.amount)}
          </span>
        </div>

        <div
          className="flex flex-col gap-1.5 pt-2.5 text-[12px]"
          style={{
            borderTop: "1px solid var(--semantic-border-default)",
            color: "var(--semantic-text-secondary)",
          }}
        >
          <div className="flex justify-between">
            <span>Status</span>
            <strong style={{ color: "var(--semantic-text-strong)" }}>{invoice.status}</strong>
          </div>
          <div className="flex justify-between">
            <span>Billing entity</span>
            <span className="text-right">{profile.address}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax ID</span>
            <span className="tabular-nums">{profile.taxId}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
          }}
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onDownload(invoice);
            onClose();
          }}
          className="tactile-btn px-4 cursor-pointer hover:opacity-95"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-brand-primary)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-inverse)",
            fontWeight: "var(--typography-font-weight-semibold)",
          }}
        >
          Download PDF
        </button>
      </div>
    </ModalFrame>
  );
}

/* 6. Add Expense / Invoice Modal */
export function AddExpenseModal({
  nextNumber,
  onAdd,
  onClose,
}: {
  nextNumber: string;
  onAdd: (inv: Omit<InvoiceRecord, "id">) => void;
  onClose: () => void;
}) {
  const [description, setDescription] = useState("Extra credits, 25,000");
  const [amount, setAmount] = useState("20");
  const [status, setStatus] = useState<InvoiceStatus>("Due");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numeric = Math.max(1, Number.parseFloat(amount) || 20);
    onAdd({
      invoiceNumber: nextNumber,
      description: description.trim() || "Extra credits, 25,000",
      date: "28 Dec 2026",
      dateSort: 20261228,
      amount: numeric,
      status,
    });
  };

  return (
    <ModalFrame
      title="Add billing expense"
      subtitle={`Creates invoice ${nextNumber} in CoreOps Team Billing.`}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <label className="flex flex-col gap-1">
          <span className="font-medium" style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}>
            Line item description
          </span>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="px-3 outline-none"
            style={{
              height: "var(--primitive-control-height-lg)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-strong)",
            }}
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-medium" style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}>
              Amount (€)
            </span>
            <input
              type="number"
              min="1"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="px-3 outline-none"
              style={{
                height: "var(--primitive-control-height-lg)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-medium" style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}>
              Initial status
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as InvoiceStatus)}
              className="px-3 outline-none cursor-pointer"
              style={{
                height: "var(--primitive-control-height-lg)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            >
              <option value="Due">Due</option>
              <option value="Processing">Processing</option>
              <option value="Paid">Paid</option>
            </select>
          </label>
        </div>

        <div className="mt-2 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="tactile-btn px-4 cursor-pointer hover:opacity-95"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-inverse)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            Add invoice
          </button>
        </div>
      </form>
    </ModalFrame>
  );
}
