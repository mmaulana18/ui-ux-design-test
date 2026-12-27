"use client";

import { useState } from "react";
import { Plus, Check, X } from "lucide-react";
import type { PatientProfile } from "@/data/medicalData";

interface PatientProfileCardProps {
  profile: PatientProfile;
  onUpdateProfile: (next: PatientProfile) => void;
}

export function PatientProfileCard({
  profile,
  onUpdateProfile,
}: PatientProfileCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<PatientProfile>(profile);

  const openEdit = () => {
    setDraft(profile);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = draft.name.trim().split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : draft.name.slice(0, 2).toUpperCase() || profile.initials;
    onUpdateProfile({ ...draft, initials });
    setEditing(false);
  };

  const rows = [
    { label: "Date of Birth", value: profile.dateOfBirth },
    { label: "Gender", value: profile.gender },
    { label: "Blood Type", value: profile.bloodType },
    { label: "GP Doctor", value: profile.gpDoctor },
  ];

  return (
    <section className="surface-card animate-enter stagger-1 flex flex-col justify-between p-4 min-h-[300px]">
      {!editing ? (
        <>
          <div className="flex flex-col items-center gap-2 pt-1 pb-2">
            <div className="relative">
              <div
                className="flex items-center justify-center font-bold"
                style={{
                  width: "var(--primitive-spacing-5)",
                  height: "var(--primitive-spacing-5)",
                  borderRadius: "var(--primitive-radius-full)",
                  backgroundColor: "var(--semantic-surface-control-hover)",
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-heading-default-size)",
                  border: "1px solid var(--semantic-border-avatar)",
                }}
              >
                {profile.initials}
              </div>
              <button
                type="button"
                onClick={openEdit}
                title="Quick edit patient profile"
                aria-label="Quick edit patient profile"
                className="tactile-btn absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center cursor-pointer hover:scale-110"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-default)",
                  borderRadius: "var(--primitive-radius-full)",
                  color: "var(--semantic-text-strong)",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                }}
              >
                <Plus size={11} strokeWidth={2.2} />
              </button>
            </div>

            <h2
              className="m-0 font-semibold"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-heading-small-size)",
                lineHeight: "var(--typography-heading-small-line-height)",
              }}
            >
              {profile.name}
            </h2>
          </div>

          <div className="flex flex-col gap-1.5">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-2 px-3 py-2 transition-colors hover:border-[var(--semantic-border-default)]"
                style={{
                  backgroundColor: "var(--semantic-surface-canvas)",
                  border: "1px solid var(--semantic-border-subtle)",
                  borderRadius: "var(--primitive-radius-control)",
                }}
              >
                <span
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                    lineHeight: "var(--typography-text-single-line-small-line-height)",
                  }}
                >
                  {row.label}
                </span>
                <span
                  className="font-semibold text-right truncate"
                  style={{
                    color: "var(--semantic-text-strong)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                    lineHeight: "var(--typography-text-single-line-small-line-height)",
                  }}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <form onSubmit={handleSave} className="flex h-full flex-col justify-between gap-2 animate-scale-in">
          <div className="flex items-center justify-between">
            <span
              className="font-semibold"
              style={{ color: "var(--semantic-text-strong)", fontSize: "13px" }}
            >
              Edit Patient Profile
            </span>
            <button
              type="button"
              onClick={() => setEditing(false)}
              aria-label="Cancel profile edit"
              className="tactile-btn flex h-6 w-6 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)]"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              <X size={13} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {(
              [
                { key: "name", label: "Full Name" },
                { key: "dateOfBirth", label: "Date of Birth" },
                { key: "bloodType", label: "Blood Type" },
                { key: "gpDoctor", label: "GP Doctor" },
              ] as const
            ).map((field) => (
              <label key={field.key} className="flex flex-col gap-0.5">
                <span
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "10px",
                    fontWeight: 500,
                  }}
                >
                  {field.label}
                </span>
                <input
                  type="text"
                  value={draft[field.key]}
                  onChange={(e) => setDraft((d) => ({ ...d, [field.key]: e.target.value }))}
                  required
                  className="w-full px-2 py-1 text-[12px] outline-none focus:border-[var(--semantic-brand-primary)]"
                  style={{
                    backgroundColor: "var(--semantic-surface-canvas)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-control)",
                    color: "var(--semantic-text-strong)",
                  }}
                />
              </label>
            ))}
          </div>

          <div className="flex items-center justify-end gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="tactile-btn px-2.5 py-1 text-[11px] font-medium cursor-pointer"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-control)",
                color: "var(--semantic-text-control)",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="tactile-btn flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold cursor-pointer hover:brightness-110"
              style={{
                backgroundColor: "var(--semantic-brand-primary)",
                color: "var(--semantic-text-inverse)",
                borderRadius: "var(--primitive-radius-control)",
              }}
            >
              <Check size={12} />
              Save
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
