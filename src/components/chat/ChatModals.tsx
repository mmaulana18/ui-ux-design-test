"use client";

import { useState, type FormEvent } from "react";
import { X, Send } from "lucide-react";
import type { AvatarTone } from "@/data/chatData";

interface NewMessageModalProps {
  onCreateThread: (payload: {
    name: string;
    role: string;
    kind: "direct" | "channel";
    tone: AvatarTone;
    message: string;
  }) => void;
  onClose: () => void;
}

const TONES: AvatarTone[] = [
  "purple",
  "blue",
  "green",
  "cyan",
  "orange",
  "teal",
];

export function NewMessageModal({
  onCreateThread,
  onClose,
}: NewMessageModalProps) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Product Operations");
  const [kind, setKind] = useState<"direct" | "channel">("direct");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const tone = TONES[name.trim().length % TONES.length];
    onCreateThread({
      name: name.trim(),
      role: role.trim() || "CoreOps Team",
      kind,
      tone,
      message: message.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Start a new message"
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[3px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />
      <div
        className="animate-scale-in relative z-10 w-full max-w-[460px] overflow-hidden"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
          boxShadow: "var(--shadow-modal)",
        }}
      >
        <div
          className="flex items-start justify-between gap-3 px-5 py-4"
          style={{ borderBottom: "1px solid var(--semantic-border-subtle)" }}
        >
          <div className="flex flex-col gap-0.5">
            <h3
              className="m-0"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-small-size)",
                fontWeight: "var(--typography-font-weight-bold)",
              }}
            >
              New message or invite
            </h3>
            <p
              className="m-0"
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              Start a direct conversation or create a CoreOps channel thread.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="tactile-btn flex h-7 w-7 items-center justify-center rounded-[5px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-5">
          <div className="flex gap-2">
            {(
              [
                { id: "direct", label: "Direct message" },
                { id: "channel", label: "Team channel" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setKind(opt.id)}
                className="tactile-btn flex-1 py-2 cursor-pointer"
                style={{
                  backgroundColor:
                    kind === opt.id
                      ? "var(--semantic-brand-subtle)"
                      : "var(--semantic-surface-subtle)",
                  border:
                    kind === opt.id
                      ? "1.5px solid var(--semantic-brand-primary)"
                      : "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                  fontSize: "12px",
                  fontWeight: "var(--typography-font-weight-semibold)",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <label className="flex flex-col gap-1">
            <span
              className="font-medium"
              style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
            >
              {kind === "direct" ? "Team member name" : "Channel name"}
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                kind === "direct" ? "e.g. Elena Vance" : "e.g. #q1-launch-ops"
              }
              required
              className="px-3 outline-none"
              style={{
                height: "var(--primitive-control-height-lg)",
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
              style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
            >
              Role / topic
            </span>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="px-3 outline-none"
              style={{
                height: "var(--primitive-control-height-lg)",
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
              style={{ color: "var(--semantic-text-control)", fontSize: "12px" }}
            >
              First message
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your opening message..."
              required
              className="resize-none p-3 outline-none"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-paragraph-default-size)",
              }}
            />
          </label>

          <div className="mt-1 flex items-center justify-end gap-2">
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
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="tactile-btn inline-flex items-center gap-1.5 px-4 cursor-pointer hover:opacity-95"
              style={{
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-brand-primary)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-inverse)",
                fontWeight: "var(--typography-font-weight-semibold)",
              }}
            >
              <Send size={13} />
              <span>Send message</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
