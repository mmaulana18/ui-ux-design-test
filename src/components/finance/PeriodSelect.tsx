"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface PeriodSelectProps<T extends string> {
  ariaLabel: string;
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
}

export function PeriodSelect<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
}: PeriodSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="tactile-btn flex items-center gap-1.5 whitespace-nowrap px-2.5 font-medium cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
        style={{
          height: "var(--primitive-control-height-sm)",
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-control)",
          color: "var(--semantic-text-control)",
          fontSize: "var(--typography-text-single-line-small-size)",
        }}
      >
        <span>{value}</span>
        <ChevronDown
          size={13}
          className="shrink-0 transition-transform duration-150"
          style={{
            color: "var(--semantic-text-secondary)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="animate-scale-in absolute right-0 top-8 z-30 min-w-[136px] py-1"
          style={{
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            boxShadow: "var(--shadow-popover)",
          }}
        >
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-2 whitespace-nowrap px-2.5 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                style={{
                  color: selected
                    ? "var(--semantic-text-strong)"
                    : "var(--semantic-text-primary)",
                  fontWeight: selected ? 600 : 400,
                }}
              >
                <span>{opt}</span>
                {selected && (
                  <Check
                    size={12}
                    style={{ color: "var(--semantic-brand-primary)" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
