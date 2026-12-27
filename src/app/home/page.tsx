"use client";

import { useEffect, useRef, useState } from "react";
import { useAppShell } from "@/components/AppShell";
import { HomeTopbar } from "@/components/home/HomeTopbar";
import { RecentHiresCard } from "@/components/home/RecentHiresCard";
import { EarnedSoFarCard } from "@/components/home/EarnedSoFarCard";
import { RevenueCard } from "@/components/home/RevenueCard";
import { ContributionsCard } from "@/components/home/ContributionsCard";
import { HomeKpiRow } from "@/components/home/HomeKpiRow";
import { CustomersTable } from "@/components/home/CustomersTable";
import { TicketModal } from "@/components/home/TicketModal";
import {
  INITIAL_CUSTOMERS,
  type CustomerRecord,
  type OrderStatus,
  type PurchaseState,
} from "@/data/homeData";

export default function HomeDashboardPage() {
  const {
    pushToast,
    openMobileMenu,
    pendingSearch,
    consumePendingSearch,
    registerNewAction,
  } = useAppShell();

  const [customers, setCustomers] =
    useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [productFilter, setProductFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] =
    useState<CustomerRecord | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Register Cmd+K "Create ticket" shortcut handler
  useEffect(() => {
    return registerNewAction("/home", () => {
      setEditingCustomer(null);
      setModalOpen(true);
    });
  }, [registerNewAction]);

  // Apply Command Palette customer search jump
  useEffect(() => {
    if (pendingSearch?.route === "/home") {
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
    (priceFilter !== "all" ? 1 : 0) +
    (productFilter !== "all" ? 1 : 0) +
    (regionFilter !== "all" ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const handleFocusFilters = () => {
    searchInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    setTimeout(() => searchInputRef.current?.focus(), 200);
  };

  const handleSaveTicket = (
    record: Omit<CustomerRecord, "id">,
    editId?: string
  ) => {
    if (editId) {
      setCustomers((prev) =>
        prev.map((c) => (c.id === editId ? { ...c, ...record } : c))
      );
      pushToast(`Updated order for ${record.name}`, { tone: "success" });
    } else {
      const created: CustomerRecord = {
        ...record,
        id: `cust-${Date.now()}`,
      };
      setCustomers((prev) => [created, ...prev]);
      pushToast(`Created ticket for ${record.name}`, { tone: "success" });
    }
  };

  const handleChangePurchase = (id: string, next: PurchaseState) => {
    const target = customers.find((c) => c.id === id);
    if (!target || target.purchase === next) return;
    const prevVal = target.purchase;
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, purchase: next } : c))
    );
    pushToast(`${target.name} purchase changed to ${next}`, {
      tone: "success",
      onUndo: () =>
        setCustomers((prev) =>
          prev.map((c) => (c.id === id ? { ...c, purchase: prevVal } : c))
        ),
    });
  };

  const handleChangeStatus = (id: string, next: OrderStatus) => {
    const target = customers.find((c) => c.id === id);
    if (!target || target.status === next) return;
    const prevVal = target.status;
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: next } : c))
    );
    pushToast(`${target.name} status updated to ${next}`, {
      tone: "success",
      onUndo: () =>
        setCustomers((prev) =>
          prev.map((c) => (c.id === id ? { ...c, status: prevVal } : c))
        ),
    });
  };

  const handleDuplicate = (customer: CustomerRecord) => {
    const clone: CustomerRecord = {
      ...customer,
      id: `cust-copy-${Date.now()}`,
      name: `${customer.name} (Copy)`,
      defaultChecked: false,
    };
    setCustomers((prev) => [clone, ...prev]);
    pushToast(`Duplicated order for ${customer.name}`, { tone: "info" });
  };

  const handleDelete = (ids: string[]) => {
    const snapshot = customers;
    const removedCount = ids.length;
    setCustomers((prev) => prev.filter((c) => !ids.includes(c.id)));
    pushToast(
      removedCount === 1
        ? "Customer order deleted"
        : `${removedCount} customer orders deleted`,
      {
        tone: "info",
        onUndo: () => setCustomers(snapshot),
      }
    );
  };

  const handleBulkPurchase = (ids: string[], next: PurchaseState) => {
    const snapshot = customers;
    setCustomers((prev) =>
      prev.map((c) => (ids.includes(c.id) ? { ...c, purchase: next } : c))
    );
    pushToast(`Marked ${ids.length} orders as ${next}`, {
      tone: "success",
      onUndo: () => setCustomers(snapshot),
    });
  };

  return (
    <>
      <HomeTopbar
        onOpenMobileMenu={openMobileMenu}
        onOpenCreateTicket={() => {
          setEditingCustomer(null);
          setModalOpen(true);
        }}
        onFocusFilters={handleFocusFilters}
        activeFilterCount={activeFilterCount}
      />

      {/* Row 1: Recent Hires & Earned So Far */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <RecentHiresCard />
        <EarnedSoFarCard />
      </div>

      {/* Row 2: Revenue & Contributions Heatmap */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <RevenueCard />
        <ContributionsCard />
      </div>

      {/* Row 3: 4 KPI Cards */}
      <HomeKpiRow />

      {/* Row 4: Customers Table */}
      <CustomersTable
        customers={customers}
        search={search}
        onSearchChange={setSearch}
        priceFilter={priceFilter}
        onPriceFilterChange={setPriceFilter}
        productFilter={productFilter}
        onProductFilterChange={setProductFilter}
        regionFilter={regionFilter}
        onRegionFilterChange={setRegionFilter}
        searchInputRef={searchInputRef}
        onChangePurchase={handleChangePurchase}
        onChangeStatus={handleChangeStatus}
        onEditCustomer={(c) => {
          setEditingCustomer(c);
          setModalOpen(true);
        }}
        onDuplicateCustomer={handleDuplicate}
        onDeleteCustomers={handleDelete}
        onBulkPurchase={handleBulkPurchase}
      />

      <TicketModal
        open={modalOpen}
        editingCustomer={editingCustomer}
        onClose={() => {
          setModalOpen(false);
          setEditingCustomer(null);
        }}
        onSave={handleSaveTicket}
      />
    </>
  );
}
