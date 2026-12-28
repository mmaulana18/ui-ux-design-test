"use client";

import { useEffect, useRef, useState } from "react";
import { useAppShell } from "@/components/AppShell";
import { FinanceTopbar } from "@/components/finance/FinanceTopbar";
import { FinanceKpiRow } from "@/components/finance/FinanceKpiRow";
import { CashFlowSankeyCard } from "@/components/finance/CashFlowSankeyCard";
import { SpendingByCategoryCard } from "@/components/finance/SpendingByCategoryCard";
import { PortfolioBubbleCard } from "@/components/finance/PortfolioBubbleCard";
import { DailySpendingCard } from "@/components/finance/DailySpendingCard";
import { TransactionsTable } from "@/components/finance/TransactionsTable";
import { TransactionModal } from "@/components/finance/TransactionModal";
import {
  INITIAL_TRANSACTIONS,
  type AccountType,
  type TransactionRecord,
} from "@/data/financeData";

export default function FinanceDashboardPage() {
  const {
    pushToast,
    openMobileMenu,
    pendingSearch,
    consumePendingSearch,
    registerNewAction,
  } = useAppShell();

  const [transactions, setTransactions] =
    useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [search, setSearch] = useState("");
  const [accountFilter, setAccountFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [amountFilter, setAmountFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<TransactionRecord | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Register Cmd+K "Add transaction" shortcut
  useEffect(() => {
    return registerNewAction("/finance", () => {
      setEditingTx(null);
      setModalOpen(true);
    });
  }, [registerNewAction]);

  // Apply Command Palette transaction jump
  useEffect(() => {
    if (pendingSearch?.route === "/finance") {
      setSearch(pendingSearch.query);
      consumePendingSearch();
      setTimeout(() => {
        searchInputRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 120);
    }
  }, [pendingSearch, consumePendingSearch]);

  const activeFilterCount =
    (accountFilter !== "all" ? 1 : 0) +
    (categoryFilter !== "all" ? 1 : 0) +
    (amountFilter !== "all" ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const handleFocusFilters = () => {
    searchInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    setTimeout(() => searchInputRef.current?.focus(), 200);
  };

  const handleSaveTransaction = (
    record: Omit<TransactionRecord, "id">,
    editId?: string
  ) => {
    if (editId) {
      setTransactions((prev) =>
        prev.map((t) => (t.id === editId ? { ...t, ...record } : t))
      );
      pushToast(`Updated transaction "${record.name}"`, { tone: "success" });
    } else {
      const created: TransactionRecord = {
        ...record,
        id: `tx-${Date.now()}`,
      };
      setTransactions((prev) => [created, ...prev]);
      pushToast(`Added transaction "${record.name}"`, { tone: "success" });
    }
  };

  const handleChangeAccount = (id: string, next: AccountType) => {
    const target = transactions.find((t) => t.id === id);
    if (!target || target.account === next) return;
    const prevAcc = target.account;
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, account: next } : t))
    );
    pushToast(`${target.name} moved to ${next}`, {
      tone: "success",
      onUndo: () =>
        setTransactions((prev) =>
          prev.map((t) => (t.id === id ? { ...t, account: prevAcc } : t))
        ),
    });
  };

  const handleDuplicate = (tx: TransactionRecord) => {
    const copy: TransactionRecord = {
      ...tx,
      id: `tx-copy-${Date.now()}`,
      name: `${tx.name} (Copy)`,
      defaultChecked: false,
    };
    setTransactions((prev) => [copy, ...prev]);
    pushToast(`Duplicated "${tx.name}"`, { tone: "info" });
  };

  const handleDelete = (ids: string[]) => {
    const snapshot = transactions;
    const count = ids.length;
    setTransactions((prev) => prev.filter((t) => !ids.includes(t.id)));
    pushToast(
      count === 1 ? "Transaction deleted" : `${count} transactions deleted`,
      {
        tone: "info",
        onUndo: () => setTransactions(snapshot),
      }
    );
  };

  const handleBulkAccount = (ids: string[], next: AccountType) => {
    const snapshot = transactions;
    setTransactions((prev) =>
      prev.map((t) => (ids.includes(t.id) ? { ...t, account: next } : t))
    );
    pushToast(`Moved ${ids.length} transactions to ${next}`, {
      tone: "success",
      onUndo: () => setTransactions(snapshot),
    });
  };

  return (
    <>
      <FinanceTopbar
        onOpenMobileMenu={openMobileMenu}
        onOpenAddTransaction={() => {
          setEditingTx(null);
          setModalOpen(true);
        }}
        onFocusFilters={handleFocusFilters}
        activeFilterCount={activeFilterCount}
      />

      {/* Row 1: 4 Treasury KPI Cards */}
      <FinanceKpiRow />

      {/* Row 2: Full-width Cash Flow Sankey */}
      <CashFlowSankeyCard />

      {/* Row 3: 3 Analytical Cards */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <SpendingByCategoryCard />
        <PortfolioBubbleCard />
        <DailySpendingCard />
      </div>

      {/* Row 4: Financial Transactions Table */}
      <TransactionsTable
        transactions={transactions}
        search={search}
        onSearchChange={setSearch}
        accountFilter={accountFilter}
        onAccountFilterChange={setAccountFilter}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        amountFilter={amountFilter}
        onAmountFilterChange={setAmountFilter}
        searchInputRef={searchInputRef}
        onChangeAccount={handleChangeAccount}
        onEditTransaction={(tx) => {
          setEditingTx(tx);
          setModalOpen(true);
        }}
        onDuplicateTransaction={handleDuplicate}
        onDeleteTransactions={handleDelete}
        onBulkAccount={handleBulkAccount}
      />

      <TransactionModal
        open={modalOpen}
        editingTransaction={editingTx}
        onClose={() => {
          setModalOpen(false);
          setEditingTx(null);
        }}
        onSave={handleSaveTransaction}
      />
    </>
  );
}
