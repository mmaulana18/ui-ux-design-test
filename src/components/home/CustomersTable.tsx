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
  CheckCircle2,
  X,
} from "lucide-react";
import {
  AVATAR_TONE_STYLES,
  formatDotPrice,
  type CustomerRecord,
  type OrderStatus,
  type PurchaseState,
} from "@/data/homeData";

interface CustomersTableProps {
  customers: CustomerRecord[];
  search: string;
  onSearchChange: (v: string) => void;
  priceFilter: string;
  onPriceFilterChange: (v: string) => void;
  productFilter: string;
  onProductFilterChange: (v: string) => void;
  regionFilter: string;
  onRegionFilterChange: (v: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onChangePurchase: (id: string, next: PurchaseState) => void;
  onChangeStatus: (id: string, next: OrderStatus) => void;
  onEditCustomer: (customer: CustomerRecord) => void;
  onDuplicateCustomer: (customer: CustomerRecord) => void;
  onDeleteCustomers: (ids: string[]) => void;
  onBulkPurchase: (ids: string[], next: PurchaseState) => void;
}

type SortKey = "name" | "lastUpdated" | "price";

const PURCHASE_OPTIONS: PurchaseState[] = ["Waiting", "Completed", "Processing"];
const STATUS_OPTIONS: OrderStatus[] = [
  "Delivery failed",
  "Shipped",
  "Delivery waiting",
  "Confirmed",
];

function getPurchaseDotColor(p: PurchaseState) {
  if (p === "Completed") return "var(--primitive-color-green-bright)";
  if (p === "Processing") return "var(--primitive-color-purple-bright)";
  return "var(--primitive-color-yellow-bright)";
}

function getStatusPillStyle(s: OrderStatus) {
  if (s === "Shipped") {
    return {
      backgroundColor: "var(--primitive-color-green-light-2)",
      color: "var(--primitive-color-token-ink-green)",
    };
  }
  if (s === "Delivery waiting") {
    return {
      backgroundColor: "var(--primitive-color-yellow-light-2)",
      color: "var(--primitive-color-token-ink-yellow)",
    };
  }
  if (s === "Confirmed") {
    return {
      backgroundColor: "var(--primitive-color-cyan-light-2)",
      color: "var(--primitive-color-token-ink-cyan)",
    };
  }
  return {
    backgroundColor: "var(--primitive-color-red-light-2)",
    color: "var(--primitive-color-token-ink-red)",
  };
}

export function CustomersTable({
  customers,
  search,
  onSearchChange,
  priceFilter,
  onPriceFilterChange,
  productFilter,
  onProductFilterChange,
  regionFilter,
  onRegionFilterChange,
  searchInputRef,
  onChangePurchase,
  onChangeStatus,
  onEditCustomer,
  onDuplicateCustomer,
  onDeleteCustomers,
  onBulkPurchase,
}: CustomersTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    customers.filter((c) => c.defaultChecked).map((c) => c.id)
  );
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [openMenu, setOpenMenu] = useState<{
    id: string;
    type: "purchase" | "status" | "actions";
  } | null>(null);
  const [page, setPage] = useState(1);

  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (tableRef.current && !tableRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  // Keep selectedIds pruned when rows are deleted
  useEffect(() => {
    const valid = new Set(customers.map((c) => c.id));
    setSelectedIds((prev) => prev.filter((id) => valid.has(id)));
  }, [customers]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = customers.filter((c) => {
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.purchase.toLowerCase().includes(q) &&
        !c.status.toLowerCase().includes(q) &&
        !c.product.toLowerCase().includes(q) &&
        !c.region.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (priceFilter === "under-1000" && c.price >= 1000) return false;
      if (priceFilter === "1000-3000" && (c.price < 1000 || c.price > 3000))
        return false;
      if (priceFilter === "over-3000" && c.price <= 3000) return false;
      if (productFilter !== "all" && c.product !== productFilter) return false;
      if (regionFilter !== "all" && c.region !== regionFilter) return false;
      return true;
    });

    if (!sortKey) return list;
    return [...list].sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortKey === "price") return (a.price - b.price) * mul;
      if (sortKey === "lastUpdated") {
        return (
          (new Date(a.lastUpdated).getTime() -
            new Date(b.lastUpdated).getTime()) *
          mul
        );
      }
      return a.name.localeCompare(b.name) * mul;
    });
  }, [
    customers,
    search,
    priceFilter,
    productFilter,
    regionFilter,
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
    filtered.length > 0 && filtered.every((c) => selectedIds.includes(c.id));
  const someSelected = selectedIds.length > 0 && !allSelected;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((c) => c.id));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalResultsLabel =
    filtered.length === customers.length
      ? `${648 + customers.length} customers`
      : `${filtered.length} of ${customers.length} shown`;

  return (
    <section
      ref={tableRef}
      className="animate-enter stagger-5 relative overflow-visible"
      style={{
        backgroundColor: "var(--semantic-surface-canvas)",
        border: "1px solid var(--semantic-border-default)",
        borderRadius: "var(--primitive-radius-dialog)",
      }}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-col gap-0.5">
          <h2
            className="m-0 font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-xsmall-size)",
              lineHeight: "20px",
            }}
          >
            Total Results
          </h2>
          <span
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {totalResultsLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Price Filter */}
          <div className="relative">
            <select
              aria-label="Filter by price"
              value={priceFilter}
              onChange={(e) => onPriceFilterChange(e.target.value)}
              className="tactile-btn appearance-none cursor-pointer pr-6 pl-2.5 font-medium outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            >
              <option value="all">All prices</option>
              <option value="under-1000">Under $1,000</option>
              <option value="1000-3000">$1,000 – $3,000</option>
              <option value="over-3000">Over $3,000</option>
            </select>
            <ChevronDown
              size={12}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Product Filter */}
          <div className="relative">
            <select
              aria-label="Filter by product"
              value={productFilter}
              onChange={(e) => onProductFilterChange(e.target.value)}
              className="tactile-btn appearance-none cursor-pointer pr-6 pl-2.5 font-medium outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            >
              <option value="all">All products</option>
              <option value="Enterprise">Enterprise</option>
              <option value="Analytics Pro">Analytics Pro</option>
              <option value="Cloud API">Cloud API</option>
              <option value="Core Suite">Core Suite</option>
            </select>
            <ChevronDown
              size={12}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Region Filter */}
          <div className="relative">
            <select
              aria-label="Filter by region"
              value={regionFilter}
              onChange={(e) => onRegionFilterChange(e.target.value)}
              className="tactile-btn appearance-none cursor-pointer pr-6 pl-2.5 font-medium outline-none hover:border-[var(--primitive-color-gray-token-light-1)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            >
              <option value="all">All regions</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="APAC">APAC</option>
            </select>
            <ChevronDown
              size={12}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Search Input */}
          <div
            className="flex items-center gap-2 px-2.5"
            style={{
              width: "200px",
              height: "var(--primitive-control-height-default)",
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <Search size={14} style={{ color: "var(--semantic-text-muted)" }} />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search"
              aria-label="Search customers"
              className="w-full bg-transparent outline-none"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="cursor-pointer border-0 bg-transparent p-0"
                style={{ color: "var(--semantic-text-muted)" }}
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr
              style={{
                height: "var(--primitive-control-height-lg)",
                backgroundColor: "var(--semantic-surface-subtle)",
                borderTop: "1px solid var(--semantic-border-default)",
                borderBottom: "1px solid var(--semantic-border-default)",
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              <th className="w-11 pl-4 pr-2 font-medium">
                <button
                  type="button"
                  onClick={toggleAll}
                  aria-label="Select all customers"
                  className="tactile-btn flex h-4 w-4 items-center justify-center cursor-pointer"
                  style={{
                    borderRadius: "var(--primitive-radius-control)",
                    backgroundColor:
                      allSelected || someSelected
                        ? "var(--semantic-brand-primary)"
                        : "var(--semantic-surface-canvas)",
                    border: `1px solid ${
                      allSelected || someSelected
                        ? "var(--semantic-brand-primary)"
                        : "var(--semantic-border-default)"
                    }`,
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
              <th className="px-2 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("name")}
                  className="inline-flex items-center gap-1 cursor-pointer border-0 bg-transparent p-0 font-medium hover:text-[var(--semantic-text-strong)]"
                  style={{ color: "inherit" }}
                >
                  <span>Customer name</span>
                  <ArrowUpDown size={11} />
                </button>
              </th>
              <th className="w-[164px] px-2 font-medium">Purchase</th>
              <th className="w-[164px] px-2 font-medium">Status</th>
              <th className="w-[144px] px-2 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("lastUpdated")}
                  className="inline-flex items-center gap-1 cursor-pointer border-0 bg-transparent p-0 font-medium hover:text-[var(--semantic-text-strong)]"
                  style={{ color: "inherit" }}
                >
                  <span>Last updated</span>
                  <ArrowUpDown size={11} />
                </button>
              </th>
              <th className="w-[116px] px-2 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("price")}
                  className="inline-flex items-center gap-1 cursor-pointer border-0 bg-transparent p-0 font-medium hover:text-[var(--semantic-text-strong)]"
                  style={{ color: "inherit" }}
                >
                  <span>Price</span>
                  <ArrowUpDown size={11} />
                </button>
              </th>
              <th className="w-[88px] pr-4 pl-2 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-10 text-center"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  No customers match your current filters.
                </td>
              </tr>
            ) : (
              filtered.map((row, idx) => {
                const isSelected = selectedIds.includes(row.id);
                const tone = AVATAR_TONE_STYLES[row.tone];
                const isLast = idx === filtered.length - 1;
                const statusStyle = getStatusPillStyle(row.status);

                return (
                  <tr
                    key={row.id}
                    className="transition-colors duration-150 hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      height: "44px",
                      borderBottom: isLast
                        ? "none"
                        : "1px solid var(--semantic-border-subtle)",
                      backgroundColor: isSelected
                        ? "rgba(124, 57, 237, 0.035)"
                        : undefined,
                    }}
                  >
                    {/* Checkbox */}
                    <td className="pl-4 pr-2">
                      <button
                        type="button"
                        onClick={() => toggleRow(row.id)}
                        aria-label={`Select ${row.name}`}
                        className="tactile-btn flex h-4 w-4 items-center justify-center cursor-pointer"
                        style={{
                          borderRadius: "var(--primitive-radius-control)",
                          backgroundColor: isSelected
                            ? "var(--semantic-brand-primary)"
                            : "var(--semantic-surface-canvas)",
                          border: `1px solid ${
                            isSelected
                              ? "var(--semantic-brand-primary)"
                              : "var(--semantic-border-default)"
                          }`,
                          color: "var(--semantic-text-inverse)",
                        }}
                      >
                        {isSelected && <Check size={11} strokeWidth={2.5} />}
                      </button>
                    </td>

                    {/* Customer Name */}
                    <td className="px-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex h-6 w-6 shrink-0 items-center justify-center font-semibold"
                          style={{
                            borderRadius: "var(--primitive-radius-full)",
                            backgroundColor: tone.bg,
                            color: tone.color,
                            border: "1px solid var(--semantic-border-avatar)",
                            fontSize:
                              "var(--typography-text-single-line-small-size)",
                          }}
                        >
                          {row.initials}
                        </div>
                        <span
                          className="font-medium truncate"
                          style={{ color: "var(--semantic-text-strong)" }}
                        >
                          {row.name}
                        </span>
                      </div>
                    </td>

                    {/* Inline Purchase Switcher */}
                    <td className="relative px-2">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu((m) =>
                            m?.id === row.id && m.type === "purchase"
                              ? null
                              : { id: row.id, type: "purchase" }
                          )
                        }
                        className="tactile-btn inline-flex items-center gap-1.5 px-2 cursor-pointer hover:border-[var(--primitive-color-gray-token-light-1)]"
                        style={{
                          height: "var(--primitive-control-height-sm)",
                          backgroundColor: "var(--semantic-surface-canvas)",
                          border: "1px solid var(--semantic-border-default)",
                          borderRadius: "var(--primitive-radius-control)",
                          color: "var(--semantic-text-control)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                          fontWeight: 500,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: getPurchaseDotColor(row.purchase),
                          }}
                        />
                        <span>{row.purchase}</span>
                        <ChevronDown
                          size={11}
                          style={{ color: "var(--semantic-text-secondary)" }}
                        />
                      </button>

                      {openMenu?.id === row.id &&
                        openMenu.type === "purchase" && (
                          <div
                            className="animate-scale-in absolute left-2 top-10 z-30 w-[132px] p-1"
                            style={{
                              backgroundColor: "var(--semantic-surface-canvas)",
                              border:
                                "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-dialog)",
                              boxShadow: "var(--shadow-popover)",
                            }}
                          >
                            {PURCHASE_OPTIONS.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  onChangePurchase(row.id, opt);
                                  setOpenMenu(null);
                                }}
                                className="flex w-full items-center justify-between px-2 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                                style={{
                                  borderRadius:
                                    "var(--primitive-radius-control)",
                                  fontSize: "12px",
                                  color: "var(--semantic-text-strong)",
                                }}
                              >
                                <span className="flex items-center gap-1.5">
                                  <span
                                    className="h-1.5 w-1.5 rounded-full"
                                    style={{
                                      backgroundColor: getPurchaseDotColor(opt),
                                    }}
                                  />
                                  {opt}
                                </span>
                                {row.purchase === opt && (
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

                    {/* Inline Status Switcher */}
                    <td className="relative px-2">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu((m) =>
                            m?.id === row.id && m.type === "status"
                              ? null
                              : { id: row.id, type: "status" }
                          )
                        }
                        className="tactile-btn inline-flex items-center px-2 py-1 font-medium cursor-pointer hover:brightness-95"
                        style={{
                          ...statusStyle,
                          borderRadius: "var(--primitive-radius-control)",
                          fontSize:
                            "var(--typography-text-single-line-small-size)",
                          lineHeight: "14px",
                        }}
                      >
                        {row.status}
                      </button>

                      {openMenu?.id === row.id && openMenu.type === "status" && (
                        <div
                          className="animate-scale-in absolute left-2 top-10 z-30 w-[148px] p-1"
                          style={{
                            backgroundColor: "var(--semantic-surface-canvas)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            boxShadow: "var(--shadow-popover)",
                          }}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                onChangeStatus(row.id, opt);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center justify-between px-2 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                fontSize: "12px",
                                color: "var(--semantic-text-strong)",
                              }}
                            >
                              <span>{opt}</span>
                              {row.status === opt && (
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

                    {/* Last Updated */}
                    <td
                      className="px-2 tabular-nums"
                      style={{ color: "var(--semantic-text-secondary)" }}
                    >
                      {row.lastUpdated}
                    </td>

                    {/* Price */}
                    <td
                      className="px-2 font-medium tabular-nums"
                      style={{ color: "var(--semantic-text-strong)" }}
                    >
                      {formatDotPrice(row.price)}
                    </td>

                    {/* Actions */}
                    <td className="relative pr-4 pl-2 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEditCustomer(row)}
                          aria-label={`Edit ${row.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[4px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <Pencil size={14} strokeWidth={1.6} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenu((m) =>
                              m?.id === row.id && m.type === "actions"
                                ? null
                                : { id: row.id, type: "actions" }
                            )
                          }
                          aria-label={`More actions for ${row.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[4px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <MoreHorizontal size={15} />
                        </button>
                      </div>

                      {openMenu?.id === row.id &&
                        openMenu.type === "actions" && (
                          <div
                            className="animate-scale-in absolute right-4 top-10 z-30 w-[144px] p-1 text-left"
                            style={{
                              backgroundColor: "var(--semantic-surface-canvas)",
                              border:
                                "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-dialog)",
                              boxShadow: "var(--shadow-popover)",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                onEditCustomer(row);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-text-strong)",
                                fontSize: "12px",
                              }}
                            >
                              <Pencil size={12} />
                              Edit order
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDuplicateCustomer(row);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-text-strong)",
                                fontSize: "12px",
                              }}
                            >
                              <Copy size={12} />
                              Duplicate
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteCustomers([row.id]);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-status-critical-text)",
                                fontSize: "12px",
                              }}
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

      {/* Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div
          className="animate-toast mx-4 my-3 flex w-fit flex-wrap items-center gap-2 px-3 py-2"
          style={{
            backgroundColor: "var(--semantic-surface-inverse)",
            color: "var(--semantic-text-inverse)",
            borderRadius: "var(--primitive-radius-dialog)",
            boxShadow: "var(--shadow-toast)",
          }}
        >
          <span className="text-[12px] font-semibold tabular-nums">
            {selectedIds.length} selected
          </span>
          <span className="h-3.5 w-[1px] bg-white/20" />
          <button
            type="button"
            onClick={() => {
              onBulkPurchase(selectedIds, "Completed");
              setSelectedIds([]);
            }}
            className="tactile-btn inline-flex items-center gap-1 rounded-[4px] bg-white/10 px-2 py-1 text-[11px] font-medium hover:bg-white/20 cursor-pointer"
          >
            <CheckCircle2 size={12} />
            Mark Completed
          </button>
          <button
            type="button"
            onClick={() => {
              onDeleteCustomers(selectedIds);
              setSelectedIds([]);
            }}
            className="tactile-btn inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-[11px] font-medium cursor-pointer hover:brightness-110"
            style={{
              backgroundColor: "var(--semantic-action-danger)",
              color: "var(--semantic-text-inverse)",
            }}
          >
            <Trash2 size={12} />
            Delete
          </button>
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            aria-label="Clear selection"
            className="ml-1 opacity-75 hover:opacity-100 cursor-pointer border-0 bg-transparent p-0 text-white"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Pagination */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 p-4"
        style={{ borderTop: "1px solid var(--semantic-border-default)" }}
      >
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-subtle)] disabled:opacity-50"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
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
                className="tactile-btn flex h-8 w-8 items-center justify-center tabular-nums cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor: active
                    ? "var(--semantic-surface-control)"
                    : "transparent",
                  border: active
                    ? "1px solid var(--semantic-border-default)"
                    : "1px solid transparent",
                  color: active
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-secondary)",
                  fontWeight: active ? 600 : 500,
                }}
              >
                {num}
              </button>
            );
          })}
          <span
            className="flex h-8 w-8 items-center justify-center"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            …
          </span>
          <button
            type="button"
            onClick={() => setPage(55)}
            className="tactile-btn flex h-8 w-8 items-center justify-center tabular-nums cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{
              borderRadius: "var(--primitive-radius-dialog)",
              backgroundColor:
                page === 55 ? "var(--semantic-surface-control)" : "transparent",
              border:
                page === 55
                  ? "1px solid var(--semantic-border-default)"
                  : "1px solid transparent",
              color:
                page === 55
                  ? "var(--semantic-text-strong)"
                  : "var(--semantic-text-secondary)",
              fontWeight: page === 55 ? 600 : 500,
            }}
          >
            55
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(55, p + 1))}
          disabled={page === 55}
          className="tactile-btn inline-flex items-center gap-1.5 px-2.5 cursor-pointer hover:bg-[var(--semantic-surface-subtle)] disabled:opacity-50"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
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
