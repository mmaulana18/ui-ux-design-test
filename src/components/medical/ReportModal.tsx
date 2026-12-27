"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  ALL_ADMISSIONS,
  ALL_CONDITIONS,
  ALL_STATUSES,
  type AdmissionType,
  type PatientRecord,
  type PatientStatus,
} from "@/data/medicalData";

interface ReportModalProps {
  open: boolean;
  editingPatient: PatientRecord | null;
  onClose: () => void;
  onSubmit: (data: {
    id?: string;
    name: string;
    admission: AdmissionType;
    status: PatientStatus;
    conditions: string[];
    nextAppointment: string;
    appointmentIso: string;
    doctor: string;
    notes: string;
  }) => void;
}

function formatDateFromIso(iso: string): string {
  const dt = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function ReportModal({
  open,
  editingPatient,
  onClose,
  onSubmit,
}: ReportModalProps) {
  const [name, setName] = useState("");
  const [admission, setAdmission] = useState<AdmissionType>("Outpatient");
  const [status, setStatus] = useState<PatientStatus>("Stable");
  const [selectedConditions, setSelectedConditions] = useState<string[]>(["Hypertension"]);
  const [appointmentIso, setAppointmentIso] = useState("2026-09-15");
  const [doctor, setDoctor] = useState("Dr. Matheus Clarkson");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!open) return;
    if (editingPatient) {
      setName(editingPatient.name);
      setAdmission(editingPatient.admission);
      setStatus(editingPatient.status);
      setSelectedConditions(editingPatient.conditions);
      setAppointmentIso(editingPatient.appointmentIso);
      setDoctor(editingPatient.doctor);
      setNotes(editingPatient.notes);
    } else {
      setName("");
      setAdmission("Outpatient");
      setStatus("Recovering");
      setSelectedConditions(["Post-op"]);
      setAppointmentIso("2026-09-15");
      setDoctor("Dr. Matheus Clarkson");
      setNotes("Initial clinical intake completed; vitals within expected range.");
    }
  }, [open, editingPatient]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleCondition = (cond: string) => {
    setSelectedConditions((prev) =>
      prev.includes(cond)
        ? prev.length > 1
          ? prev.filter((c) => c !== cond)
          : prev
        : [...prev.slice(-1), cond]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      id: editingPatient?.id,
      name: name.trim(),
      admission,
      status,
      conditions: selectedConditions,
      nextAppointment: formatDateFromIso(appointmentIso),
      appointmentIso,
      doctor: doctor.trim() || "Dr. Matheus Clarkson",
      notes: notes.trim() || "Clinical observation logged.",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={editingPatient ? "Edit patient record" : "File a medical report"}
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
              className="m-0 font-semibold"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-small-size)",
              }}
            >
              {editingPatient ? "Edit Patient Record" : "File a Medical Report"}
            </h2>
            <p
              className="m-0 mt-0.5"
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "12px",
              }}
            >
              {editingPatient
                ? "Update admission, clinical status, or follow-up details."
                : "Log a new patient clinical report directly into the registry."}
            </p>
          </div>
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

        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium" style={{ color: "var(--semantic-text-secondary)" }}>
              Patient Full Name
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Clara Donovan"
              className="h-9 px-2.5 text-[13px] outline-none focus:border-[var(--semantic-brand-primary)]"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-strong)",
              }}
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium" style={{ color: "var(--semantic-text-secondary)" }}>
                Admission
              </span>
              <select
                value={admission}
                onChange={(e) => setAdmission(e.target.value as AdmissionType)}
                className="h-9 px-2.5 text-[13px] outline-none"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                }}
              >
                {ALL_ADMISSIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium" style={{ color: "var(--semantic-text-secondary)" }}>
                Clinical Status
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PatientStatus)}
                className="h-9 px-2.5 text-[13px] outline-none"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                }}
              >
                {ALL_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-medium" style={{ color: "var(--semantic-text-secondary)" }}>
              Conditions (select up to 2)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ALL_CONDITIONS.map((cond) => {
                const active = selectedConditions.includes(cond);
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => toggleCondition(cond)}
                    className="tactile-btn px-2 py-1 text-[11px] font-medium cursor-pointer"
                    style={{
                      borderRadius: "var(--primitive-radius-control)",
                      backgroundColor: active
                        ? "var(--semantic-brand-subtle)"
                        : "var(--semantic-surface-subtle)",
                      color: active
                        ? "var(--semantic-brand-ink)"
                        : "var(--semantic-text-control)",
                      border: `1px solid ${
                        active
                          ? "var(--semantic-brand-primary)"
                          : "var(--semantic-border-default)"
                      }`,
                    }}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium" style={{ color: "var(--semantic-text-secondary)" }}>
                Next Appointment
              </span>
              <input
                type="date"
                value={appointmentIso}
                onChange={(e) => setAppointmentIso(e.target.value)}
                className="h-9 px-2.5 text-[12px] outline-none"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                }}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium" style={{ color: "var(--semantic-text-secondary)" }}>
                Attending Physician
              </span>
              <input
                type="text"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="h-9 px-2.5 text-[12px] outline-none"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  color: "var(--semantic-text-strong)",
                }}
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium" style={{ color: "var(--semantic-text-secondary)" }}>
              Clinical Notes
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="p-2.5 text-[12px] outline-none resize-none"
              style={{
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
            className="tactile-btn h-8 px-3 text-[12px] font-medium cursor-pointer"
            style={{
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
            className="tactile-btn h-8 px-4 text-[12px] font-semibold cursor-pointer hover:brightness-110"
            style={{
              backgroundColor: "var(--semantic-brand-primary)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            {editingPatient ? "Save Changes" : "File Report"}
          </button>
        </div>
      </form>
    </div>
  );
}
