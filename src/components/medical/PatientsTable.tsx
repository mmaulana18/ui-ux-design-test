"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  Search,
  ChevronDown,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  FileText,
  Pencil,
  MoreHorizontal,
  Trash2,
  Building2,
  Check,
  Minus,
  X,
} from "lucide-react";
import {
  ALL_ADMISSIONS,
  ALL_CONDITIONS,
  ALL_STATUSES,
  type AdmissionType,
  type AvatarTone,
  type PatientRecord,
  type PatientStatus,
} from "@/data/medicalData";

interface PatientsTableProps {
  patients: PatientRecord[];
  searchQuery: string;
  onSearchChange: (v: string) => void;
  statusFilter: string;
  onStatusFilterChange: (v: string) => void;
  conditionFilter: string;
  onConditionFilterChange: (v: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: (ids: string[], checked: boolean) => void;
  onClearSelection: () => void;
  onChangeAdmission: (id: string, admission: AdmissionType) => void;
  onChangeStatus: (id: string, status: PatientStatus) => void;
  onViewPatient: (patient: PatientRecord) => void;
  onEditPatient: (patient: PatientRecord) => void;
  onDeletePatient: (patient: PatientRecord) => void;
  onBulkStatus: (ids: string[], status: PatientStatus) => void;
  onBulkDelete: (ids: string[]) => void;
}

const AVATAR_STYLES: Record<AvatarTone, { bg: string; fg: string }> = {
  blue: {
    bg: "var(--primitive-color-blue-light-2)",
    fg: "var(--primitive-color-token-ink-blue)",
  },
  purple: {
    bg: "var(--primitive-color-purple-light-2)",
    fg: "var(--primitive-color-token-ink-purple)",
  },
  cyan: {
    bg: "var(--primitive-color-cyan-light-2)",
    fg: "var(--primitive-color-token-ink-cyan)",
  },
  yellow: {
    bg: "var(--primitive-color-yellow-light-2)",
    fg: "var(--primitive-color-token-ink-yellow)",
  },
  orange: {
    bg: "var(--primitive-color-orange-light-2)",
    fg: "var(--primitive-color-token-ink-orange)",
  },
  gray: {
    bg: "var(--semantic-surface-control)",
    fg: "var(--semantic-text-primary)",
  },
};

const STATUS_STYLES: Record<PatientStatus, { bg: string; fg: string }> = {
  Recovering: {
    bg: "var(--primitive-color-cyan-light-2)",
    fg: "var(--primitive-color-token-ink-cyan)",
  },
  "In treatment": {
    bg: "var(--primitive-color-blue-light-2)",
    fg: "var(--primitive-color-token-ink-blue)",
  },
  "Under observation": {
    bg: "var(--primitive-color-yellow-light-2)",
    fg: "var(--primitive-color-token-ink-yellow)",
  },
  Stable: {
    bg: "var(--primitive-color-green-light-2)",
    fg: "var(--primitive-color-token-ink-green)",
  },
  Critical: {
    bg: "var(--primitive-color-red-light-2)",
    fg: "var(--primitive-color-token-ink-red)",
  },
};

const PAGE_BUTTONS: (number | "...")[] = [1, 2, 3, 4, 5, "...", 45];

export function PatientsTable({
  patients,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  conditionFilter,
  onConditionFilterChange,
  searchInputRef,
  onToggleSelect,
  onToggleSelectAll,
  onClearSelection,
  onChangeAdmission,
  onChangeStatus,
  onViewPatient,
  onEditPatient,
  onDeletePatient,
  onBulkStatus,
  onBulkDelete,
}: PatientsTableProps) {
  const [sortField, setSortField] = useState<"name" | "appointment" | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const [openMenu, setOpenMenu] = useState<{
    type: "admission" | "status" | "more";
    id: string;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = patients.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (conditionFilter !== "all" && !p.conditions.includes(conditionFilter))
        return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.admission.toLowerCase().includes(q) &&
        !p.status.toLowerCase().includes(q) &&
        !p.conditions.some((c) => c.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    if (sortField === "name") {
      list = [...list].sort((a, b) =>
        sortDir === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );
    } else if (sortField === "appointment") {
      list = [...list].sort((a, b) =>
        sortDir === "asc"
          ? a.appointmentIso.localeCompare(b.appointmentIso)
          : b.appointmentIso.localeCompare(a.appointmentIso)
      );
    }

    return list;
  }, [patients, searchQuery, statusFilter, conditionFilter, sortField, sortDir]);

  // Keep page 1 showing full 12 rows (like Figma), other pages show rotated slice for interactive demo
  const visibleRows = useMemo(() => {
    if (currentPage === 1 || filtered.length <= 6) return filtered;
    const offset = ((currentPage - 1) * 3) % filtered.length;
    return [...filtered.slice(offset), ...filtered.slice(0, offset)];
  }, [filtered, currentPage]);

  const selectedIds = useMemo(
    () => patients.filter((p) => p.selected).map((p) => p.id),
    [patients]
  );

  const visibleIds = visibleRows.map((r) => r.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
  const someVisibleSelected =
    visibleIds.some((id) => selectedIds.includes(id)) && !allVisibleSelected;

  const toggleSort = (field: "name" | "appointment") => {
    if (sortField !== field) {
      setSortField(field);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortField(null);
    }
  };

  const renderSortIcon = (field: "name" | "appointment") => {
    if (sortField !== field) {
      return <ArrowUpDown size={11} style={{ color: "var(--semantic-text-muted)" }} />;
    }
    return sortDir === "asc" ? (
      <ArrowUp size={11} style={{ color: "var(--semantic-brand-primary)" }} />
    ) : (
      <ArrowDown size={11} style={{ color: "var(--semantic-brand-primary)" }} />
    );
  };

  const totalDisplayCount =
    searchQuery || statusFilter !== "all" || conditionFilter !== "all"
      ? filtered.length
      : 540 + (patients.length - 12);

  return (
    <section
      ref={containerRef}
      className="animate-enter stagger-7 relative overflow-visible"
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
              fontSize: "var(--typography-text-single-line-default-size)",
              lineHeight: "var(--typography-text-single-line-default-line-height)",
            }}
          >
            Total Results
          </h2>
          <span
            className="tabular-nums"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
            }}
          >
            {totalDisplayCount} patients
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Dropdown */}
          <div className="relative">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => {
                onStatusFilterChange(e.target.value);
                setCurrentPage(1);
              }}
              className="tactile-btn h-8 cursor-pointer pl-2.5 pr-7 font-medium outline-none hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              <option value="all">All statuses</option>
              {ALL_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown
              size={12}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "var(--semantic-text-secondary)" }}
            />
          </div>

          {/* Condition Dropdown */}
          <div className="relative">
            <select
              aria-label="Filter by condition"
              value={conditionFilter}
              onChange={(e) => {
                onConditionFilterChange(e.target.value);
                setCurrentPage(1);
              }}
              className="tactile-btn h-8 cursor-pointer pl-2.5 pr-7 font-medium outline-none hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              <option value="all">All conditions</option>
              {ALL_CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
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
            <Search size={13} style={{ color: "var(--semantic-text-muted)" }} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search"
              className="w-full bg-transparent outline-none"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear patient search"
                className="cursor-pointer"
                style={{ color: "var(--semantic-text-muted)" }}
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr
              style={{
                height: "var(--primitive-control-height-lg)",
                backgroundColor: "var(--semantic-surface-subtle)",
                borderTop: "1px solid var(--semantic-border-default)",
                borderBottom: "1px solid var(--semantic-border-default)",
              }}
            >
              <th className="w-10 pl-4 pr-2">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={
                    allVisibleSelected ? true : someVisibleSelected ? "mixed" : false
                  }
                  aria-label="Select all patients"
                  onClick={() =>
                    onToggleSelectAll(visibleIds, !allVisibleSelected && !someVisibleSelected)
                  }
                  className="tactile-btn flex h-4 w-4 items-center justify-center cursor-pointer"
                  style={{
                    borderRadius: "var(--primitive-radius-control)",
                    backgroundColor:
                      allVisibleSelected || someVisibleSelected
                        ? "var(--semantic-brand-primary)"
                        : "var(--semantic-surface-canvas)",
                    border:
                      allVisibleSelected || someVisibleSelected
                        ? "none"
                        : "1px solid var(--semantic-border-default)",
                    color: "var(--semantic-text-inverse)",
                  }}
                >
                  {allVisibleSelected ? (
                    <Check size={11} strokeWidth={2.5} />
                  ) : someVisibleSelected ? (
                    <Minus size={11} strokeWidth={2.5} />
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">
                <button
                  type="button"
                  onClick={() => toggleSort("name")}
                  className="flex items-center gap-1 font-medium cursor-pointer hover:text-[var(--semantic-text-strong)]"
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  <span>Patient</span>
                  {renderSortIcon("name")}
                </button>
              </th>
              <th
                className="px-2 py-2 font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Admission
              </th>
              <th
                className="px-2 py-2 font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Status
              </th>
              <th
                className="px-2 py-2 font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Condition
              </th>
              <th className="px-2 py-2">
                <button
                  type="button"
                  onClick={() => toggleSort("appointment")}
                  className="flex items-center gap-1 font-medium cursor-pointer hover:text-[var(--semantic-text-strong)]"
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  <span>Next appointment</span>
                  {renderSortIcon("appointment")}
                </button>
              </th>
              <th
                className="pr-4 pl-2 py-2 text-right font-medium"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {visibleRows.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-10 text-center"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  No patients match your current filters.
                </td>
              </tr>
            ) : (
              visibleRows.map((patient, idx) => {
                const av = AVATAR_STYLES[patient.avatarTone];
                const st = STATUS_STYLES[patient.status];
                const isLast = idx === visibleRows.length - 1;
                const isAdmOpen =
                  openMenu?.type === "admission" && openMenu.id === patient.id;
                const isStatusOpen =
                  openMenu?.type === "status" && openMenu.id === patient.id;
                const isMoreOpen =
                  openMenu?.type === "more" && openMenu.id === patient.id;

                return (
                  <tr
                    key={patient.id}
                    className="transition-colors hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      borderBottom: isLast
                        ? "none"
                        : "1px solid var(--semantic-border-subtle)",
                    }}
                  >
                    {/* Checkbox */}
                    <td className="pl-4 pr-2 py-2">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={Boolean(patient.selected)}
                        aria-label={`Select ${patient.name}`}
                        onClick={() => onToggleSelect(patient.id)}
                        className="tactile-btn flex h-4 w-4 items-center justify-center cursor-pointer"
                        style={{
                          borderRadius: "var(--primitive-radius-control)",
                          backgroundColor: patient.selected
                            ? "var(--semantic-brand-primary)"
                            : "var(--semantic-surface-canvas)",
                          border: patient.selected
                            ? "none"
                            : "1px solid var(--semantic-border-default)",
                          color: "var(--semantic-text-inverse)",
                        }}
                      >
                        {patient.selected && <Check size={11} strokeWidth={2.5} />}
                      </button>
                    </td>

                    {/* Patient Avatar + Name */}
                    <td className="px-2 py-2">
                      <button
                        type="button"
                        onClick={() => onViewPatient(patient)}
                        className="flex items-center gap-2 text-left cursor-pointer hover:opacity-80"
                      >
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center font-semibold"
                          style={{
                            borderRadius: "var(--primitive-radius-full)",
                            backgroundColor: av.bg,
                            color: av.fg,
                            border: "1px solid var(--semantic-border-avatar)",
                            fontSize: "10px",
                          }}
                        >
                          {patient.initials}
                        </span>
                        <span
                          className="font-medium whitespace-nowrap"
                          style={{
                            color: "var(--semantic-text-strong)",
                            fontSize: "var(--typography-text-single-line-default-size)",
                          }}
                        >
                          {patient.name}
                        </span>
                      </button>
                    </td>

                    {/* Admission Inline Switcher */}
                    <td className="relative px-2 py-2">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(
                            isAdmOpen
                              ? null
                              : { type: "admission", id: patient.id }
                          )
                        }
                        className="tactile-btn flex items-center gap-1.5 px-2 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
                        style={{
                          height: "var(--primitive-control-height-sm)",
                          backgroundColor: "var(--semantic-surface-canvas)",
                          border: "1px solid var(--semantic-border-default)",
                          borderRadius: "var(--primitive-radius-dialog)",
                          color: "var(--semantic-text-control)",
                          fontSize: "var(--typography-text-single-line-small-size)",
                          fontWeight: 500,
                        }}
                      >
                        <Building2
                          size={12}
                          style={{ color: "var(--semantic-text-secondary)" }}
                        />
                        <span>{patient.admission}</span>
                        <ChevronDown
                          size={11}
                          style={{ color: "var(--semantic-text-muted)" }}
                        />
                      </button>

                      {isAdmOpen && (
                        <div
                          className="animate-scale-in absolute left-2 top-[40px] z-30 w-[136px] p-1"
                          style={{
                            backgroundColor: "var(--semantic-surface-canvas)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            boxShadow: "var(--shadow-popover)",
                          }}
                        >
                          {ALL_ADMISSIONS.map((adm) => (
                            <button
                              key={adm}
                              type="button"
                              onClick={() => {
                                onChangeAdmission(patient.id, adm);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center justify-between px-2 py-1.5 text-left text-[11px] font-medium cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-text-strong)",
                              }}
                            >
                              <span>{adm}</span>
                              {patient.admission === adm && (
                                <Check
                                  size={11}
                                  style={{ color: "var(--semantic-brand-primary)" }}
                                />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </td>

                    {/* Status Inline Switcher */}
                    <td className="relative px-2 py-2">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(
                            isStatusOpen
                              ? null
                              : { type: "status", id: patient.id }
                          )
                        }
                        className="tactile-btn inline-flex items-center px-2.5 py-1 font-medium cursor-pointer hover:brightness-95"
                        style={{
                          backgroundColor: st.bg,
                          color: st.fg,
                          borderRadius: "var(--primitive-radius-token)",
                          fontSize: "var(--typography-text-single-line-small-size)",
                          lineHeight: "14px",
                        }}
                      >
                        {patient.status}
                      </button>

                      {isStatusOpen && (
                        <div
                          className="animate-scale-in absolute left-2 top-[38px] z-30 w-[158px] p-1"
                          style={{
                            backgroundColor: "var(--semantic-surface-canvas)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            boxShadow: "var(--shadow-popover)",
                          }}
                        >
                          {ALL_STATUSES.map((statusOpt) => {
                            const pill = STATUS_STYLES[statusOpt];
                            return (
                              <button
                                key={statusOpt}
                                type="button"
                                onClick={() => {
                                  onChangeStatus(patient.id, statusOpt);
                                  setOpenMenu(null);
                                }}
                                className="flex w-full items-center justify-between px-2 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                                style={{ borderRadius: "var(--primitive-radius-control)" }}
                              >
                                <span
                                  className="px-2 py-0.5 text-[11px] font-medium"
                                  style={{
                                    backgroundColor: pill.bg,
                                    color: pill.fg,
                                    borderRadius: "var(--primitive-radius-token)",
                                  }}
                                >
                                  {statusOpt}
                                </span>
                                {patient.status === statusOpt && (
                                  <Check
                                    size={11}
                                    style={{ color: "var(--semantic-brand-primary)" }}
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </td>

                    {/* Condition Tags */}
                    <td className="px-2 py-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {patient.conditions.map((cond) => (
                          <span
                            key={cond}
                            className="px-2 py-0.5 whitespace-nowrap"
                            style={{
                              backgroundColor: "var(--semantic-surface-subtle)",
                              border: "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-control)",
                              color: "var(--semantic-text-control)",
                              fontSize: "var(--typography-text-single-line-small-size)",
                            }}
                          >
                            {cond}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Next Appointment */}
                    <td
                      className="px-2 py-2 tabular-nums whitespace-nowrap"
                      style={{
                        color: "var(--semantic-text-secondary)",
                        fontSize: "var(--typography-text-single-line-small-size)",
                      }}
                    >
                      {patient.nextAppointment}
                    </td>

                    {/* Actions */}
                    <td className="relative pr-4 pl-2 py-2">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onViewPatient(patient)}
                          title="View clinical report"
                          aria-label={`View clinical report for ${patient.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <FileText size={14} strokeWidth={1.7} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditPatient(patient)}
                          title="Edit patient"
                          aria-label={`Edit ${patient.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <Pencil size={14} strokeWidth={1.7} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenu(
                              isMoreOpen ? null : { type: "more", id: patient.id }
                            )
                          }
                          title="More actions"
                          aria-label={`More actions for ${patient.name}`}
                          className="tactile-btn flex h-7 w-7 items-center justify-center rounded cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{ color: "var(--semantic-text-secondary)" }}
                        >
                          <MoreHorizontal size={14} strokeWidth={1.7} />
                        </button>
                      </div>

                      {isMoreOpen && (
                        <div
                          className="animate-scale-in absolute right-4 top-[38px] z-30 w-[148px] p-1"
                          style={{
                            backgroundColor: "var(--semantic-surface-canvas)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            boxShadow: "var(--shadow-popover)",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onViewPatient(patient);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                            style={{
                              borderRadius: "var(--primitive-radius-control)",
                              color: "var(--semantic-text-strong)",
                            }}
                          >
                            <FileText size={12} />
                            View detail
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onEditPatient(patient);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                            style={{
                              borderRadius: "var(--primitive-radius-control)",
                              color: "var(--semantic-text-strong)",
                            }}
                          >
                            <Pencil size={12} />
                            Edit record
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeletePatient(patient);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-[12px] cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                            style={{
                              borderRadius: "var(--primitive-radius-control)",
                              color: "var(--semantic-status-critical-text)",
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

      {/* Pagination */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 p-4"
        style={{ borderTop: "1px solid var(--semantic-border-default)" }}
      >
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          className="tactile-btn px-3 font-medium cursor-pointer disabled:opacity-45 hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
          }}
        >
          ← Previous
        </button>

        <div className="flex items-center gap-1">
          {PAGE_BUTTONS.map((pg, idx) =>
            pg === "..." ? (
              <span
                key={`ell-${idx}`}
                className="flex h-7 w-7 items-center justify-center"
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                …
              </span>
            ) : (
              <button
                key={pg}
                type="button"
                onClick={() => setCurrentPage(pg)}
                className="tactile-btn flex h-7 w-7 items-center justify-center tabular-nums cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-dialog)",
                  backgroundColor:
                    currentPage === pg
                      ? "var(--semantic-surface-control)"
                      : "transparent",
                  color:
                    currentPage === pg
                      ? "var(--semantic-text-strong)"
                      : "var(--semantic-text-secondary)",
                  fontWeight: currentPage === pg ? 600 : 500,
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                {pg}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          disabled={currentPage === 45}
          onClick={() => setCurrentPage((p) => Math.min(45, p + 1))}
          className="tactile-btn px-3 font-medium cursor-pointer disabled:opacity-45 hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-small-size)",
          }}
        >
          Next →
        </button>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 animate-toast">
          <div
            className="flex flex-wrap items-center gap-2.5 px-4 py-2.5"
            style={{
              backgroundColor: "var(--semantic-surface-inverse)",
              color: "var(--semantic-text-inverse)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-modal)",
            }}
          >
            <span className="text-[12px] font-semibold tabular-nums">
              {selectedIds.length} selected
            </span>
            <span className="h-3.5 w-px bg-white/20" />
            <button
              type="button"
              onClick={() => onBulkStatus(selectedIds, "Stable")}
              className="tactile-btn px-2.5 py-1 text-[11px] font-medium cursor-pointer hover:bg-white/15"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: "var(--primitive-radius-control)",
              }}
            >
              Mark Stable
            </button>
            <button
              type="button"
              onClick={() => onBulkStatus(selectedIds, "Recovering")}
              className="tactile-btn px-2.5 py-1 text-[11px] font-medium cursor-pointer hover:bg-white/15"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: "var(--primitive-radius-control)",
              }}
            >
              Mark Recovering
            </button>
            <button
              type="button"
              onClick={() => onBulkDelete(selectedIds)}
              className="tactile-btn flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold cursor-pointer hover:brightness-110"
              style={{
                backgroundColor: "var(--semantic-status-critical)",
                borderRadius: "var(--primitive-radius-control)",
              }}
            >
              <Trash2 size={11} />
              Delete
            </button>
            <button
              type="button"
              onClick={onClearSelection}
              aria-label="Clear selected patients"
              className="tactile-btn flex h-6 w-6 items-center justify-center rounded cursor-pointer hover:bg-white/10"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              <X size={13} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
