"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type {
  AvatarTone,
  CustomerRecord,
  OrderStatus,
  PurchaseState,
} from "@/data/homeData";

interface TicketModalProps {
  open: boolean;
  editingCustomer: CustomerRecord | null;
  onClose: () => void;
  onSave: (record: Omit<CustomerRecord, "id">, editId?: string) => void;
}

const TONES: AvatarTone[] = [
  "blue",
  "orange",
  "green",
  "purple",
  "pink",
  "cyan",
  "yellow",
  "teal",
];

function computeInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function TicketModal({
  open,
  editingCustomer,
  onClose,
  onSave,
}: TicketModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] =
    useState<CustomerRecord["product"]>("Enterprise");
  const [region, setRegion] =
    useState<CustomerRecord["region"]>("North America");
  const [purchase, setPurchase] = useState<PurchaseState>("Processing");
  const [status, setStatus] = useState<OrderStatus>("Confirmed");
  const [price, setPrice] = useState("1450");

  useEffect(() => {
    if (!open) return;
    if (editingCustomer) {
      setName(editingCustomer.name);
      setEmail(editingCustomer.email);
      setProduct(editingCustomer.product);
      setRegion(editingCustomer.region);
      setPurchase(editingCustomer.purchase);
      setStatus(editingCustomer.status);
      setPrice(String(editingCustomer.price));
    } else {
      setName("");
      setEmail("");
      setProduct("Enterprise");
      setRegion("North America");
      setPurchase("Processing");
      setStatus("Confirmed");
      setPrice("1450");
    }
  }, [open, editingCustomer]);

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
    const cleanName = name.trim();
    if (!cleanName) return;

    const parsedPrice = Math.max(1, Number(price) || 490);
    const tone =
      editingCustomer?.tone ??
      TONES[cleanName.length % TONES.length];

    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

    onSave(
      {
        initials: computeInitials(cleanName),
        name: cleanName,
        email:
          email.trim() ||
          `${cleanName.toLowerCase().replace(/\s+/g, ".")}@coreops.app`,
        product,
        region,
        purchase,
        status,
        lastUpdated: editingCustomer?.lastUpdated ?? today,
        price: parsedPrice,
        tone,
      },
      editingCustomer?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-label={editingCustomer ? "Edit customer order" : "Create ticket"}
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[3px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />

      <form
        onSubmit={handleSubmit}
        className="animate-scale-in relative z-10 flex w-full max-w-[460px] flex-col gap-4 p-5"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
          boxShadow: "var(--shadow-modal)",
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2
              className="m-0 font-bold"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-small-size)",
              }}
            >
              {editingCustomer ? "Edit customer order" : "Create ticket"}
            </h2>
            <p
              className="m-0 mt-0.5"
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              {editingCustomer
                ? "Update fulfillment state, purchase stage, or order price."
                : "Log a new customer order ticket directly into the workspace table."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[6px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            <X size={15} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 sm:col-span-2">
            <span
              className="font-medium"
              style={{
                color: "var(--semantic-text-control)",
                fontSize: "12px",
              }}
            >
              Customer name *
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Elena Rostova"
              className="px-2.5 outline-none focus:border-[var(--semantic-border-focus)]"
              style={{
                height: "var(--primitive-control-height-default)",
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
              Product
            </span>
            <select
              value={product}
              onChange={(e) =>
                setProduct(e.target.value as CustomerRecord["product"])
              }
              className="px-2.5 outline-none"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            >
              <option value="Enterprise">Enterprise</option>
              <option value="Analytics Pro">Analytics Pro</option>
              <option value="Cloud API">Cloud API</option>
              <option value="Core Suite">Core Suite</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span
              className="font-medium"
              style={{
                color: "var(--semantic-text-control)",
                fontSize: "12px",
              }}
            >
              Region
            </span>
            <select
              value={region}
              onChange={(e) =>
                setRegion(e.target.value as CustomerRecord["region"])
              }
              className="px-2.5 outline-none"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            >
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="APAC">APAC</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span
              className="font-medium"
              style={{
                color: "var(--semantic-text-control)",
                fontSize: "12px",
              }}
            >
              Purchase
            </span>
            <select
              value={purchase}
              onChange={(e) => setPurchase(e.target.value as PurchaseState)}
              className="px-2.5 outline-none"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            >
              <option value="Waiting">Waiting</option>
              <option value="Processing">Processing</option>
              <option value="Completed">Completed</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span
              className="font-medium"
              style={{
                color: "var(--semantic-text-control)",
                fontSize: "12px",
              }}
            >
              Status
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
              className="px-2.5 outline-none"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            >
              <option value="Confirmed">Confirmed</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivery waiting">Delivery waiting</option>
              <option value="Delivery failed">Delivery failed</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span
              className="font-medium"
              style={{
                color: "var(--semantic-text-control)",
                fontSize: "12px",
              }}
            >
              Order Price (USD)
            </span>
            <input
              type="number"
              min={1}
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="px-2.5 tabular-nums outline-none focus:border-[var(--semantic-border-focus)]"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            />
          </label>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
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
            {editingCustomer ? "Save changes" : "Create ticket"}
          </button>
        </div>
      </form>
    </div>
  );
}
