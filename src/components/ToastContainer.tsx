"use client";

import { CheckCircle2, Info, RotateCcw, X } from "lucide-react";

export interface ToastItem {
  id: string;
  message: string;
  tone?: "success" | "info";
  onUndo?: () => void;
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-[380px]"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-toast flex items-center justify-between gap-3 px-3.5 py-2.5"
          style={{
            backgroundColor: "var(--semantic-surface-inverse)",
            color: "var(--semantic-text-inverse)",
            borderRadius: "var(--primitive-radius-dialog)",
            boxShadow: "var(--shadow-toast)",
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {toast.tone === "info" ? (
              <Info size={15} style={{ color: "var(--semantic-status-info)" }} className="shrink-0" />
            ) : (
              <CheckCircle2
                size={15}
                style={{ color: "var(--semantic-status-positive)" }}
                className="shrink-0"
              />
            )}
            <span className="text-[13px] font-medium leading-[18px]">
              {toast.message}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {toast.onUndo && (
              <button
                type="button"
                onClick={() => {
                  toast.onUndo?.();
                  onDismiss(toast.id);
                }}
                className="tactile-btn flex items-center gap-1 px-2 py-1 text-[12px] font-semibold cursor-pointer hover:brightness-110"
                style={{
                  backgroundColor: "rgba(255,255,255,0.14)",
                  color: "var(--semantic-text-inverse)",
                  borderRadius: "var(--primitive-radius-control)",
                }}
              >
                <RotateCcw size={12} />
                Undo
              </button>
            )}
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="tactile-btn flex h-6 w-6 items-center justify-center rounded cursor-pointer hover:bg-white/10"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              <X size={13} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
