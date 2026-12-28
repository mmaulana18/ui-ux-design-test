"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useAppShell } from "@/components/AppShell";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { BillingTopbar } from "@/components/billing/BillingTopbar";
import { UsageAndCreditsRow } from "@/components/billing/UsageAndCreditsRow";
import { PaymentAndDetailsRow } from "@/components/billing/PaymentAndDetailsRow";
import { InvoicesTable } from "@/components/billing/InvoicesTable";
import { SettingsPlaceholderTab } from "@/components/billing/SettingsPlaceholderTab";
import {
  AddExpenseModal,
  BuyCreditsModal,
  ChangePlanModal,
  CreditNoteModal,
  EditBillingFieldModal,
  UpdateCardModal,
} from "@/components/billing/BillingModals";
import {
  INITIAL_BILLING_PROFILE,
  INITIAL_INVOICES,
  INITIAL_PAYMENT_CARD,
  PLAN_TIERS,
  formatEuro,
  type BillingProfileInfo,
  type CreditPack,
  type InvoiceRecord,
  type PaymentCardInfo,
  type PlanTier,
  type SettingsTab,
} from "@/data/billingData";

export default function TeamBillingPage() {
  const {
    pushToast,
    openMobileMenu,
    pendingSearch,
    consumePendingSearch,
    registerNewAction,
  } = useAppShell();

  const [activeTab, setActiveTab] = useState<SettingsTab>("Billing");
  const [plan, setPlan] = useState<PlanTier>(PLAN_TIERS[1]); // Pro team
  const [usedCredits] = useState(61240);
  const [quotaCredits, setQuotaCredits] = useState(100000);
  const [extraCreditsCost, setExtraCreditsCost] = useState(0);

  const [card, setCard] = useState<PaymentCardInfo>(INITIAL_PAYMENT_CARD);
  const [autoTopUp, setAutoTopUp] = useState(false);
  const [emailReceipts, setEmailReceipts] = useState(true);
  const [billingProfile, setBillingProfile] = useState<BillingProfileInfo>(
    INITIAL_BILLING_PROFILE
  );

  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [searchQuery, setSearchQuery] = useState("");
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [downloadingAll, setDownloadingAll] = useState(false);

  // Modals
  const [changePlanOpen, setChangePlanOpen] = useState(false);
  const [buyCreditsOpen, setBuyCreditsOpen] = useState(false);
  const [updateCardOpen, setUpdateCardOpen] = useState(false);
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);
  const [editingField, setEditingField] = useState<
    "email" | "address" | "taxId" | null
  >(null);
  const [creditNoteInvoice, setCreditNoteInvoice] =
    useState<InvoiceRecord | null>(null);

  // Consume search query from Global Command Palette (e.g., INV-2080)
  useEffect(() => {
    if (pendingSearch && pendingSearch.route === "/team/billing") {
      setActiveTab("Billing");
      setSearchQuery(pendingSearch.query);
      consumePendingSearch();
    }
  }, [pendingSearch, consumePendingSearch]);

  // Register global Cmd+K action for /team/billing -> Buy AI Credits
  useEffect(() => {
    return registerNewAction("/team/billing", () => {
      setActiveTab("Billing");
      setBuyCreditsOpen(true);
    });
  }, [registerNewAction]);

  const failedInvoice = useMemo(
    () => invoices.find((inv) => inv.status === "Failed") ?? null,
    [invoices]
  );

  const seatsCount = 30;
  const planAnnualTotal = plan.pricePerSeat * seatsCount * 12;
  const nextInvoiceTotal = planAnnualTotal + extraCreditsCost;

  const nextInvoiceNumber = useMemo(() => {
    const maxNum = invoices.reduce((max, inv) => {
      const m = inv.invoiceNumber.match(/\d+/);
      return m ? Math.max(max, Number.parseInt(m[0], 10)) : max;
    }, 2082);
    return `INV-${maxNum + 1}`;
  }, [invoices]);

  const handleRetryPayment = (invoice: InvoiceRecord) => {
    if (retryingId) return;
    setRetryingId(invoice.id);
    setTimeout(() => {
      setInvoices((prev) =>
        prev.map((row) =>
          row.id === invoice.id ? { ...row, status: "Paid" } : row
        )
      );
      setRetryingId(null);
      pushToast(`Payment of ${formatEuro(invoice.amount)} succeeded`, {
        tone: "success",
      });
    }, 650);
  };

  const handlePayNow = (invoice: InvoiceRecord) => {
    if (payingId) return;
    setPayingId(invoice.id);
    setTimeout(() => {
      setInvoices((prev) =>
        prev.map((row) =>
          row.id === invoice.id ? { ...row, status: "Paid" } : row
        )
      );
      setPayingId(null);
      pushToast(
        `${invoice.invoiceNumber} (${formatEuro(invoice.amount)}) marked as Paid`,
        { tone: "success" }
      );
    }, 550);
  };

  const handlePurchaseCredits = (pack: CreditPack) => {
    setQuotaCredits((q) => q + pack.credits);
    setExtraCreditsCost((c) => c + pack.price);
    const created: InvoiceRecord = {
      id: `inv-${Date.now()}`,
      invoiceNumber: nextInvoiceNumber,
      description: `Extra credits, ${pack.credits.toLocaleString("en-US")}`,
      date: "28 Dec 2026",
      dateSort: 20261228,
      amount: pack.price,
      status: "Paid",
    };
    setInvoices((prev) => [created, ...prev]);
    setBuyCreditsOpen(false);
    pushToast(
      `Added +${pack.credits.toLocaleString("en-US")} AI credits (${formatEuro(pack.price)})`,
      { tone: "success" }
    );
  };

  const handlePlanChange = (nextPlan: PlanTier) => {
    setPlan(nextPlan);
    setQuotaCredits((current) =>
      Math.max(nextPlan.creditsPerMonth, current)
    );
    setChangePlanOpen(false);
    pushToast(`Workspace plan updated to ${nextPlan.name}`, {
      tone: "success",
    });
  };

  const handleDownloadAll = () => {
    setDownloadingAll(true);
    setTimeout(() => {
      setDownloadingAll(false);
      pushToast(
        `Prepared coreops-invoices-2026.zip (${invoices.length} PDF invoices)`,
        { tone: "success" }
      );
    }, 500);
  };

  const handleExportCsv = () => {
    const header = "Invoice,Description,Date,AmountEUR,Status";
    const rows = invoices.map(
      (i) =>
        `${i.invoiceNumber},"${i.description}","${i.date}",${i.amount.toFixed(2)},${i.status}`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "coreops-invoices.csv";
    a.click();
    URL.revokeObjectURL(url);
    pushToast(`Exported ${invoices.length} invoices to coreops-invoices.csv`, {
      tone: "success",
    });
  };

  const handleDeleteInvoice = (target: InvoiceRecord) => {
    const previous = invoices;
    setInvoices((prev) => prev.filter((row) => row.id !== target.id));
    pushToast(`Deleted ${target.invoiceNumber}`, {
      tone: "info",
      onUndo: () => {
        setInvoices(previous);
        pushToast(`Restored ${target.invoiceNumber}`, { tone: "success" });
      },
    });
  };

  return (
    <div className="flex flex-col gap-4 pb-8">
      <BillingTopbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenMobileMenu={openMobileMenu}
        onDownloadAll={handleDownloadAll}
        downloadingAll={downloadingAll}
      />

      {activeTab !== "Billing" ? (
        <SettingsPlaceholderTab
          tab={activeTab}
          onReturnToBilling={() => setActiveTab("Billing")}
          onAction={(msg) => pushToast(msg, { tone: "info" })}
        />
      ) : (
        <>
          {/* Interactive Failed Payment Alert Banner */}
          {failedInvoice && (
            <div
              role="alert"
              className="animate-enter flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              style={{
                backgroundColor: "var(--semantic-status-critical-subtle)",
                border: "1px solid var(--primitive-color-red-light-1)",
                borderRadius: "var(--primitive-radius-dialog)",
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="flex h-6 w-6 shrink-0 items-center justify-center"
                  style={{
                    backgroundColor: "var(--semantic-surface-canvas)",
                    borderRadius: "var(--primitive-radius-full)",
                    color: "var(--semantic-status-critical)",
                  }}
                >
                  <AlertCircle size={14} strokeWidth={2.2} />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span
                    className="font-semibold"
                    style={{
                      color: "var(--semantic-status-critical-text)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                    }}
                  >
                    Payment failed for {failedInvoice.invoiceNumber}
                  </span>
                  <span
                    style={{
                      color: "var(--semantic-status-critical-text)",
                      opacity: 0.85,
                      fontSize: "var(--typography-text-single-line-small-size)",
                    }}
                  >
                    We couldn&apos;t charge {formatEuro(failedInvoice.amount)} to{" "}
                    {card.brand === "VISA" ? "Visa" : "Mastercard"} ending{" "}
                    {card.last4}.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setUpdateCardOpen(true)}
                  className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                  style={{
                    height: "var(--primitive-control-height-sm)",
                    backgroundColor: "var(--semantic-surface-canvas)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    color: "var(--semantic-text-strong)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                    fontWeight: "var(--typography-font-weight-medium)",
                  }}
                >
                  Update card
                </button>
                <button
                  type="button"
                  disabled={retryingId === failedInvoice.id}
                  onClick={() => handleRetryPayment(failedInvoice)}
                  className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:opacity-95 disabled:opacity-70"
                  style={{
                    height: "var(--primitive-control-height-sm)",
                    backgroundColor: "var(--semantic-brand-primary)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    color: "var(--semantic-text-inverse)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                    fontWeight: "var(--typography-font-weight-semibold)",
                  }}
                >
                  {retryingId === failedInvoice.id && (
                    <Loader2 size={12} className="animate-spin" />
                  )}
                  <span>
                    {retryingId === failedInvoice.id
                      ? "Retrying..."
                      : "Retry payment"}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Row 1: Current Plan + Next Invoice */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Current Plan Card */}
            <div className="surface-card animate-enter stagger-1 flex flex-col gap-4 p-4 lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                      fontWeight: "var(--typography-font-weight-medium)",
                    }}
                  >
                    Current plan
                  </span>
                  <h2
                    className="m-0 tracking-[-0.015em]"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "var(--typography-heading-default-size)",
                      lineHeight: "var(--typography-heading-default-line-height)",
                      fontWeight: "var(--typography-font-weight-bold)",
                    }}
                  >
                    {plan.name}
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      pushToast(
                        "Plan cancellation requires owner confirmation — active until 14 Jan 2027",
                        { tone: "info" }
                      )
                    }
                    className="tactile-btn cursor-pointer hover:text-[var(--semantic-action-danger)]"
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                      fontWeight: "var(--typography-font-weight-medium)",
                    }}
                  >
                    Cancel plan
                  </button>
                  <button
                    type="button"
                    onClick={() => setChangePlanOpen(true)}
                    className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                    style={{
                      height: "var(--primitive-control-height-sm)",
                      backgroundColor: "var(--semantic-surface-canvas)",
                      border: "1px solid var(--semantic-border-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      color: "var(--semantic-text-strong)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                      fontWeight: "var(--typography-font-weight-medium)",
                    }}
                  >
                    Change plan
                  </button>
                </div>
              </div>

              {/* 4 Plan Meta Boxes */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { label: "Price per seat", value: `€${plan.pricePerSeat} a month` },
                  { label: "Billing cycle", value: plan.billingCycle },
                  { label: "Seats in use", value: `24 of ${seatsCount} seats` },
                  { label: "Next renewal", value: "14 Jan 2027" },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="flex flex-col gap-1 p-2.5"
                    style={{
                      backgroundColor: "var(--semantic-surface-canvas)",
                      border: "1px solid var(--semantic-border-subtle)",
                      borderRadius: "var(--primitive-radius-dialog)",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                      }}
                    >
                      {box.label}
                    </span>
                    <span
                      className="font-semibold tabular-nums"
                      style={{
                        color: "var(--semantic-text-strong)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                      }}
                    >
                      {box.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Included Features Grid */}
              <div className="flex flex-col gap-2">
                <span
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                    fontWeight: "var(--typography-font-weight-medium)",
                  }}
                >
                  Included in {plan.name}
                </span>
                <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-3">
                  {plan.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-1.5"
                      style={{
                        color: "var(--semantic-text-primary)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                      }}
                    >
                      <CheckCircle2
                        size={13}
                        className="shrink-0"
                        style={{ color: "var(--semantic-text-secondary)" }}
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Invoice Card */}
            <div className="surface-card animate-enter stagger-2 flex flex-col justify-between gap-4 p-4 lg:col-span-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                        fontWeight: "var(--typography-font-weight-medium)",
                      }}
                    >
                      Next invoice
                    </span>
                    <span
                      className="tabular-nums tracking-[-0.02em]"
                      style={{
                        color: "var(--semantic-text-strong)",
                        fontSize: "var(--typography-heading-large-size)",
                        lineHeight: "var(--typography-heading-large-line-height)",
                        fontWeight: "var(--typography-font-weight-bold)",
                      }}
                    >
                      <AnimatedNumber
                        value={nextInvoiceTotal}
                        formatter={(v) => formatEuro(v)}
                      />
                    </span>
                  </div>

                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-1 tabular-nums"
                    style={{
                      backgroundColor: "var(--semantic-surface-canvas)",
                      border: "1px solid var(--semantic-border-default)",
                      borderRadius: "var(--primitive-radius-control)",
                      color: "var(--semantic-text-control)",
                      fontSize: "11px",
                      fontWeight: "var(--typography-font-weight-medium)",
                    }}
                  >
                    <Calendar size={11} style={{ color: "var(--semantic-text-secondary)" }} />
                    <span>14 Jan 2027</span>
                  </span>
                </div>

                {/* Line Items */}
                <div className="flex flex-col gap-2 pt-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <span style={{ color: "var(--semantic-text-secondary)" }}>
                      {plan.name}, {seatsCount} seats, 12 months
                    </span>
                    <span
                      className="font-medium tabular-nums"
                      style={{ color: "var(--semantic-text-strong)" }}
                    >
                      {formatEuro(planAnnualTotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span style={{ color: "var(--semantic-text-secondary)" }}>
                      Extra credits
                    </span>
                    <span
                      className="font-medium tabular-nums"
                      style={{ color: "var(--semantic-text-strong)" }}
                    >
                      {formatEuro(extraCreditsCost)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span style={{ color: "var(--semantic-text-secondary)" }}>
                      VAT, reverse charge
                    </span>
                    <span
                      className="font-medium tabular-nums"
                      style={{ color: "var(--semantic-text-strong)" }}
                    >
                      €0.00
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div
                  className="flex items-center justify-between pt-3"
                  style={{ borderTop: "1px solid var(--semantic-border-default)" }}
                >
                  <span
                    className="font-semibold"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                    }}
                  >
                    Total due
                  </span>
                  <span
                    className="font-bold tabular-nums"
                    style={{
                      color: "var(--semantic-text-strong)",
                      fontSize: "var(--typography-text-single-line-default-size)",
                    }}
                  >
                    {formatEuro(nextInvoiceTotal)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex h-5 w-9 items-center justify-center font-bold tracking-wider"
                    style={{
                      backgroundColor: "var(--semantic-surface-canvas)",
                      border: "1px solid var(--semantic-border-default)",
                      borderRadius: "var(--primitive-radius-control)",
                      color: "var(--semantic-action-primary-dark)",
                      fontSize: "9px",
                    }}
                  >
                    {card.brand}
                  </span>
                  <span
                    style={{
                      color: "var(--semantic-text-secondary)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                    }}
                  >
                    Charged to {card.brand === "VISA" ? "Visa" : "Mastercard"}{" "}
                    ending {card.last4}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Row 2: Usage this cycle + AI CREDITS */}
          <UsageAndCreditsRow
            usedCredits={usedCredits}
            quotaCredits={quotaCredits}
            onBuyCredits={() => setBuyCreditsOpen(true)}
          />

          {/* Row 3: Payment method + Billing details */}
          <PaymentAndDetailsRow
            card={card}
            autoTopUp={autoTopUp}
            emailReceipts={emailReceipts}
            billingProfile={billingProfile}
            onToggleAutoTopUp={() => {
              const next = !autoTopUp;
              setAutoTopUp(next);
              pushToast(
                next
                  ? "Auto top-up enabled (25,000 credits for €20 below 5,000)"
                  : "Auto top-up disabled",
                { tone: next ? "success" : "info" }
              );
            }}
            onToggleEmailReceipts={() => {
              const next = !emailReceipts;
              setEmailReceipts(next);
              pushToast(
                next
                  ? `Email receipts enabled for ${billingProfile.email}`
                  : "Email receipts paused",
                { tone: next ? "success" : "info" }
              );
            }}
            onUpdateCard={() => setUpdateCardOpen(true)}
            onEditField={(field) => setEditingField(field)}
          />

          {/* Row 4: Invoices Table */}
          <InvoicesTable
            invoices={invoices}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            retryingId={retryingId}
            payingId={payingId}
            onRetryPayment={handleRetryPayment}
            onPayNow={handlePayNow}
            onOpenCreditNote={(inv) => setCreditNoteInvoice(inv)}
            onDownloadInvoice={(inv) =>
              pushToast(`Downloaded ${inv.invoiceNumber}.pdf`, {
                tone: "success",
              })
            }
            onExportCsv={handleExportCsv}
            onAddExpense={() => setAddExpenseOpen(true)}
            onDeleteInvoice={handleDeleteInvoice}
          />
        </>
      )}

      {/* Modals */}
      {changePlanOpen && (
        <ChangePlanModal
          currentPlanId={plan.id}
          onSelectPlan={handlePlanChange}
          onClose={() => setChangePlanOpen(false)}
        />
      )}

      {buyCreditsOpen && (
        <BuyCreditsModal
          currentQuota={quotaCredits}
          card={card}
          onPurchase={handlePurchaseCredits}
          onClose={() => setBuyCreditsOpen(false)}
        />
      )}

      {updateCardOpen && (
        <UpdateCardModal
          card={card}
          onSave={(next) => {
            setCard(next);
            setUpdateCardOpen(false);
            pushToast(
              `Default card updated to ${next.brand === "VISA" ? "Visa" : "Mastercard"} ending ${next.last4}`,
              { tone: "success" }
            );
          }}
          onClose={() => setUpdateCardOpen(false)}
        />
      )}

      {editingField && (
        <EditBillingFieldModal
          field={editingField}
          profile={billingProfile}
          onSave={(field, val) => {
            setBillingProfile((prev) => ({ ...prev, [field]: val }));
            setEditingField(null);
            pushToast("Billing details saved for upcoming invoices", {
              tone: "success",
            });
          }}
          onClose={() => setEditingField(null)}
        />
      )}

      {creditNoteInvoice && (
        <CreditNoteModal
          invoice={creditNoteInvoice}
          profile={billingProfile}
          onDownload={(inv) =>
            pushToast(`Downloaded ${inv.invoiceNumber}.pdf`, {
              tone: "success",
            })
          }
          onClose={() => setCreditNoteInvoice(null)}
        />
      )}

      {addExpenseOpen && (
        <AddExpenseModal
          nextNumber={nextInvoiceNumber}
          onAdd={(entry) => {
            const created: InvoiceRecord = {
              id: `inv-${Date.now()}`,
              ...entry,
            };
            setInvoices((prev) => [created, ...prev]);
            setAddExpenseOpen(false);
            pushToast(
              `Added ${created.invoiceNumber} (${formatEuro(created.amount)})`,
              { tone: "success" }
            );
          }}
          onClose={() => setAddExpenseOpen(false)}
        />
      )}
    </div>
  );
}
