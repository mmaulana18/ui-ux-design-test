"use client";

import { useEffect, useState } from "react";
import { X, ChevronDown } from "lucide-react";
import type {
  AccountType,
  TransactionRecord,
  TxCategory,
} from "@/data/financeData";

interface TransactionModalProps {
  open: boolean;
  editingTransaction: TransactionRecord | null;
  onClose: () => void;
  onSave: (record: Omit<TransactionRecord, "id">, editId?: string) => void;
}

const ACCOUNTS: AccountType[] = ["Savings", "Credit card", "Checking"];
const CATEGORIES: TxCategory[] = [
  "Groceries",
  "Subscriptions",
  "Income",
  "Utilities",
  "Transport",
];

function formatTodayDate(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function TransactionModal({
  open,
  editingTransaction,
  onClose,
  onSave,
}: TransactionModalProps) {
  const [name, setName] = useState("");
  const [txType, setTxType] = useState<"expense" | "income">("expense");
  const [account, setAccount] = useState<AccountType>("Savings");
  const [category, setCategory] = useState<TxCategory>("Groceries");
  const [amountStr, setAmountStr] = useState("120");

  useEffect(() => {
    if (!open) return;
    if (editingTransaction) {
      setName(editingTransaction.name);
      setTxType(editingTransaction.amount >= 0 ? "income" : "expense");
      setAccount(editingTransaction.account);
      setCategory(editingTransaction.category);
      setAmountStr(String(Math.abs(editingTransaction.amount)));
    } else {
      setName("");
      setTxType("expense");
      setAccount("Savings");
      setCategory("Groceries");
      setAmountStr("120");
    }
  }, [open, editingTransaction]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    const parsed = Math.max(1, Math.round(Number(amountStr) || 0));
    if (!cleaned) return;
    const signedAmount = txType === "income" ? parsed : -parsed;
    onSave(
      {
        name: cleaned,
        account,
        category: txType === "income" ? "Income" : category,
        date: editingTransaction?.date ?? formatTodayDate(),
        amount: signedAmount,
      },
      editingTransaction?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        backgroundColor: "var(--semantic-surface-scrim)",
        backdropFilter: "blur(3px)",
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tx-modal-title"
        className="animate-scale-in w-full max-w-[440px] overflow-hidden"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
          boxShadow: "var(--shadow-popover)",
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
        >
          <h2
            id="tx-modal-title"
            className="m-0 font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-small-size)",
            }}
          >
            {editingTransaction ? "Edit transaction" : "Add transaction"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[4px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-4">
          {/* Merchant / Description */}
          <label className="flex flex-col gap-1">
            <span
              className="font-medium"
              style={{
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              Transaction name
            </span>
            <input
              type="text"
              required
              autoFocus
              placeholder="e.g. Trader Joe's Market"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 outline-none transition-colors focus:border-[var(--semantic-brand-primary)]"
              style={{
                height: "var(--primitive-control-height-lg)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-control)",
                color: "var(--semantic-text-strong)",
              }}
            />
          </label>

          {/* Type Toggle + Amount */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <span
                className="font-medium"
                style={{
                  color: "var(--semantic-text-control)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Type
              </span>
              <div
                className="grid grid-cols-2 p-0.5"
                style={{
                  height: "var(--primitive-control-height-lg)",
                  backgroundColor: "var(--semantic-surface-control)",
                  borderRadius: "var(--primitive-radius-control)",
                }}
              >
                {(["expense", "income"] as const).map((t) => {
                  const active = txType === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setTxType(t);
                        if (t === "income") setCategory("Income");
                        else if (category === "Income") setCategory("Groceries");
                      }}
                      className="cursor-pointer rounded-[2px] text-[12px] font-medium capitalize transition-all"
                      style={{
                        backgroundColor: active
                          ? "var(--semantic-surface-canvas)"
                          : "transparent",
                        color: active
                          ? "var(--semantic-text-strong)"
                          : "var(--semantic-text-secondary)",
                        boxShadow: active ? "var(--shadow-card)" : "none",
                      }}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex flex-col gap-1">
              <span
                className="font-medium"
                style={{
                  color: "var(--semantic-text-control)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Amount (USD)
              </span>
              <input
                type="number"
                min={1}
                step={1}
                required
                value={amountStr}
                onChange={(e) => setAmountStr(e.target.value)}
                className="w-full px-3 tabular-nums outline-none transition-colors focus:border-[var(--semantic-brand-primary)]"
                style={{
                  height: "var(--primitive-control-height-lg)",
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-control)",
                  color: "var(--semantic-text-strong)",
                }}
              />
            </label>
          </div>

          {/* Account & Category */}
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span
                className="font-medium"
                style={{
                  color: "var(--semantic-text-control)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Account
              </span>
              <div className="relative">
                <select
                  value={account}
                  onChange={(e) => setAccount(e.target.value as AccountType)}
                  className="appearance-none w-full cursor-pointer pl-3 pr-8 outline-none"
                  style={{
                    height: "var(--primitive-control-height-lg)",
                    backgroundColor: "var(--semantic-surface-canvas)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-control)",
                    color: "var(--semantic-text-strong)",
                  }}
                >
                  {ACCOUNTS.map((acc) => (
                    <option key={acc} value={acc}>
                      {acc}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--semantic-text-secondary)" }}
                />
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span
                className="font-medium"
                style={{
                  color: "var(--semantic-text-control)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Category
              </span>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => {
                    const next = e.target.value as TxCategory;
                    setCategory(next);
                    if (next === "Income") setTxType("income");
                  }}
                  className="appearance-none w-full cursor-pointer pl-3 pr-8 outline-none"
                  style={{
                    height: "var(--primitive-control-height-lg)",
                    backgroundColor: "var(--semantic-surface-canvas)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-control)",
                    color: "var(--semantic-text-strong)",
                  }}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--semantic-text-secondary)" }}
                />
              </div>
            </label>
          </div>

          {/* Actions */}
          <div
            className="mt-1 flex items-center justify-end gap-2 pt-3"
            style={{ borderTop: "1px solid var(--semantic-border-subtle)" }}
          >
            <button
              type="button"
              onClick={onClose}
              className="tactile-btn px-3.5 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
                fontWeight: 500,
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="tactile-btn px-4 cursor-pointer hover:brightness-110"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-brand-primary)",
                color: "var(--semantic-text-inverse)",
                borderRadius: "var(--primitive-radius-dialog)",
                fontWeight: 600,
              }}
            >
              {editingTransaction ? "Save changes" : "Add transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
