export type AdmissionType = "Outpatient" | "Inpatient" | "Emergency" | "Discharged";

export type PatientStatus =
  | "Recovering"
  | "In treatment"
  | "Under observation"
  | "Stable"
  | "Critical";

export type AvatarTone = "blue" | "purple" | "cyan" | "yellow" | "orange" | "gray";

export interface PatientRecord {
  id: string;
  initials: string;
  name: string;
  avatarTone: AvatarTone;
  admission: AdmissionType;
  status: PatientStatus;
  conditions: string[];
  nextAppointment: string;
  appointmentIso: string;
  selected?: boolean;
  // Clinical details for View Detail drawer
  age: number;
  bloodType: string;
  doctor: string;
  heartRateBpm: number;
  notes: string;
}

export interface PatientProfile {
  initials: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  bloodType: string;
  gpDoctor: string;
}

export interface StepsWeekData {
  label: string;
  totalSteps: number;
  dailyTarget: number;
  days: { day: string; steps: number; pct: number }[];
}

export interface SleepSegment {
  id: "duration" | "bedtime" | "interruptions";
  label: string;
  detail: string;
  score: number;
  maxScore: number;
  colorVar: string;
  dotColorVar: string;
}

export interface SleepWeekData {
  label: string;
  rating: string;
  totalScore: number;
  segments: SleepSegment[];
}

export interface CalendarDayActivity {
  day: number;
  moveKcal: number;
  movePct: number;
  exerciseMin: number;
  exercisePct: number;
  runningKm: number;
  runningPct: number;
  steps: number;
}

export interface ActiveMonthData {
  label: string;
  totalSteps: number;
  days: CalendarDayActivity[];
}

export interface ClinicalAlertItem {
  id: string;
  weekLabel: string;
  title: string;
  date: string;
  description: string;
  severity: "critical" | "warning";
  acknowledged: boolean;
}

export const INITIAL_PATIENT_PROFILE: PatientProfile = {
  initials: "AM",
  name: "Alex Morgan",
  dateOfBirth: "28 July, 1997",
  gender: "Male",
  bloodType: "A rh+",
  gpDoctor: "Dr. Matheus Clarkson",
};

export const STEPS_WEEKS: StepsWeekData[] = [
  {
    label: "22 Jun - 28 Jun",
    totalSteps: 28420,
    dailyTarget: 5000,
    days: [
      { day: "Mon", steps: 3920, pct: 62 },
      { day: "Tue", steps: 4680, pct: 74 },
      { day: "Wed", steps: 3150, pct: 50 },
      { day: "Thu", steps: 5210, pct: 83 },
      { day: "Fri", steps: 4120, pct: 65 },
      { day: "Sat", steps: 4390, pct: 70 },
      { day: "Sun", steps: 2950, pct: 47 },
    ],
  },
  {
    label: "29 Jun - 5 Jul",
    totalSteps: 31600,
    dailyTarget: 5000,
    days: [
      { day: "Mon", steps: 3840, pct: 55 },
      { day: "Tue", steps: 4920, pct: 70 },
      { day: "Wed", steps: 3360, pct: 48 },
      { day: "Thu", steps: 5890, pct: 84 },
      { day: "Fri", steps: 4410, pct: 63 },
      { day: "Sat", steps: 6180, pct: 90 },
      { day: "Sun", steps: 3000, pct: 58 },
    ],
  },
  {
    label: "6 Jul - 12 Jul",
    totalSteps: 34280,
    dailyTarget: 5000,
    days: [
      { day: "Mon", steps: 4720, pct: 72 },
      { day: "Tue", steps: 5310, pct: 81 },
      { day: "Wed", steps: 4180, pct: 64 },
      { day: "Thu", steps: 5640, pct: 86 },
      { day: "Fri", steps: 4890, pct: 75 },
      { day: "Sat", steps: 6250, pct: 95 },
      { day: "Sun", steps: 3290, pct: 52 },
    ],
  },
];

export const SLEEP_WEEKS: SleepWeekData[] = [
  {
    label: "22 Jun - 28 Jun",
    rating: "Very Good",
    totalScore: 91,
    segments: [
      {
        id: "duration",
        label: "Duration",
        detail: "7h 25m",
        score: 45,
        maxScore: 50,
        colorVar: "var(--primitive-color-purple-bright)",
        dotColorVar: "var(--primitive-color-purple-light-1)",
      },
      {
        id: "bedtime",
        label: "Bedtime",
        detail: "10m earlier",
        score: 27,
        maxScore: 30,
        colorVar: "var(--primitive-color-pink-bright)",
        dotColorVar: "var(--primitive-color-pink-light-1)",
      },
      {
        id: "interruptions",
        label: "Interruptions",
        detail: "8m wake up",
        score: 19,
        maxScore: 20,
        colorVar: "var(--semantic-action-primary)",
        dotColorVar: "var(--semantic-action-primary)",
      },
    ],
  },
  {
    label: "29 Jun - 5 Jul",
    rating: "Excellent",
    totalScore: 98,
    segments: [
      {
        id: "duration",
        label: "Duration",
        detail: "7h 50m",
        score: 49,
        maxScore: 50,
        colorVar: "var(--primitive-color-purple-bright)",
        dotColorVar: "var(--primitive-color-purple-light-1)",
      },
      {
        id: "bedtime",
        label: "Bedtime",
        detail: "20m earlier",
        score: 29,
        maxScore: 30,
        colorVar: "var(--primitive-color-pink-bright)",
        dotColorVar: "var(--primitive-color-pink-light-1)",
      },
      {
        id: "interruptions",
        label: "Interruptions",
        detail: "5m wake up",
        score: 20,
        maxScore: 20,
        colorVar: "var(--semantic-action-primary)",
        dotColorVar: "var(--semantic-action-primary)",
      },
    ],
  },
  {
    label: "6 Jul - 12 Jul",
    rating: "Excellent",
    totalScore: 95,
    segments: [
      {
        id: "duration",
        label: "Duration",
        detail: "7h 42m",
        score: 48,
        maxScore: 50,
        colorVar: "var(--primitive-color-purple-bright)",
        dotColorVar: "var(--primitive-color-purple-light-1)",
      },
      {
        id: "bedtime",
        label: "Bedtime",
        detail: "15m earlier",
        score: 28,
        maxScore: 30,
        colorVar: "var(--primitive-color-pink-bright)",
        dotColorVar: "var(--primitive-color-pink-light-1)",
      },
      {
        id: "interruptions",
        label: "Interruptions",
        detail: "6m wake up",
        score: 19,
        maxScore: 20,
        colorVar: "var(--semantic-action-primary)",
        dotColorVar: "var(--semantic-action-primary)",
      },
    ],
  },
];

function buildMonthDays(seed: number): CalendarDayActivity[] {
  return Array.from({ length: 17 }, (_, i) => {
    const day = 15 + i;
    const wave = ((day * 17 + seed * 11) % 35) / 100;
    const movePct = Math.min(0.96, 0.56 + wave);
    const exercisePct = Math.min(0.94, 0.48 + ((day * 13 + seed * 7) % 40) / 100);
    const runningPct = Math.min(0.92, 0.42 + ((day * 19 + seed * 5) % 44) / 100);
    return {
      day,
      moveKcal: Math.round(540 + movePct * 340),
      movePct,
      exerciseMin: Math.round(35 + exercisePct * 72),
      exercisePct,
      runningKm: Number((2.2 + runningPct * 4.1).toFixed(1)),
      runningPct,
      steps: Math.round(1420 + movePct * 1180),
    };
  });
}

export const ACTIVE_MONTHS: ActiveMonthData[] = [
  { label: "November", totalSteps: 29840, days: buildMonthDays(1) },
  { label: "December", totalSteps: 32459, days: buildMonthDays(2) },
  { label: "January", totalSteps: 35120, days: buildMonthDays(3) },
];

export const DAILY_ACTIVITY_RINGS = [
  {
    id: "move" as const,
    label: "Move",
    value: "816 kcal",
    target: "1,000 kcal",
    pct: 0.82,
    colorVar: "var(--primitive-color-pink-bright)",
    radius: 64,
  },
  {
    id: "exercise" as const,
    label: "Exercise",
    value: "1h 41m",
    target: "2h 15m",
    pct: 0.74,
    colorVar: "var(--primitive-color-green-bright)",
    radius: 48,
  },
  {
    id: "running" as const,
    label: "Running",
    value: "5.2 km",
    target: "8.0 km",
    pct: 0.64,
    colorVar: "var(--primitive-color-cyan-bright)",
    radius: 32,
  },
];

export const ALERT_WEEKS = ["22 Jun - 28 Jun", "29 Jun - 5 Jul", "6 Jul - 12 Jul"];

export const INITIAL_ALERTS: ClinicalAlertItem[] = [
  {
    id: "alt-1",
    weekLabel: "29 Jun - 5 Jul",
    title: "High Heart rate",
    date: "July, 4",
    description:
      "Your heart rate rose above 120 BPM while you seemed to be inactive for 10 minutes starting at 8:59 AM.",
    severity: "critical",
    acknowledged: false,
  },
  {
    id: "alt-2",
    weekLabel: "29 Jun - 5 Jul",
    title: "Medical ID",
    date: "July, 3",
    description:
      "Your emergency contact and allergy information was updated in your Medical ID.",
    severity: "warning",
    acknowledged: false,
  },
  {
    id: "alt-3",
    weekLabel: "22 Jun - 28 Jun",
    title: "Irregular Sleep Window",
    date: "June, 26",
    description:
      "Bedtime shifted later by 45 minutes across 3 consecutive nights compared to your 14-day baseline.",
    severity: "warning",
    acknowledged: false,
  },
  {
    id: "alt-4",
    weekLabel: "22 Jun - 28 Jun",
    title: "Elevated Resting BPM",
    date: "June, 24",
    description:
      "Resting heart rate averaged 88 BPM during recovery interval; hydration and rest recommended.",
    severity: "critical",
    acknowledged: true,
  },
  {
    id: "alt-5",
    weekLabel: "6 Jul - 12 Jul",
    title: "Lab Panel Ready",
    date: "July, 9",
    description:
      "Comprehensive metabolic and lipid panel results were uploaded by Dr. Matheus Clarkson.",
    severity: "warning",
    acknowledged: false,
  },
  {
    id: "alt-6",
    weekLabel: "6 Jul - 12 Jul",
    title: "Cardio Zone Peak",
    date: "July, 8",
    description:
      "Heart rate reached 168 BPM during evening run; recovery returned to baseline within 4 minutes.",
    severity: "critical",
    acknowledged: false,
  },
];

export const INITIAL_PATIENTS: PatientRecord[] = [
  {
    id: "pat-01",
    initials: "JC",
    name: "John Clarkson",
    avatarTone: "blue",
    admission: "Outpatient",
    status: "Recovering",
    conditions: ["Pregnancy", "Post-op"],
    nextAppointment: "May 14, 2026",
    appointmentIso: "2026-05-14",
    selected: false,
    age: 34,
    bloodType: "O rh+",
    doctor: "Dr. Matheus Clarkson",
    heartRateBpm: 72,
    notes: "Routine post-operative checkup; wound healing cleanly with normal vitals.",
  },
  {
    id: "pat-02",
    initials: "AL",
    name: "Aspen Lubin",
    avatarTone: "purple",
    admission: "Inpatient",
    status: "In treatment",
    conditions: ["Hypertension"],
    nextAppointment: "Oct 15, 2026",
    appointmentIso: "2026-10-15",
    selected: true,
    age: 52,
    bloodType: "A rh+",
    doctor: "Dr. Elena Vance",
    heartRateBpm: 84,
    notes: "Monitoring antihypertensive titration; morning systolic trending down.",
  },
  {
    id: "pat-03",
    initials: "ME",
    name: "Michael Ekstrom",
    avatarTone: "cyan",
    admission: "Inpatient",
    status: "Under observation",
    conditions: ["Asthma", "Migraine"],
    nextAppointment: "Mar 25, 2026",
    appointmentIso: "2026-03-25",
    selected: true,
    age: 29,
    bloodType: "B rh+",
    doctor: "Dr. Matheus Clarkson",
    heartRateBpm: 78,
    notes: "Spirometry stable after bronchodilator adjustment; migraine aura resolved.",
  },
  {
    id: "pat-04",
    initials: "KV",
    name: "Kianna Vaccaro",
    avatarTone: "yellow",
    admission: "Inpatient",
    status: "Stable",
    conditions: ["Post-op"],
    nextAppointment: "Oct 03, 2026",
    appointmentIso: "2026-10-03",
    selected: false,
    age: 41,
    bloodType: "AB rh+",
    doctor: "Dr. Samuel Chen",
    heartRateBpm: 69,
    notes: "Cleared for physical therapy progression; pain well controlled.",
  },
  {
    id: "pat-05",
    initials: "LS",
    name: "Livia Saris",
    avatarTone: "orange",
    admission: "Emergency",
    status: "Critical",
    conditions: ["Migraine", "Post-op"],
    nextAppointment: "Dec 24, 2026",
    appointmentIso: "2026-12-24",
    selected: false,
    age: 38,
    bloodType: "O rh-",
    doctor: "Dr. Elena Vance",
    heartRateBpm: 112,
    notes: "Admitted to acute neuro observation; IV hydration and continuous telemetry active.",
  },
  {
    id: "pat-06",
    initials: "JA",
    name: "Jaydon Aminoff",
    avatarTone: "gray",
    admission: "Outpatient",
    status: "Stable",
    conditions: ["Diabetes"],
    nextAppointment: "Feb 22, 2026",
    appointmentIso: "2026-02-22",
    selected: false,
    age: 47,
    bloodType: "A rh-",
    doctor: "Dr. Samuel Chen",
    heartRateBpm: 71,
    notes: "HbA1c improved to 6.4%; CGM time-in-range holding above 82%.",
  },
  {
    id: "pat-07",
    initials: "ML",
    name: "Maria Lubin",
    avatarTone: "blue",
    admission: "Inpatient",
    status: "Critical",
    conditions: ["Pregnancy"],
    nextAppointment: "Apr 10, 2026",
    appointmentIso: "2026-04-10",
    selected: false,
    age: 31,
    bloodType: "B rh-",
    doctor: "Dr. Matheus Clarkson",
    heartRateBpm: 104,
    notes: "High-risk maternal monitoring unit; blood pressure closely tracked every 2 hours.",
  },
  {
    id: "pat-08",
    initials: "AP",
    name: "Ann Press",
    avatarTone: "purple",
    admission: "Discharged",
    status: "Stable",
    conditions: ["Hypertension"],
    nextAppointment: "Aug 10, 2026",
    appointmentIso: "2026-08-10",
    selected: false,
    age: 59,
    bloodType: "O rh+",
    doctor: "Dr. Elena Vance",
    heartRateBpm: 68,
    notes: "Discharged with home BP cuff log; follow-up scheduled in 6 weeks.",
  },
  {
    id: "pat-09",
    initials: "TV",
    name: "Terry Vaccaro",
    avatarTone: "cyan",
    admission: "Discharged",
    status: "Recovering",
    conditions: ["Allergy", "Pregnancy"],
    nextAppointment: "Dec 04, 2026",
    appointmentIso: "2026-12-04",
    selected: false,
    age: 27,
    bloodType: "A rh+",
    doctor: "Dr. Matheus Clarkson",
    heartRateBpm: 74,
    notes: "Seasonal allergen immunotherapy tolerated well; no systemic reaction.",
  },
  {
    id: "pat-10",
    initials: "RR",
    name: "Ruben Rosser",
    avatarTone: "yellow",
    admission: "Outpatient",
    status: "In treatment",
    conditions: ["Migraine", "Post-op"],
    nextAppointment: "Oct 01, 2026",
    appointmentIso: "2026-10-01",
    selected: false,
    age: 44,
    bloodType: "B rh+",
    doctor: "Dr. Samuel Chen",
    heartRateBpm: 76,
    notes: "Preventive CGRP protocol initiated; outpatient neurology review booked.",
  },
  {
    id: "pat-11",
    initials: "RC",
    name: "Ruben Curtis",
    avatarTone: "orange",
    admission: "Discharged",
    status: "Recovering",
    conditions: ["Allergy", "Fracture"],
    nextAppointment: "Aug 21, 2026",
    appointmentIso: "2026-08-21",
    selected: false,
    age: 36,
    bloodType: "O rh+",
    doctor: "Dr. Samuel Chen",
    heartRateBpm: 70,
    notes: "Radial cast removed; progressive wrist mobility exercises underway.",
  },
  {
    id: "pat-12",
    initials: "WV",
    name: "Wilson Vetrovs",
    avatarTone: "gray",
    admission: "Discharged",
    status: "Stable",
    conditions: ["Pregnancy", "Diabetes"],
    nextAppointment: "Aug 17, 2026",
    appointmentIso: "2026-08-17",
    selected: false,
    age: 33,
    bloodType: "AB rh-",
    doctor: "Dr. Elena Vance",
    heartRateBpm: 73,
    notes: "Glycemic curve steady post-discharge; dietitian check-in completed.",
  },
];

export const ALL_CONDITIONS = [
  "Pregnancy",
  "Post-op",
  "Hypertension",
  "Asthma",
  "Migraine",
  "Diabetes",
  "Allergy",
  "Fracture",
];

export const ALL_STATUSES: PatientStatus[] = [
  "Recovering",
  "In treatment",
  "Under observation",
  "Stable",
  "Critical",
];

export const ALL_ADMISSIONS: AdmissionType[] = [
  "Outpatient",
  "Inpatient",
  "Emergency",
  "Discharged",
];
