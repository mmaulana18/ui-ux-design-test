"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type {
  Campaign,
  CampaignObjective,
  ChannelType,
  DeliveryStatus,
} from "@/data/marketingData";

interface CampaignModalProps {
  open: boolean;
  editingCampaign: Campaign | null;
  onClose: () => void;
  onSubmit: (data: {
    id?: string;
    name: string;
    channel: ChannelType;
    delivery: DeliveryStatus;
    objective: CampaignObjective;
    spend: number;
  }) => void;
}

const CHANNELS: ChannelType[] = ["Google Ads", "Meta", "X Ads", "LinkedIn", "Email"];
const OBJECTIVES: CampaignObjective[] = [
  "Awareness",
  "Traffic",
  "Conversions",
  "Leads",
  "Retargeting",
];
const DELIVERIES: DeliveryStatus[] = ["Active", "Paused", "Draft"];

export function CampaignModal({
  open,
  editingCampaign,
  onClose,
  onSubmit,
}: CampaignModalProps) {
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<ChannelType>("Google Ads");
  const [delivery, setDelivery] = useState<DeliveryStatus>("Active");
  const [objective, setObjective] = useState<CampaignObjective>("Awareness");
  const [spend, setSpend] = useState("12500");

  useEffect(() => {
    if (!open) return;
    if (editingCampaign) {
      setName(editingCampaign.name);
      setChannel(editingCampaign.channel);
      setDelivery(editingCampaign.delivery);
      setObjective(editingCampaign.objective);
      setSpend(String(editingCampaign.spend));
    } else {
      setName("");
      setChannel("Google Ads");
      setDelivery("Active");
      setObjective("Awareness");
      setSpend("12500");
    }
  }, [open, editingCampaign]);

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
    const trimmed = name.trim();
    if (!trimmed) return;
    const parsedSpend = Math.max(0, Math.round(Number(spend) || 0));
    onSubmit({
      id: editingCampaign?.id,
      name: trimmed,
      channel,
      delivery,
      objective,
      spend: parsedSpend,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-label={editingCampaign ? "Edit campaign" : "Create new campaign"}
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[3px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />
      <form
        onSubmit={handleSubmit}
        className="animate-scale-in relative z-10 w-full max-w-[440px] overflow-hidden"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
          boxShadow: "var(--shadow-modal)",
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
        >
          <h2
            className="m-0 font-semibold"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-text-single-line-large-size)",
            }}
          >
            {editingCampaign ? "Edit campaign" : "Create new campaign"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            <X size={15} />
          </button>
        </div>

        <div className="flex flex-col gap-3.5 p-4">
          <label className="flex flex-col gap-1.5">
            <span
              className="font-medium"
              style={{
                color: "var(--semantic-text-control)",
                fontSize: "12px",
              }}
            >
              Campaign name
            </span>
            <input
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Q2 Product Launch · US"
              className="w-full px-2.5 outline-none focus:border-[var(--semantic-brand-primary)]"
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
            <label className="flex flex-col gap-1.5">
              <span
                className="font-medium"
                style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
              >
                Channel
              </span>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as ChannelType)}
                className="w-full px-2.5 outline-none cursor-pointer"
                style={{
                  height: "var(--primitive-control-height-default)",
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                }}
              >
                {CHANNELS.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span
                className="font-medium"
                style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
              >
                Objective
              </span>
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value as CampaignObjective)}
                className="w-full px-2.5 outline-none cursor-pointer"
                style={{
                  height: "var(--primitive-control-height-default)",
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                }}
              >
                {OBJECTIVES.map((obj) => (
                  <option key={obj} value={obj}>
                    {obj}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span
                className="font-medium"
                style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
              >
                Delivery status
              </span>
              <select
                value={delivery}
                onChange={(e) => setDelivery(e.target.value as DeliveryStatus)}
                className="w-full px-2.5 outline-none cursor-pointer"
                style={{
                  height: "var(--primitive-control-height-default)",
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                }}
              >
                {DELIVERIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span
                className="font-medium"
                style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
              >
                Budget / Spend ($)
              </span>
              <input
                type="number"
                min={0}
                step={50}
                value={spend}
                onChange={(e) => setSpend(e.target.value)}
                className="w-full px-2.5 outline-none tabular-nums focus:border-[var(--semantic-brand-primary)]"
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
        </div>

        <div
          className="flex items-center justify-end gap-2 px-4 py-3"
          style={{
            backgroundColor: "var(--semantic-surface-subtle)",
            borderTop: "1px solid var(--semantic-border-subtle)",
          }}
        >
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
            {editingCampaign ? "Save changes" : "Create campaign"}
          </button>
        </div>
      </form>
    </div>
  );
}
