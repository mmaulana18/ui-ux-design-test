"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ChevronDown,
  ArrowUpDown,
  Pencil,
  MoreHorizontal,
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Trash2,
  Copy,
  ShoppingCart,
  Repeat,
  ArrowDownLeft,
  Zap,
  Car,
  X,
} from "lucide-react";
import {
  formatTxAmount,
  type AccountType,
  type TransactionRecord,
  type TxCategory,
} from "@/data/financeData";

interface TransactionsTableProps {
  transactions: TransactionRecord[];
  search: string;
  onSearchChange: (v: string) => void;
  accountFilter: string;
  onAccountFilterChange: (v: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (v: string) => void;
  amountFilter: string;
  onAmountFilterChange: (v: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onChangeAccount: (id: string, next: AccountType) => void;
  onEditTransaction: (tx: TransactionRecord) => void;
  onDuplicateTransaction: (tx: TransactionRecord) => void;
  onDeleteTransactions: (ids: string[]) => void;
  onBulkAccount: (ids: string[], next: AccountType) => void;
}

type SortKey = "name" | "date" | "amount";

const ACCOUNTS: AccountType[] = ["Savings", "Credit card", "Checking"];
const CATEGORIES: TxCategory[] = [
  "Groceries",
  "Subscriptions",
  "Income",
  "Utilities",
  "Transport",
];

function getAccountDotColor(acc: AccountType): string {
  if (acc === "Savings") return "var(--primitive-color-purple-bright)";
  if (acc === "Credit card") return "var(--primitive-color-yellow-bright)";
  return "var(--primitive-color-green-bright)";
}

function getCategoryPillStyle(cat: TxCategory) {
  switch (cat) {
    case "Groceries":
      return {
        backgroundColor: "var(--primitive-color-yellow-light-2)",
        color: "var(--primitive-color-token-ink-yellow)",
      };
    case "Subscriptions":
      return {
        backgroundColor: "var(--primitive-color-purple-light-2)",
        color: "var(--primitive-color-token-ink-purple)",
      };
    case "Income":
      return {
        backgroundColor: "var(--primitive-color-green-light-2)",
        color: "var(--primitive-color-token-ink-green)",
      };
    case "Utilities":
      return {
        backgroundColor: "var(--primitive-color-blue-light-2)",
        color: "var(--primitive-color-token-ink-blue)",
      };
    case "Transport":
      return {
        backgroundColor: "var(--primitive-color-pink-light-2)",
        color: "var(--primitive-color-token-ink-pink)",
      };
  }
}

function CategoryIcon({ category }: { category: TxCategory }) {
  const props = { size: 13, strokeWidth: 1.75 };
  if (category === "Groceries") return <ShoppingCart {...props} />;
  if (category === "Subscriptions") return <Repeat {...props} />;
  if (category === "Income") return <ArrowDownLeft {...props} />;
  if (category === "Utilities") return <Zap {...props} />;
  return <Car {...props} />;
}

export function TransactionsTable({
  transactions,
  search,
  onSearchChange,
  accountFilter,
  onAccountFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  amountFilter,
  onAmountFilterChange,
  searchInputRef,
  onChangeAccount,
  onEditTransaction,
  onDuplicateTransaction,
  onDeleteTransactions,
  onBulkAccount,
}: TransactionsTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    transactions.filter((t) => t.defaultChecked).map((t) => t.id)
  );
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [openMenu, setOpenMenu] = useState<{
    id: string;
    type: "account" | "actions";
  } | null>(null);
  const [page, setPage] = useState(1);

  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (tableRef.current && !tableRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const valid = new Set(transactions.map((t) => t.id));
    setSelectedIds((prev) => prev.filter((id) => valid.has(id)));
  }, [transactions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = transactions.filter((t) => {
      if (
        q &&
        !t.name.toLowerCase().includes(q) &&
        !t.account.toLowerCase().includes(q) &&
        !t.category.toLowerCase().includes(q) &&
        !t.date.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (accountFilter !== "all" && t.account !== accountFilter) return false;
      if (categoryFilter !== "all" && t.category !== categoryFilter)
        return false;
      if (amountFilter === "income" && t.amount < 0) return false;
      if (amountFilter === "expense" && t.amount >= 0) return false;
      if (amountFilter === "large" && Math.abs(t.amount) < 100) return false;
      return true;
    });

    if (!sortKey) return list;
    return [...list].sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortKey === "amount") return (a.amount - b.amount) * mul;
      if (sortKey === "date") {
        return (
          (new Date(a.date).getTime() - new Date(b.date).getTime()) * mul
        );
      }
      return a.name.localeCompare(b.name) * mul;
    });
  }, [
    transactions,
    search,
    accountFilter,
    categoryFilter,
    amountFilter,
    sortKey,
    sortDir,
  ]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const allSelected =
    filtered.length > 0 && filtered.every((t) => selectedIds.includes(t.id));
  const someSelected = selectedIds.length > 0 && !allSelected;

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((t) => t.id));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const hasActiveFilter =
    search.trim() !== "" ||
    accountFilter !== "all" ||
    categoryFilter !== "all" ||
    amountFilter !== "all";

  const totalBadgeLabel = hasActiveFilter
    ? `${filtered.length} matching`
    : `${130 + transactions.length} transactions`;

  return (
    <section
      ref={tableRef}
      aria-label="Financial transactions table"
      className="surface-card animate-enter stagger-6 flex flex-col overflow-hidden"
    >
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-small-size)",
            }}
          >
            Total Results
          </span>
          <span
            className="inline-flex items-center px-2 py-0.5 font-medium tabular-nums"
            style={{
              backgroundColor: "var(--semantic-surface-control)",
              color: "var(--semantic-text-secondary)",
              borderRadius: "var(--primitive-radius-token)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {totalBadgeLabel}
          </span>
        </div>

        {/* 3 Filter Dropdowns + Search */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Account Filter */}
          <div className="relative">
            <select
              aria-label="Filter by account"
              value={accountFilter}
              onChange={(e) => onAccountFilterChange(e.target.value)}
              className="appearance-none cursor-pointer pl-2.5 pr-7 font-medium outline-none transition-colors hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                height: "var(--primitive-control-height-sm)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-control)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              <option value="all">All accounts</option>
              {ACCOUNTS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => onCategoryFilterChange(e.target.value)}
              className="appearance-none cursor-pointer pl-2.5 pr-7 font-medium outline-none transition-colors hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                height: "var(--primitive-control-height-sm)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-control)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Amount Filter */}
          <div className="relative">
            <select
              aria-label="Filter by amount"
              value={amountFilter}
              onChange={(e) => onAmountFilterChange(e.target.value)}
              className="appearance-none cursor-pointer pl-2.5 pr-7 font-medium outline-none transition-colors hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                height: "var(--primitive-control-height-sm)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-control)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              <option value="all">All amounts</option>
              <option value="income">Income (+)</option>
              <option value="expense">Expenses (-)</option>
              <option value="large">$100 or more</option>
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search
              size={13}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-muted)" }}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search"
              aria-label="Search transactions"
              className="w-[168px] pl-7 pr-7 outline-none transition-colors focus:border-[var(--semantic-brand-primary)]"
              style={{
                height: "var(--primitive-control-height-sm)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-control)",
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer opacity-70 hover:opacity-100"
                style={{ color: "var(--semantic-text-secondary)" }}
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Inline Bulk Action Bar (placed cleanly inside card flow, never floating over viewport edge) */}
      {selectedIds.length > 0 && (
        <div
          className="animate-scale-in mx-4 my-2.5 flex w-fit flex-wrap items-center gap-2 px-3 py-1.5"
          style={{
            backgroundColor: "var(--semantic-surface-inverse)",
            color: "var(--semantic-text-inverse)",
            borderRadius: "var(--primitive-radius-dialog)",
            fontSize: "var(--typography-text-single-line-small-size)",
          }}
        >
          <span className="font-semibold tabular-nums">
            {selectedIds.length} selected
          </span>
          <span className="opacity-35">|</span>
          <button
            type="button"
            onClick={() => onBulkAccount(selectedIds, "Checking")}
            className="tactile-btn rounded px-2 py-0.5 cursor-pointer hover:bg-white/15"
          >
            Move to Checking
          </button>
          <button
            type="button"
            onClick={() => {
              onDeleteTransactions(selectedIds);
              setSelectedIds([]);
            }}
            className="tactile-btn flex items-center gap-1 rounded px-2 py-0.5 cursor-pointer hover:bg-white/15"
            style={{ color: "var(--primitive-color-red-light-1)" }}
          >
            <Trash2 size={12} />
            Delete
          </button>
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            aria-label="Clear selection"
            className="ml-1 cursor-pointer opacity-75 hover:opacity-100"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr
              style={{
                backgroundColor: "var(--semantic-surface-subtle)",
                borderBottom: "1px solid var(--semantic-border-subtle)",
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              <th className="w-10 px-4 py-2.5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={
                    allSelected ? "true" : someSelected ? "mixed" : "false"
                  }
                  aria-label="Select all transactions"
                  onClick={toggleSelectAll}
                  className="flex h-4 w-4 items-center justify-center cursor-pointer transition-colors"
                  style={{
                    borderRadius: "var(--primitive-radius-control)",
                    backgroundColor:
                      allSelected || someSelected
                        ? "var(--semantic-brand-primary)"
                        : "var(--semantic-surface-canvas)",
                    border:
                      allSelected || someSelected
                        ? "1px solid var(--semantic-brand-primary)"
                        : "1px solid var(--semantic-border-default)",
                    color: "var(--semantic-text-inverse)",
                  }}
                >
                  {allSelected ? (
                    <Check size={11} strokeWidth={2.5} />
                  ) : someSelected ? (
                    <Minus size={11} strokeWidth={2.5} />
                  ) : null}
                </button>
              </th>
              <th className="px-3 py-2.5 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("name")}
                  className="flex items-center gap-1 cursor-pointer hover:text-[var(--semantic-text-strong)]"
                >
                  <span>Transaction</span>
                  <ArrowUpDown size={12} />
                </button>
              </th>
              <th className="px-3 py-2.5 font-medium">Account</th>
              <th className="px-3 py-2.5 font-medium">Category</th>
              <th className="px-3 py-2.5 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("date")}
                  className="flex items-center gap-1 cursor-pointer hover:text-[var(--semantic-text-strong)]"
                >
                  <span>Date</span>
                  <ArrowUpDown size={12} />
                </button>
              </th>
              <th className="px-3 py-2.5 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("amount")}
                  className="flex items-center gap-1 cursor-pointer hover:text-[var(--semantic-text-strong)]"
                >
                  <span>Amount</span>
                  <ArrowUpDown size={12} />
                </button>
              </th>
              <th className="w-[104px] px-4 py-2.5 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--semantic-border-subtle)]">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  No transactions match the current filters.{" "}
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange("");
                      onAccountFilterChange("all");
                      onCategoryFilterChange("all");
                      onAmountFilterChange("all");
                    }}
                    className="cursor-pointer font-semibold underline"
                    style={{ color: "var(--semantic-brand-primary)" }}
                  >
                    Reset filters
                  </button>
                </td>
              </tr>
            ) : (
              filtered.map((tx) => {
                const isSelected = selectedIds.includes(tx.id);
                const isIncome = tx.amount >= 0;
                const catStyle = getCategoryPillStyle(tx.category);

                return (
                  <tr
                    key={tx.id}
                    className="transition-colors hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      backgroundColor: isSelected
                        ? "var(--semantic-surface-linked-record)"
                        : "var(--semantic-surface-canvas)",
                    }}
                  >
                    {/* Checkbox */}
                    <td className="px-4 py-2.5">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isSelected}
                        aria-label={`Select ${tx.name}`}
                        onClick={() => toggleRow(tx.id)}
                        className="flex h-4 w-4 items-center justify-center cursor-pointer transition-colors"
                        style={{
                          borderRadius: "var(--primitive-radius-control)",
                          backgroundColor: isSelected
                            ? "var(--semantic-brand-primary)"
                            : "var(--semantic-surface-canvas)",
                          border: isSelected
                            ? "1px solid var(--semantic-brand-primary)"
                            : "1px solid var(--semantic-border-default)",
                          color: "var(--semantic-text-inverse)",
                        }}
                      >
                        {isSelected && <Check size={11} strokeWidth={2.5} />}
                      </button>
                    </td>

                    {/* Transaction Name + 24x24 Icon */}
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center"
                          style={{
                            backgroundColor: "var(--semantic-surface-control)",
                            color: "var(--semantic-text-control)",
                            borderRadius: "var(--primitive-radius-dialog)",
                          }}
                        >
                          <CategoryIcon category={tx.category} />
                        </span>
                        <span
                          className="font-medium"
                          style={{ color: "var(--semantic-text-strong)" }}
                        >
                          {tx.name}
                        </span>
                      </div>
                    </td>

                    {/* Account Inline Switcher */}
                    <td className="relative px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu((prev) =>
                            prev?.id === tx.id && prev.type === "account"
                              ? null
                              : { id: tx.id, type: "account" }
                          )
                        }
                        className="tactile-btn inline-flex items-center gap-1.5 px-2 py-0.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                        style={{
                          backgroundColor: "var(--semantic-surface-canvas)",
                          border: "1px solid var(--semantic-border-default)",
                          borderRadius: "var(--primitive-radius-token)",
                          color: "var(--semantic-text-primary)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                          fontWeight: 500,
                        }}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: getAccountDotColor(tx.account),
                          }}
                        />
                        <span>{tx.account}</span>
                        <ChevronDown
                          size={11}
                          style={{ color: "var(--semantic-text-muted)" }}
                        />
                      </button>

                      {openMenu?.id === tx.id && openMenu.type === "account" && (
                        <div
                          className="animate-scale-in absolute left-3 top-10 z-30 w-[144px] py-1"
                          style={{
                            backgroundColor: "var(--semantic-surface-canvas)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            boxShadow: "var(--shadow-popover)",
                          }}
                        >
                          {ACCOUNTS.map((acc) => (
                            <button
                              key={acc}
                              type="button"
                              onClick={() => {
                                onChangeAccount(tx.id, acc);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center justify-between px-2.5 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                              style={{ color: "var(--semantic-text-primary)" }}
                            >
                              <span className="flex items-center gap-1.5">
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{
                                    backgroundColor: getAccountDotColor(acc),
                                  }}
                                />
                                {acc}
                              </span>
                              {tx.account === acc && (
                                <Check
                                  size={12}
                                  style={{
                                    color: "var(--semantic-brand-primary)",
                                  }}
                                />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </td>

                    {/* Category Pill */}
                    <td className="px-3 py-2.5">
                      <span
                        className="inline-flex items-center px-2 py-0.5 font-medium"
                        style={{
                          ...catStyle,
                          borderRadius: "var(--primitive-radius-token)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                        }}
                      >
                        {tx.category}
                      </span>
                    </td>

                    {/* Date */}
                    <td
                      className="px-3 py-2.5 tabular-nums"
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize:
                          "var(--typography-text-single-line-default-size)",
                      }}
                    >
                      {tx.date}
                    </td>

                    {/* Amount */}
                    <td className="px-3 py-2.5 tabular-nums">
                      {isIncome ? (
                        <span
                          className="inline-flex items-center px-2 py-0.5 font-semibold"
                          style={{
                            backgroundColor:
                              "var(--semantic-status-positive-subtle)",
                            color: "var(--semantic-status-positive-text)",
                            borderRadius: "var(--primitive-radius-token)",
                            fontSize:
                              "var(--typography-text-single-line-small-size)",
                          }}
                        >
                          {formatTxAmount(tx.amount)}
                        </span>
                      ) : (
                        <span
                          className="font-semibold"
                          style={{ color: "var(--semantic-text-strong)" }}
                        >
                          {formatTxAmount(tx.amount)}
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="relative px-4 py-2.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onDeleteTransactions([tx.id])}
                          aria-label={`Delete ${tx.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[4px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <Trash2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditTransaction(tx)}
                          aria-label={`Edit ${tx.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[4px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenu((prev) =>
                              prev?.id === tx.id && prev.type === "actions"
                                ? null
                                : { id: tx.id, type: "actions" }
                            )
                          }
                          aria-label={`More actions for ${tx.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[4px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <MoreHorizontal size={14} />
                        </button>
                      </div>

                      {openMenu?.id === tx.id && openMenu.type === "actions" && (
                        <div
                          className="animate-scale-in absolute right-4 top-10 z-30 w-[144px] py-1"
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
                              onEditTransaction(tx);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                            style={{ color: "var(--semantic-text-primary)" }}
                          >
                            <Pencil size={12} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDuplicateTransaction(tx);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                            style={{ color: "var(--semantic-text-primary)" }}
                          >
                            <Copy size={12} />
                            Duplicate
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteTransactions([tx.id]);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                            style={{ color: "var(--semantic-action-danger)" }}
                          >
                            <Trash2 size={12} />
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
        style={{ borderTop: "1px solid var(--semantic-border-subtle)" }}
      >
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="tactile-btn flex items-center gap-1.5 px-2.5 cursor-pointer disabled:opacity-45 hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-control)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={13} />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((num) => {
            const active = page === num;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className="tactile-btn flex h-7 w-7 items-center justify-center cursor-pointer tabular-nums"
                style={{
                  backgroundColor: active
                    ? "var(--semantic-surface-control)"
                    : "transparent",
                  color: active
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-secondary)",
                  borderRadius: "var(--primitive-radius-control)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                  fontWeight: active ? 600 : 500,
                }}
              >
                {num}
              </button>
            );
          })}
          <span
            className="px-1 text-[12px]"
            style={{ color: "var(--semantic-text-muted)" }}
          >
            …
          </span>
          <button
            type="button"
            onClick={() => setPage(14)}
            className="tactile-btn flex h-7 w-7 items-center justify-center cursor-pointer tabular-nums"
            style={{
              backgroundColor:
                page === 14
                  ? "var(--semantic-surface-control)"
                  : "transparent",
              color:
                page === 14
                  ? "var(--semantic-text-strong)"
                  : "var(--semantic-text-secondary)",
              borderRadius: "var(--primitive-radius-control)",
              fontSize: "var(--typography-text-single-line-small-size)",
              fontWeight: page === 14 ? 600 : 500,
            }}
          >
            14
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(14, p + 1))}
          disabled={page === 14}
          className="tactile-btn flex items-center gap-1.5 px-2.5 cursor-pointer disabled:opacity-45 hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            height: "var(--primitive-control-height-sm)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-control)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
            fontWeight: 500,
          }}
        >
          <span>Next</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </section>
  );
}
