"use client";

import { useEffect, useRef, useState } from "react";
import {
  Globe,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Copy,
  Trash2,
  X,
  Check,
  Loader2,
} from "lucide-react";
import {
  ALL_WEBHOOK_EVENTS,
  type WebhookRecord,
} from "@/data/integrationsData";

interface WebhooksSectionProps {
  webhooks: WebhookRecord[];
  retryingId: string | null;
  onAddWebhook: (webhook: WebhookRecord) => void;
  onRetryWebhook: (webhook: WebhookRecord) => void;
  onCopyUrl: (webhook: WebhookRecord) => void;
  onDeleteWebhook: (webhook: WebhookRecord) => void;
}

export function WebhooksSection({
  webhooks,
  retryingId,
  onAddWebhook,
  onRetryWebhook,
  onCopyUrl,
  onDeleteWebhook,
}: WebhooksSectionProps) {
  const [addOpen, setAddOpen] = useState(false);
  const [menuId, setMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Add endpoint modal state
  const [urlInput, setUrlInput] = useState("https://hooks.coreops.dev/events");
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "ticket.created",
    "invoice.paid",
    "member.invited",
  ]);

  useEffect(() => {
    if (!menuId) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuId(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuId]);

  const toggleEvent = (ev: string) => {
    setSelectedEvents((prev) =>
      prev.includes(ev)
        ? prev.length > 1
          ? prev.filter((item) => item !== ev)
          : prev
        : [...prev, ev]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    if (!cleaned) return;
    const created: WebhookRecord = {
      id: `wh-${Date.now()}`,
      url: cleaned.startsWith("http") ? cleaned : `https://${cleaned}`,
      eventTypes: selectedEvents,
      status: "Healthy",
      lastDeliveryTime: "Just now",
      lastDeliveryDetail: "200 OK",
    };
    onAddWebhook(created);
    setAddOpen(false);
    setUrlInput("https://hooks.coreops.dev/events");
  };

  return (
    <section className="animate-enter stagger-3 flex flex-col gap-3">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2
            className="m-0"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-xsmall-size)",
              lineHeight: "var(--typography-heading-xsmall-line-height)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            Webhooks
          </h2>
          <p
            className="m-0"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
              lineHeight: "var(--typography-text-single-line-small-line-height)",
            }}
          >
            Send CoreOps events to your own services as they happen.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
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
          <Plus size={13} />
          <span>Add endpoint</span>
        </button>
      </div>

      {/* Webhooks Table Card */}
      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr
                style={{
                  backgroundColor: "var(--semantic-surface-subtle)",
                  borderBottom: "1px solid var(--semantic-border-default)",
                  height: "var(--primitive-control-height-lg)",
                }}
              >
                <th
                  className="px-4 font-medium"
                  style={{ fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Endpoint
                </th>
                <th
                  className="px-3 font-medium"
                  style={{ width: "136px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Events
                </th>
                <th
                  className="px-3 font-medium"
                  style={{ width: "126px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Status
                </th>
                <th
                  className="px-3 font-medium"
                  style={{ width: "210px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Last delivery
                </th>
                <th
                  className="px-4 text-right font-medium"
                  style={{ width: "64px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {webhooks.map((wh, idx) => {
                const isLast = idx === webhooks.length - 1;
                const isFailing = wh.status === "Failing";
                const isRetrying = retryingId === wh.id;

                return (
                  <tr
                    key={wh.id}
                    className="transition-colors hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      borderBottom: isLast
                        ? "none"
                        : "1px solid var(--semantic-border-subtle)",
                    }}
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex shrink-0 items-center justify-center"
                          style={{
                            width: "var(--primitive-control-height-sm)",
                            height: "var(--primitive-control-height-sm)",
                            backgroundColor: "var(--semantic-surface-subtle)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            color: "var(--semantic-text-secondary)",
                          }}
                        >
                          <Globe size={13} />
                        </div>
                        <span
                          className="font-medium break-all"
                          style={{
                            color: "var(--semantic-text-strong)",
                            fontSize: "13px",
                          }}
                        >
                          {wh.url}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-2.5">
                      <span
                        title={wh.eventTypes.join(", ")}
                        className="inline-block px-2 py-0.5"
                        style={{
                          backgroundColor: "var(--semantic-surface-control)",
                          border: "1px solid var(--semantic-border-default)",
                          borderRadius: "var(--primitive-radius-control)",
                          color: "var(--semantic-text-control)",
                          fontSize: "11px",
                          fontWeight: "var(--typography-font-weight-medium)",
                        }}
                      >
                        {wh.eventTypes.length} event types
                      </span>
                    </td>

                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-1.5">
                        {isRetrying ? (
                          <Loader2
                            size={12}
                            className="animate-spin"
                            style={{ color: "var(--semantic-brand-primary)" }}
                          />
                        ) : (
                          <span
                            className="inline-block h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: isFailing
                                ? "var(--semantic-status-critical)"
                                : "var(--semantic-status-positive)",
                            }}
                          />
                        )}
                        <span
                          className="font-medium"
                          style={{
                            color: "var(--semantic-text-strong)",
                            fontSize: "13px",
                          }}
                        >
                          {isRetrying ? "Testing..." : wh.status}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-2.5">
                      <div className="flex flex-col">
                        <span
                          style={{
                            color: "var(--semantic-text-primary)",
                            fontSize: "13px",
                          }}
                        >
                          {wh.lastDeliveryTime}
                        </span>
                        <span
                          style={{
                            color: isFailing
                              ? "var(--semantic-status-critical)"
                              : "var(--semantic-text-secondary)",
                            fontSize: "11px",
                          }}
                        >
                          {wh.lastDeliveryDetail}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-2.5 text-right">
                      <div
                        className="relative inline-block"
                        ref={menuId === wh.id ? menuRef : null}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setMenuId((cur) => (cur === wh.id ? null : wh.id))
                          }
                          aria-label={`Webhook actions for ${wh.url}`}
                          className="tactile-btn inline-flex h-7 w-7 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{
                            borderRadius: "var(--primitive-radius-control)",
                            color: "var(--semantic-text-secondary)",
                          }}
                        >
                          <MoreHorizontal size={14} />
                        </button>

                        {menuId === wh.id && (
                          <div
                            className="animate-scale-in absolute right-0 bottom-8 z-30 w-44 p-1 text-left"
                            style={{
                              backgroundColor: "var(--semantic-surface-canvas)",
                              border: "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-dialog)",
                              boxShadow: "var(--shadow-popover)",
                            }}
                          >
                            <button
                              type="button"
                              disabled={isRetrying}
                              onClick={() => {
                                setMenuId(null);
                                onRetryWebhook(wh);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-brand-primary)",
                                fontWeight: 500,
                              }}
                            >
                              <RefreshCw size={12} />
                              <span>
                                {isFailing ? "Retry delivery" : "Test delivery"}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setMenuId(null);
                                onCopyUrl(wh);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-text-strong)",
                              }}
                            >
                              <Copy size={12} />
                              <span>Copy URL</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setMenuId(null);
                                onDeleteWebhook(wh);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 text-[12px] cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-status-critical)",
                              }}
                            >
                              <Trash2 size={12} />
                              <span>Delete endpoint</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Endpoint Modal */}
      {addOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Add webhook endpoint"
        >
          <div
            className="animate-backdrop fixed inset-0 backdrop-blur-[2px]"
            style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
            onClick={() => setAddOpen(false)}
          />
          <div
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
                <h3
                  className="m-0 font-semibold"
                  style={{ color: "var(--semantic-text-strong)", fontSize: "15px" }}
                >
                  Add webhook endpoint
                </h3>
                <p
                  className="m-0 text-[11px]"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  Deliver signed JSON event payloads from CoreOps over HTTPS.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                aria-label="Close modal"
                className="tactile-btn flex h-7 w-7 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  color: "var(--semantic-text-secondary)",
                }}
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <label className="flex flex-col gap-1">
                <span
                  className="text-[11px] font-medium"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  Endpoint URL
                </span>
                <input
                  type="url"
                  required
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://api.coreops.app/hooks/custom"
                  className="px-2.5 outline-none"
                  style={{
                    height: "var(--primitive-control-height-default)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-surface-canvas)",
                    color: "var(--semantic-text-strong)",
                    fontSize: "13px",
                  }}
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <span
                  className="text-[11px] font-medium"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  Event types ({selectedEvents.length} selected)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_WEBHOOK_EVENTS.map((ev) => {
                    const active = selectedEvents.includes(ev);
                    return (
                      <button
                        key={ev}
                        type="button"
                        onClick={() => toggleEvent(ev)}
                        className="tactile-btn inline-flex items-center gap-1 px-2 py-1 font-mono cursor-pointer"
                        style={{
                          borderRadius: "var(--primitive-radius-control)",
                          backgroundColor: active
                            ? "var(--semantic-brand-subtle)"
                            : "var(--semantic-surface-subtle)",
                          color: active
                            ? "var(--semantic-brand-ink)"
                            : "var(--semantic-text-secondary)",
                          border: active
                            ? "1px solid var(--primitive-color-purple-light-1)"
                            : "1px solid var(--semantic-border-default)",
                          fontSize: "11px",
                        }}
                      >
                        {active && <Check size={10} />}
                        <span>{ev}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                  style={{
                    height: "var(--primitive-control-height-default)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-surface-canvas)",
                    color: "var(--semantic-text-control)",
                    fontSize: "13px",
                    fontWeight: 500,
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="tactile-btn px-3.5 cursor-pointer hover:opacity-95"
                  style={{
                    height: "var(--primitive-control-height-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                    backgroundColor: "var(--semantic-brand-primary)",
                    color: "var(--semantic-text-inverse)",
                    fontSize: "13px",
                    fontWeight: 500,
                  }}
                >
                  Add endpoint
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
