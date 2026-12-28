"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ChevronDown,
  Download,
  MoreHorizontal,
  Plus,
  ArrowUpDown,
  ArrowLeft,
  ArrowRight,
  Loader2,
  FileText,
  Trash2,
  Eye,
  X,
} from "lucide-react";
import {
  formatEuro,
  type InvoiceRecord,
  type InvoiceStatus,
} from "@/data/billingData";

interface InvoicesTableProps {
  invoices: InvoiceRecord[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  retryingId: string | null;
  payingId: string | null;
  onRetryPayment: (invoice: InvoiceRecord) => void;
  onPayNow: (invoice: InvoiceRecord) => void;
  onOpenCreditNote: (invoice: InvoiceRecord) => void;
  onDownloadInvoice: (invoice: InvoiceRecord) => void;
  onExportCsv: () => void;
  onAddExpense: () => void;
  onDeleteInvoice: (invoice: InvoiceRecord) => void;
}

const STATUS_STYLE: Record<
  InvoiceStatus,
  { bg: string; color: string }
> = {
  Processing: {
    bg: "var(--primitive-color-blue-light-2)",
    color: "var(--primitive-color-token-ink-blue)",
  },
  Due: {
    bg: "var(--semantic-status-warning-subtle)",
    color: "var(--semantic-status-warning-text)",
  },
  Failed: {
    bg: "var(--semantic-status-critical-subtle)",
    color: "var(--semantic-status-critical-text)",
  },
  Paid: {
    bg: "var(--semantic-status-positive-subtle)",
    color: "var(--semantic-status-positive-text)",
  },
  Refunded: {
    bg: "var(--semantic-surface-control)",
    color: "var(--semantic-text-secondary)",
  },
};

const ALL_STATUSES: ("All statuses" | InvoiceStatus)[] = [
  "All statuses",
  "Processing",
  "Due",
  "Failed",
  "Paid",
  "Refunded",
];

const PAGE_SIZE = 8;

export function InvoicesTable({
  invoices,
  searchQuery,
  onSearchChange,
  retryingId,
  payingId,
  onRetryPayment,
  onPayNow,
  onOpenCreditNote,
  onDownloadInvoice,
  onExportCsv,
  onAddExpense,
  onDeleteInvoice,
}: InvoicesTableProps) {
  const [statusFilter, setStatusFilter] = useState<"All statuses" | InvoiceStatus>(
    "All statuses"
  );
  const [statusMenuOpen, setStatusMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [openActionRowId, setOpenActionRowId] = useState<string | null>(null);
  const statusMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        statusMenuRef.current &&
        !statusMenuRef.current.contains(e.target as Node)
      ) {
        setStatusMenuOpen(false);
      }
      setOpenActionRowId(null);
    };
    document.addEventListener("click", onOutside);
    return () => document.removeEventListener("click", onOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return invoices
      .filter((inv) => {
        if (statusFilter !== "All statuses" && inv.status !== statusFilter) {
          return false;
        }
        if (
          q &&
          !inv.invoiceNumber.toLowerCase().includes(q) &&
          !inv.description.toLowerCase().includes(q) &&
          !inv.status.toLowerCase().includes(q) &&
          !inv.date.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const diff =
          sortBy === "date" ? a.dateSort - b.dateSort : a.amount - b.amount;
        return sortDir === "asc" ? diff : -diff;
      });
  }, [invoices, searchQuery, statusFilter, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const toggleSort = (col: "date" | "amount") => {
    if (sortBy === col) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(col);
      setSortDir("desc");
    }
    setPage(1);
  };

  return (
    <section
      className="animate-enter stagger-6 flex flex-col overflow-hidden"
      style={{
        backgroundColor: "var(--semantic-surface-canvas)",
        border: "1px solid var(--semantic-border-default)",
        borderRadius: "var(--primitive-radius-dialog)",
      }}
    >
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
        style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
      >
        <div className="flex items-center gap-2.5">
          <h2
            className="m-0"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-small-size)",
              lineHeight: "var(--typography-heading-small-line-height)",
              fontWeight: "var(--typography-font-weight-bold)",
            }}
          >
            Invoices
          </h2>
          <span
            className="px-2 py-0.5 tabular-nums"
            style={{
              backgroundColor: "var(--semantic-surface-control)",
              color: "var(--semantic-text-secondary)",
              borderRadius: "var(--primitive-radius-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
              fontWeight: "var(--typography-font-weight-medium)",
            }}
          >
            Showing {filtered.length} invoices
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Custom Status Filter Dropdown */}
          <div className="relative" ref={statusMenuRef}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setStatusMenuOpen((o) => !o);
              }}
              className="tactile-btn inline-flex items-center gap-2 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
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
              <span>{statusFilter}</span>
              <ChevronDown
                size={13}
                style={{
                  color: "var(--semantic-text-secondary)",
                  transform: statusMenuOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform var(--duration-fast) var(--ease-standard)",
                }}
              />
            </button>

            {statusMenuOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="animate-scale-in absolute right-0 top-full z-30 mt-1.5 min-w-[155px] p-1"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  boxShadow: "var(--shadow-popover)",
                }}
              >
                {ALL_STATUSES.map((st) => {
                  const selected = st === statusFilter;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setStatusFilter(st);
                        setStatusMenuOpen(false);
                        setPage(1);
                      }}
                      className="tactile-btn flex w-full items-center justify-between px-2.5 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                      style={{
                        borderRadius: "var(--primitive-radius-control)",
                        backgroundColor: selected
                          ? "var(--semantic-brand-subtle)"
                          : "transparent",
                        color: selected
                          ? "var(--semantic-brand-ink)"
                          : "var(--semantic-text-control)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                        fontWeight: selected
                          ? "var(--typography-font-weight-semibold)"
                          : "var(--typography-font-weight-regular)",
                      }}
                    >
                      <span>{st}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Search Input */}
          <div
            className="flex items-center gap-2 px-2.5"
            style={{
              height: "var(--primitive-control-height-default)",
              width: "190px",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <Search size={13} style={{ color: "var(--semantic-text-muted)" }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setPage(1);
              }}
              placeholder="Search"
              aria-label="Search invoices"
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
                className="flex items-center justify-center cursor-pointer"
                style={{ color: "var(--semantic-text-muted)" }}
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Export Button */}
          <button
            type="button"
            onClick={onExportCsv}
            className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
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
            <Download size={13} style={{ color: "var(--semantic-text-secondary)" }} />
            <span>Export</span>
          </button>

          {/* + Add expense CTA */}
          <button
            type="button"
            onClick={onAddExpense}
            className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:opacity-95"
            style={{
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-inverse)",
              fontSize: "var(--typography-text-single-line-default-size)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            <Plus size={14} strokeWidth={2.2} />
            <span>Add expense</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr
              style={{
                backgroundColor: "var(--semantic-surface-subtle)",
                borderBottom: "1px solid var(--semantic-border-subtle)",
              }}
            >
              <th
                className="px-4 py-2.5 font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Invoice
              </th>
              <th className="px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => toggleSort("date")}
                  className="inline-flex items-center gap-1 font-medium cursor-pointer hover:text-[var(--semantic-text-strong)]"
                  style={{
                    color:
                      sortBy === "date"
                        ? "var(--semantic-text-strong)"
                        : "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  <span>Date</span>
                  <ArrowUpDown size={11} />
                </button>
              </th>
              <th className="px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => toggleSort("amount")}
                  className="inline-flex items-center gap-1 font-medium cursor-pointer hover:text-[var(--semantic-text-strong)]"
                  style={{
                    color:
                      sortBy === "amount"
                        ? "var(--semantic-text-strong)"
                        : "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  <span>Amount</span>
                  <ArrowUpDown size={11} />
                </button>
              </th>
              <th
                className="px-4 py-2.5 font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Status
              </th>
              <th
                className="px-4 py-2.5 text-right font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  No invoices match your search or filter.
                </td>
              </tr>
            ) : (
              pageItems.map((inv) => {
                const badge = STATUS_STYLE[inv.status];
                const isRetrying = retryingId === inv.id;
                const isPaying = payingId === inv.id;

                return (
                  <tr
                    key={inv.id}
                    className="transition-colors hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      borderBottom: "1px solid var(--semantic-border-subtle)",
                    }}
                  >
                    {/* Invoice + Description */}
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-0.5">
                        <span
                          className="font-semibold tabular-nums"
                          style={{
                            color: "var(--semantic-text-strong)",
                            fontSize:
                              "var(--typography-text-single-line-default-size)",
                          }}
                        >
                          {inv.invoiceNumber}
                        </span>
                        <span
                          style={{
                            color: "var(--semantic-text-secondary)",
                            fontSize:
                              "var(--typography-text-single-line-small-size)",
                          }}
                        >
                          {inv.description}
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td
                      className="px-4 py-3 whitespace-nowrap tabular-nums"
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                      }}
                    >
                      {inv.date}
                    </td>

                    {/* Amount */}
                    <td
                      className="px-4 py-3 whitespace-nowrap tabular-nums font-semibold"
                      style={{
                        color: "var(--semantic-text-strong)",
                        fontSize: "var(--typography-text-single-line-default-size)",
                      }}
                    >
                      {formatEuro(inv.amount)}
                    </td>

                    {/* Status Pill */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className="inline-flex items-center px-2 py-0.5 font-medium"
                        style={{
                          backgroundColor: badge.bg,
                          color: badge.color,
                          borderRadius: "var(--primitive-radius-control)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                        }}
                      >
                        {inv.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="relative inline-flex items-center justify-end gap-1.5">
                        {inv.status === "Due" && (
                          <button
                            type="button"
                            disabled={isPaying}
                            onClick={() => onPayNow(inv)}
                            className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-control)] disabled:opacity-60"
                            style={{
                              height: "var(--primitive-control-height-sm)",
                              backgroundColor: "var(--semantic-surface-canvas)",
                              border: "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-dialog)",
                              color: "var(--semantic-text-strong)",
                              fontSize:
                                "var(--typography-text-single-line-small-size)",
                              fontWeight: "var(--typography-font-weight-medium)",
                            }}
                          >
                            {isPaying && (
                              <Loader2 size={11} className="animate-spin" />
                            )}
                            <span>{isPaying ? "Paying..." : "Pay now"}</span>
                          </button>
                        )}

                        {inv.status === "Failed" && (
                          <button
                            type="button"
                            disabled={isRetrying}
                            onClick={() => onRetryPayment(inv)}
                            className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-control)] disabled:opacity-60"
                            style={{
                              height: "var(--primitive-control-height-sm)",
                              backgroundColor: "var(--semantic-surface-canvas)",
                              border: "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-dialog)",
                              color: "var(--semantic-text-strong)",
                              fontSize:
                                "var(--typography-text-single-line-small-size)",
                              fontWeight: "var(--typography-font-weight-medium)",
                            }}
                          >
                            {isRetrying && (
                              <Loader2 size={11} className="animate-spin" />
                            )}
                            <span>
                              {isRetrying ? "Retrying..." : "Retry payment"}
                            </span>
                          </button>
                        )}

                        {inv.status === "Refunded" && (
                          <button
                            type="button"
                            onClick={() => onOpenCreditNote(inv)}
                            className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                            style={{
                              height: "var(--primitive-control-height-sm)",
                              backgroundColor: "var(--semantic-surface-canvas)",
                              border: "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-dialog)",
                              color: "var(--semantic-text-control)",
                              fontSize:
                                "var(--typography-text-single-line-small-size)",
                              fontWeight: "var(--typography-font-weight-medium)",
                            }}
                          >
                            Credit note
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onDownloadInvoice(inv)}
                          title={`Download ${inv.invoiceNumber} PDF`}
                          aria-label={`Download ${inv.invoiceNumber}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[5px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <Download size={14} />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenActionRowId((id) =>
                              id === inv.id ? null : inv.id
                            );
                          }}
                          aria-label={`More actions for ${inv.invoiceNumber}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[5px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <MoreHorizontal size={14} />
                        </button>

                        {openActionRowId === inv.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="animate-scale-in absolute right-0 top-full z-30 mt-1 w-[160px] p-1 text-left"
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
                                onOpenCreditNote(inv);
                                setOpenActionRowId(null);
                              }}
                              className="tactile-btn flex w-full items-center gap-2 px-2.5 py-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-text-control)",
                                fontSize: "12px",
                              }}
                            >
                              <Eye size={13} />
                              <span>View summary</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDownloadInvoice(inv);
                                setOpenActionRowId(null);
                              }}
                              className="tactile-btn flex w-full items-center gap-2 px-2.5 py-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-text-control)",
                                fontSize: "12px",
                              }}
                            >
                              <FileText size={13} />
                              <span>Download PDF</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteInvoice(inv);
                                setOpenActionRowId(null);
                              }}
                              className="tactile-btn flex w-full items-center gap-2 px-2.5 py-1.5 cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-action-danger)",
                                fontSize: "12px",
                              }}
                            >
                              <Trash2 size={13} />
                              <span>Delete record</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)] disabled:opacity-45 disabled:cursor-not-allowed"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          <ArrowLeft size={12} />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }).map((_, i) => {
            const pNum = i + 1;
            const active = pNum === safePage;
            return (
              <button
                key={pNum}
                type="button"
                onClick={() => setPage(pNum)}
                className="tactile-btn flex h-7 w-7 items-center justify-center tabular-nums cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  backgroundColor: active
                    ? "var(--semantic-surface-control)"
                    : "transparent",
                  border: active
                    ? "1px solid var(--semantic-border-default)"
                    : "1px solid transparent",
                  color: active
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                  fontWeight: active
                    ? "var(--typography-font-weight-semibold)"
                    : "var(--typography-font-weight-medium)",
                }}
              >
                {pNum}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)] disabled:opacity-45 disabled:cursor-not-allowed"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          <span>Next</span>
          <ArrowRight size={12} />
        </button>
      </div>
    </section>
  );
}
