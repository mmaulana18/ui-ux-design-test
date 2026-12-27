"use client";

import { useEffect } from "react";
import { X, HeartPulse, Calendar, Stethoscope, Droplets, Pencil } from "lucide-react";
import type { PatientRecord } from "@/data/medicalData";

interface PatientDetailDrawerProps {
  patient: PatientRecord | null;
  onClose: () => void;
  onEdit: (patient: PatientRecord) => void;
}

export function PatientDetailDrawer({
  patient,
  onClose,
  onEdit,
}: PatientDetailDrawerProps) {
  useEffect(() => {
    if (!patient) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [patient, onClose]);

  if (!patient) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Patient details for ${patient.name}`}
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[2px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />

      <aside
        className="animate-scale-in relative z-10 flex h-full w-full max-w-[400px] flex-col justify-between p-5 overflow-y-auto"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          borderLeft: "1px solid var(--semantic-border-default)",
          boxShadow: "var(--shadow-modal)",
        }}
      >
        <div className="flex flex-col gap-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center font-bold"
                style={{
                  borderRadius: "var(--primitive-radius-full)",
                  backgroundColor: "var(--semantic-brand-subtle)",
                  color: "var(--semantic-brand-ink)",
                  border: "1px solid var(--semantic-border-avatar)",
                }}
              >
                {patient.initials}
              </div>
              <div>
                <h2
                  className="m-0 font-semibold"
                  style={{
                    color: "var(--semantic-text-strong)",
                    fontSize: "var(--typography-heading-small-size)",
                  }}
                >
                  {patient.name}
                </h2>
                <span
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "12px",
                  }}
                >
                  {patient.admission} · {patient.status}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)]"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              <X size={15} />
            </button>
          </div>

          {/* Vitals Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { icon: HeartPulse, label: "Heart Rate", value: `${patient.heartRateBpm} BPM` },
              { icon: Droplets, label: "Blood Type", value: patient.bloodType },
              { icon: Calendar, label: "Next Visit", value: patient.nextAppointment },
              { icon: Stethoscope, label: "Physician", value: patient.doctor },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 p-3"
                  style={{
                    backgroundColor: "var(--semantic-surface-subtle)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon size={12} style={{ color: "var(--semantic-text-secondary)" }} />
                    <span
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "11px",
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span
                    className="font-semibold truncate"
                    style={{ color: "var(--semantic-text-strong)", fontSize: "12px" }}
                  >
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Conditions */}
          <div className="flex flex-col gap-1.5">
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              Active Conditions
            </span>
            <div className="flex flex-wrap gap-1.5">
              {patient.conditions.map((cond) => (
                <span
                  key={cond}
                  className="px-2.5 py-1 text-[12px] font-medium"
                  style={{
                    backgroundColor: "var(--semantic-surface-subtle)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-control)",
                    color: "var(--semantic-text-strong)",
                  }}
                >
                  {cond}
                </span>
              ))}
            </div>
          </div>

          {/* Clinical Notes */}
          <div className="flex flex-col gap-1.5">
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              Clinical Notes
            </span>
            <div
              className="p-3 text-[13px] leading-[20px]"
              style={{
                backgroundColor: "var(--semantic-surface-subtle)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-primary)",
              }}
            >
              {patient.notes}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div
          className="mt-6 flex items-center justify-end gap-2 pt-4"
          style={{ borderTop: "1px solid var(--semantic-border-subtle)" }}
        >
          <button
            type="button"
            onClick={onClose}
            className="tactile-btn h-8 px-3 text-[12px] font-medium cursor-pointer"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-control)",
            }}
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(patient);
            }}
            className="tactile-btn flex h-8 items-center gap-1.5 px-3.5 text-[12px] font-semibold cursor-pointer hover:brightness-110"
            style={{
              backgroundColor: "var(--semantic-brand-primary)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <Pencil size={12} />
            Edit Record
          </button>
        </div>
      </aside>
    </div>
  );
}
