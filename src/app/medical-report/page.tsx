"use client";

import { useEffect, useRef, useState } from "react";
import {
  INITIAL_ALERTS,
  INITIAL_PATIENTS,
  INITIAL_PATIENT_PROFILE,
  type AdmissionType,
  type AvatarTone,
  type ClinicalAlertItem,
  type PatientProfile,
  type PatientRecord,
  type PatientStatus,
} from "@/data/medicalData";
import { useAppShell } from "@/components/AppShell";
import { MedicalTopbar } from "@/components/medical/MedicalTopbar";
import { PatientProfileCard } from "@/components/medical/PatientProfileCard";
import { StepsCard } from "@/components/medical/StepsCard";
import { SleepScoreCard } from "@/components/medical/SleepScoreCard";
import { MostActiveDaysCard } from "@/components/medical/MostActiveDaysCard";
import { ActivityRingsCard } from "@/components/medical/ActivityRingsCard";
import { ImportantAlertsCard } from "@/components/medical/ImportantAlertsCard";
import { PatientsTable } from "@/components/medical/PatientsTable";
import { ReportModal } from "@/components/medical/ReportModal";
import { PatientDetailDrawer } from "@/components/medical/PatientDetailDrawer";

const TONES: AvatarTone[] = ["blue", "purple", "cyan", "yellow", "orange", "gray"];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "PT";
}

export default function MedicalReportPage() {
  const {
    pushToast,
    openMobileMenu,
    pendingSearch,
    consumePendingSearch,
    registerNewAction,
  } = useAppShell();

  const [profile, setProfile] = useState<PatientProfile>(INITIAL_PATIENT_PROFILE);
  const [alerts, setAlerts] = useState<ClinicalAlertItem[]>(INITIAL_ALERTS);
  const [patients, setPatients] = useState<PatientRecord[]>(INITIAL_PATIENTS);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [conditionFilter, setConditionFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<PatientRecord | null>(null);
  const [viewingPatient, setViewingPatient] = useState<PatientRecord | null>(null);

  const tableSearchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return registerNewAction("/medical-report", () => {
      setEditingPatient(null);
      setModalOpen(true);
    });
  }, [registerNewAction]);

  useEffect(() => {
    if (pendingSearch && pendingSearch.route === "/medical-report") {
      setSearchQuery(pendingSearch.query);
      consumePendingSearch();
      setTimeout(() => {
        tableSearchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        tableSearchRef.current?.focus();
      }, 80);
    }
  }, [pendingSearch, consumePendingSearch]);

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (statusFilter !== "all" ? 1 : 0) +
    (conditionFilter !== "all" ? 1 : 0);

  const handleFocusFilters = () => {
    setTimeout(() => {
      tableSearchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      tableSearchRef.current?.focus();
    }, 60);
  };

  const handleToggleAlertAck = (alert: ClinicalAlertItem) => {
    const nextAck = !alert.acknowledged;
    setAlerts((prev) =>
      prev.map((a) => (a.id === alert.id ? { ...a, acknowledged: nextAck } : a))
    );
    pushToast(
      nextAck
        ? `Acknowledged "${alert.title}"`
        : `Marked "${alert.title}" as unread`,
      {
        onUndo: () => {
          setAlerts((prev) =>
            prev.map((a) =>
              a.id === alert.id ? { ...a, acknowledged: !nextAck } : a
            )
          );
        },
      }
    );
  };

  const handleSaveReport = (data: {
    id?: string;
    name: string;
    admission: AdmissionType;
    status: PatientStatus;
    conditions: string[];
    nextAppointment: string;
    appointmentIso: string;
    doctor: string;
    notes: string;
  }) => {
    if (data.id) {
      setPatients((prev) =>
        prev.map((p) =>
          p.id === data.id
            ? {
                ...p,
                name: data.name,
                initials: getInitials(data.name),
                admission: data.admission,
                status: data.status,
                conditions: data.conditions,
                nextAppointment: data.nextAppointment,
                appointmentIso: data.appointmentIso,
                doctor: data.doctor,
                notes: data.notes,
              }
            : p
        )
      );
      pushToast(`Updated patient "${data.name}"`);
    } else {
      const created: PatientRecord = {
        id: `pat-${Date.now()}`,
        initials: getInitials(data.name),
        name: data.name,
        avatarTone: TONES[patients.length % TONES.length],
        admission: data.admission,
        status: data.status,
        conditions: data.conditions,
        nextAppointment: data.nextAppointment,
        appointmentIso: data.appointmentIso,
        selected: false,
        age: 35,
        bloodType: "A rh+",
        doctor: data.doctor,
        heartRateBpm: 74,
        notes: data.notes,
      };
      setPatients((prev) => [created, ...prev]);
      pushToast(`Filed report for "${data.name}"`);
    }
  };

  const handleChangeAdmission = (id: string, nextAdm: AdmissionType) => {
    const target = patients.find((p) => p.id === id);
    if (!target || target.admission === nextAdm) return;
    const prevAdm = target.admission;
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, admission: nextAdm } : p))
    );
    pushToast(`${target.name} moved to ${nextAdm}`, {
      onUndo: () => {
        setPatients((prev) =>
          prev.map((p) => (p.id === id ? { ...p, admission: prevAdm } : p))
        );
      },
    });
  };

  const handleChangeStatus = (id: string, nextStatus: PatientStatus) => {
    const target = patients.find((p) => p.id === id);
    if (!target || target.status === nextStatus) return;
    const prevStatus = target.status;
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: nextStatus } : p))
    );
    pushToast(`${target.name} status set to ${nextStatus}`, {
      onUndo: () => {
        setPatients((prev) =>
          prev.map((p) => (p.id === id ? { ...p, status: prevStatus } : p))
        );
      },
    });
  };

  const handleDeletePatient = (patient: PatientRecord) => {
    const snapshot = patients;
    setPatients((prev) => prev.filter((p) => p.id !== patient.id));
    pushToast(`Removed "${patient.name}"`, {
      tone: "info",
      onUndo: () => setPatients(snapshot),
    });
  };

  const handleBulkStatus = (ids: string[], nextStatus: PatientStatus) => {
    const snapshot = patients;
    setPatients((prev) =>
      prev.map((p) =>
        ids.includes(p.id) ? { ...p, status: nextStatus, selected: false } : p
      )
    );
    pushToast(`${ids.length} patients marked ${nextStatus}`, {
      onUndo: () => setPatients(snapshot),
    });
  };

  const handleBulkDelete = (ids: string[]) => {
    const snapshot = patients;
    setPatients((prev) => prev.filter((p) => !ids.includes(p.id)));
    pushToast(`Removed ${ids.length} patient records`, {
      tone: "info",
      onUndo: () => setPatients(snapshot),
    });
  };

  return (
    <>
      <MedicalTopbar
        onOpenMobileMenu={openMobileMenu}
        onOpenFileReport={() => {
          setEditingPatient(null);
          setModalOpen(true);
        }}
        onFocusFilters={handleFocusFilters}
        activeFilterCount={activeFilterCount}
      />

      {/* Row 1 — 3 Overview Cards */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <PatientProfileCard
          profile={profile}
          onUpdateProfile={(next) => {
            setProfile(next);
            pushToast(`Updated profile for ${next.name}`);
          }}
        />
        <StepsCard />
        <SleepScoreCard />
      </div>

      {/* Row 2 — 3 Activity & Alerts Cards */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <MostActiveDaysCard />
        <ActivityRingsCard />
        <ImportantAlertsCard
          alerts={alerts}
          onToggleAcknowledge={handleToggleAlertAck}
        />
      </div>

      {/* Row 3 — Patients Table (12 Rows) */}
      <PatientsTable
        patients={patients}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        conditionFilter={conditionFilter}
        onConditionFilterChange={setConditionFilter}
        searchInputRef={tableSearchRef}
        onToggleSelect={(id) =>
          setPatients((prev) =>
            prev.map((p) =>
              p.id === id ? { ...p, selected: !p.selected } : p
            )
          )
        }
        onToggleSelectAll={(ids, checked) =>
          setPatients((prev) =>
            prev.map((p) =>
              ids.includes(p.id) ? { ...p, selected: checked } : p
            )
          )
        }
        onClearSelection={() =>
          setPatients((prev) => prev.map((p) => ({ ...p, selected: false })))
        }
        onChangeAdmission={handleChangeAdmission}
        onChangeStatus={handleChangeStatus}
        onViewPatient={(pat) => setViewingPatient(pat)}
        onEditPatient={(pat) => {
          setEditingPatient(pat);
          setModalOpen(true);
        }}
        onDeletePatient={handleDeletePatient}
        onBulkStatus={handleBulkStatus}
        onBulkDelete={handleBulkDelete}
      />

      <ReportModal
        open={modalOpen}
        editingPatient={editingPatient}
        onClose={() => {
          setModalOpen(false);
          setEditingPatient(null);
        }}
        onSubmit={handleSaveReport}
      />

      <PatientDetailDrawer
        patient={viewingPatient}
        onClose={() => setViewingPatient(null)}
        onEdit={(pat) => {
          setEditingPatient(pat);
          setModalOpen(true);
        }}
      />
    </>
  );
}
