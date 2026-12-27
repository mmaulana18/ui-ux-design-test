export type HomePeriod = "Weekly" | "Monthly" | "Yearly";
export type HireTeam = "CoreOps" | "Engineering" | "Design";
export type PurchaseState = "Waiting" | "Completed" | "Processing";
export type OrderStatus =
  | "Delivery failed"
  | "Shipped"
  | "Delivery waiting"
  | "Confirmed";
export type AvatarTone =
  | "blue"
  | "orange"
  | "green"
  | "purple"
  | "pink"
  | "cyan"
  | "yellow"
  | "teal"
  | "red";

export interface RecentHire {
  id: string;
  initials: string;
  name: string;
  joined: string;
  role: string;
  team: HireTeam;
  tone: AvatarTone;
}

export interface MonthlyPoint {
  month: string;
  value: number;
}

export interface HeatmapCell {
  row: number;
  col: number;
  level: 0 | 1 | 2 | 3 | 4;
  dateLabel: string;
  count: number;
}

export interface CustomerRecord {
  id: string;
  initials: string;
  name: string;
  email: string;
  product: "Core Suite" | "Analytics Pro" | "Cloud API" | "Enterprise";
  region: "North America" | "Europe" | "APAC";
  purchase: PurchaseState;
  status: OrderStatus;
  lastUpdated: string;
  price: number;
  tone: AvatarTone;
  defaultChecked?: boolean;
}

export const AVATAR_TONE_STYLES: Record<
  AvatarTone,
  { bg: string; color: string }
> = {
  blue: {
    bg: "var(--primitive-color-blue-light-2)",
    color: "var(--primitive-color-token-ink-blue)",
  },
  orange: {
    bg: "var(--primitive-color-orange-light-2)",
    color: "var(--primitive-color-token-ink-orange)",
  },
  green: {
    bg: "var(--primitive-color-green-light-2)",
    color: "var(--primitive-color-token-ink-green)",
  },
  purple: {
    bg: "var(--primitive-color-purple-light-2)",
    color: "var(--primitive-color-token-ink-purple)",
  },
  pink: {
    bg: "var(--primitive-color-pink-light-2)",
    color: "var(--primitive-color-token-ink-pink)",
  },
  cyan: {
    bg: "var(--primitive-color-cyan-light-2)",
    color: "var(--primitive-color-token-ink-cyan)",
  },
  yellow: {
    bg: "var(--primitive-color-yellow-light-2)",
    color: "var(--primitive-color-token-ink-yellow)",
  },
  teal: {
    bg: "var(--primitive-color-teal-light-2)",
    color: "var(--primitive-color-token-ink-teal)",
  },
  red: {
    bg: "var(--primitive-color-red-light-2)",
    color: "var(--primitive-color-token-ink-red)",
  },
};

export const RECENT_HIRES: RecentHire[] = [
  {
    id: "h-1",
    initials: "LS",
    name: "Livia Saris",
    joined: "Joined today",
    role: "Backend Engineer",
    team: "Engineering",
    tone: "orange",
  },
  {
    id: "h-2",
    initials: "JA",
    name: "Jaydon Aminoff",
    joined: "2 days ago",
    role: "UI Designer",
    team: "Design",
    tone: "blue",
  },
  {
    id: "h-3",
    initials: "ML",
    name: "Maria Lubin",
    joined: "5 days ago",
    role: "User Researcher",
    team: "Design",
    tone: "purple",
  },
  {
    id: "h-4",
    initials: "AP",
    name: "Ann Press",
    joined: "A week ago",
    role: "DevOps Engineer",
    team: "Engineering",
    tone: "cyan",
  },
  {
    id: "h-5",
    initials: "ZT",
    name: "Zaire Torff",
    joined: "9 days ago",
    role: "Staff Frontend",
    team: "Engineering",
    tone: "green",
  },
  {
    id: "h-6",
    initials: "KV",
    name: "Kianna Vaccaro",
    joined: "2 weeks ago",
    role: "Product Designer",
    team: "Design",
    tone: "pink",
  },
  {
    id: "h-7",
    initials: "OV",
    name: "Omar Vetrovs",
    joined: "2 weeks ago",
    role: "Platform SRE",
    team: "Engineering",
    tone: "yellow",
  },
  {
    id: "h-8",
    initials: "TC",
    name: "Talan Calzoni",
    joined: "3 weeks ago",
    role: "Design Systems",
    team: "Design",
    tone: "teal",
  },
];

export const HIRE_TOTAL_BY_TEAM: Record<HireTeam, number> = {
  CoreOps: 56,
  Engineering: 34,
  Design: 22,
};

export const EARNED_SERIES: Record<
  HomePeriod,
  { total: number; delta: string; data: MonthlyPoint[] }
> = {
  Weekly: {
    total: 7462,
    delta: "+14.8%",
    data: [
      { month: "Jan", value: 4850 },
      { month: "Feb", value: 6050 },
      { month: "Mar", value: 4120 },
      { month: "Apr", value: 7450 },
      { month: "May", value: 5280 },
      { month: "Jun", value: 8650 },
      { month: "Jul", value: 6420 },
      { month: "Aug", value: 9420 },
      { month: "Sep", value: 7800 },
      { month: "Oct", value: 8900 },
      { month: "Nov", value: 7150 },
      { month: "Dec", value: 8950 },
    ],
  },
  Monthly: {
    total: 29840,
    delta: "+18.2%",
    data: [
      { month: "Jan", value: 5600 },
      { month: "Feb", value: 6400 },
      { month: "Mar", value: 5900 },
      { month: "Apr", value: 8100 },
      { month: "May", value: 7200 },
      { month: "Jun", value: 9100 },
      { month: "Jul", value: 7600 },
      { month: "Aug", value: 8800 },
      { month: "Sep", value: 8400 },
      { month: "Oct", value: 9500 },
      { month: "Nov", value: 8200 },
      { month: "Dec", value: 9700 },
    ],
  },
  Yearly: {
    total: 94210,
    delta: "+24.6%",
    data: [
      { month: "Jan", value: 6800 },
      { month: "Feb", value: 7200 },
      { month: "Mar", value: 7600 },
      { month: "Apr", value: 8400 },
      { month: "May", value: 8000 },
      { month: "Jun", value: 9300 },
      { month: "Jul", value: 8900 },
      { month: "Aug", value: 9600 },
      { month: "Sep", value: 9100 },
      { month: "Oct", value: 9800 },
      { month: "Nov", value: 9400 },
      { month: "Dec", value: 9950 },
    ],
  },
};

export const REVENUE_SERIES: Record<
  HomePeriod,
  { total: number; delta: string; data: MonthlyPoint[] }
> = {
  Weekly: {
    total: 18240,
    delta: "+9.4%",
    data: [
      { month: "Jan", value: 1120 },
      { month: "Feb", value: 1820 },
      { month: "Mar", value: 1940 },
      { month: "Apr", value: 2480 },
      { month: "May", value: 2840 },
      { month: "Jun", value: 2980 },
      { month: "Jul", value: 3680 },
      { month: "Aug", value: 3720 },
      { month: "Sep", value: 4240 },
      { month: "Oct", value: 4520 },
      { month: "Nov", value: 4780 },
      { month: "Dec", value: 5620 },
    ],
  },
  Monthly: {
    total: 74560,
    delta: "+13.1%",
    data: [
      { month: "Jan", value: 1650 },
      { month: "Feb", value: 2150 },
      { month: "Mar", value: 2490 },
      { month: "Apr", value: 2820 },
      { month: "May", value: 3420 },
      { month: "Jun", value: 3680 },
      { month: "Jul", value: 4120 },
      { month: "Aug", value: 4460 },
      { month: "Sep", value: 4680 },
      { month: "Oct", value: 5120 },
      { month: "Nov", value: 5340 },
      { month: "Dec", value: 5890 },
    ],
  },
  Yearly: {
    total: 246900,
    delta: "+21.7%",
    data: [
      { month: "Jan", value: 2240 },
      { month: "Feb", value: 2560 },
      { month: "Mar", value: 2940 },
      { month: "Apr", value: 3320 },
      { month: "May", value: 3780 },
      { month: "Jun", value: 4180 },
      { month: "Jul", value: 4480 },
      { month: "Aug", value: 4860 },
      { month: "Sep", value: 5120 },
      { month: "Oct", value: 5420 },
      { month: "Nov", value: 5690 },
      { month: "Dec", value: 5960 },
    ],
  },
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function buildHeatmap(seedOffset: number): HeatmapCell[] {
  const pattern: (0 | 1 | 2 | 3 | 4)[] = [
    1, 0, 2, 3, 1, 0, 2, 3, 4, 2, 0, 1, 3, 4, 3, 2, 1, 0, 2, 3, 1, 4, 3, 2, 0,
    1, 3, 2, 0, 2, 3, 4, 2, 1, 0, 2, 3, 4, 3, 2, 1, 3, 4, 0, 2, 3, 4, 2, 0, 3,
    4, 1, 2, 3, 4, 1, 2, 3, 1, 2, 0, 3, 4, 3, 1, 0, 2, 4, 3, 2, 1, 3, 4, 2, 1,
    0, 3, 2, 1, 4, 3, 0, 2, 3, 1, 4, 3, 0, 2, 3, 1, 4, 2, 3, 0, 3, 4, 1, 2, 0,
    3, 1, 4, 3, 2, 0, 3, 2, 4, 1, 3, 0, 0, 1, 2, 3, 4, 0, 2, 1, 3, 4, 2, 1, 0,
    3, 4, 3, 0, 2, 3, 1, 4, 3, 2, 0, 1, 3, 4, 2,
  ];
  const cells: HeatmapCell[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 28; col++) {
      const idx = row * 28 + col;
      const raw = pattern[(idx + seedOffset * 7) % pattern.length];
      const level = (
        seedOffset === 0
          ? raw
          : ((raw + (idx % 3 === 0 ? seedOffset : 0)) % 5)
      ) as 0 | 1 | 2 | 3 | 4;
      const monthIdx = Math.min(11, Math.floor((col / 28) * 12));
      const dayNum = ((col * 5 + row * 3) % 27) + 1;
      const count = level === 0 ? 0 : level * 4 + ((idx + seedOffset) % 4);
      cells.push({
        row,
        col,
        level,
        dateLabel: `${MONTHS[monthIdx]} ${dayNum}, 2026`,
        count,
      });
    }
  }
  return cells;
}

export const CONTRIBUTIONS_BY_PERIOD: Record<
  HomePeriod,
  {
    total: number;
    delta: string;
    metrics: { value: string; label: string }[];
    cells: HeatmapCell[];
  }
> = {
  Weekly: {
    total: 958,
    delta: "+14.8%",
    metrics: [
      { value: "9B", label: "Lifetime tokens" },
      { value: "562.7M", label: "Peak tokens" },
      { value: "12h 54m", label: "Longest task" },
      { value: "62 days", label: "Top streak" },
    ],
    cells: buildHeatmap(0),
  },
  Monthly: {
    total: 1284,
    delta: "+19.4%",
    metrics: [
      { value: "9.4B", label: "Lifetime tokens" },
      { value: "618.2M", label: "Peak tokens" },
      { value: "14h 12m", label: "Longest task" },
      { value: "74 days", label: "Top streak" },
    ],
    cells: buildHeatmap(1),
  },
  Yearly: {
    total: 3842,
    delta: "+28.6%",
    metrics: [
      { value: "11.2B", label: "Lifetime tokens" },
      { value: "790.5M", label: "Peak tokens" },
      { value: "16h 40m", label: "Longest task" },
      { value: "98 days", label: "Top streak" },
    ],
    cells: buildHeatmap(2),
  },
};

export const HOME_KPIS = [
  {
    id: "customers",
    label: "Customers",
    value: 14592,
    delta: "+5.3%",
    tone: "positive" as const,
    icon: "users" as const,
  },
  {
    id: "unit-sold",
    label: "Unit sold",
    value: 385,
    delta: "-2.1%",
    tone: "critical" as const,
    icon: "package" as const,
  },
  {
    id: "orders",
    label: "Orders",
    value: 1394,
    delta: "0.00%",
    tone: "neutral" as const,
    icon: "shopping-bag" as const,
  },
  {
    id: "support-tickets",
    label: "Support tickets",
    value: 708,
    delta: "+12.8%",
    tone: "positive" as const,
    icon: "message-circle" as const,
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: "cust-01",
    initials: "JC",
    name: "John Clarkson",
    email: "john.clarkson@northstar.io",
    product: "Enterprise",
    region: "North America",
    purchase: "Waiting",
    status: "Delivery failed",
    lastUpdated: "Sep 05, 2026",
    price: 3412,
    tone: "blue",
  },
  {
    id: "cust-02",
    initials: "AL",
    name: "Aspen Lubin",
    email: "aspen.lubin@verve.co",
    product: "Analytics Pro",
    region: "Europe",
    purchase: "Waiting",
    status: "Delivery failed",
    lastUpdated: "Mar 25, 2026",
    price: 1899,
    tone: "orange",
    defaultChecked: true,
  },
  {
    id: "cust-03",
    initials: "ME",
    name: "Michael Ekstrom",
    email: "m.ekstrom@nordicpay.se",
    product: "Enterprise",
    region: "Europe",
    purchase: "Completed",
    status: "Shipped",
    lastUpdated: "Aug 01, 2026",
    price: 2752,
    tone: "green",
    defaultChecked: true,
  },
  {
    id: "cust-04",
    initials: "KV",
    name: "Kianna Vaccaro",
    email: "kianna@studiovaccaro.com",
    product: "Core Suite",
    region: "North America",
    purchase: "Completed",
    status: "Shipped",
    lastUpdated: "Apr 02, 2026",
    price: 145,
    tone: "purple",
  },
  {
    id: "cust-05",
    initials: "LS",
    name: "Livia Saris",
    email: "livia.saris@cloudgrid.dev",
    product: "Cloud API",
    region: "APAC",
    purchase: "Processing",
    status: "Delivery failed",
    lastUpdated: "Nov 14, 2026",
    price: 708,
    tone: "pink",
  },
  {
    id: "cust-06",
    initials: "JA",
    name: "Jaydon Aminoff",
    email: "jaydon@kinetix.design",
    product: "Core Suite",
    region: "North America",
    purchase: "Processing",
    status: "Delivery waiting",
    lastUpdated: "Jul 17, 2026",
    price: 224,
    tone: "cyan",
  },
  {
    id: "cust-07",
    initials: "ML",
    name: "Maria Lubin",
    email: "maria.lubin@helios.org",
    product: "Enterprise",
    region: "Europe",
    purchase: "Completed",
    status: "Shipped",
    lastUpdated: "Nov 15, 2026",
    price: 2959,
    tone: "yellow",
  },
  {
    id: "cust-08",
    initials: "AP",
    name: "Ann Press",
    email: "ann.press@latticeops.io",
    product: "Analytics Pro",
    region: "North America",
    purchase: "Processing",
    status: "Delivery waiting",
    lastUpdated: "Sep 20, 2026",
    price: 2646,
    tone: "teal",
  },
  {
    id: "cust-09",
    initials: "ZT",
    name: "Zaire Torff",
    email: "zaire@apexventures.co",
    product: "Enterprise",
    region: "APAC",
    purchase: "Completed",
    status: "Confirmed",
    lastUpdated: "Feb 04, 2026",
    price: 3770,
    tone: "blue",
  },
  {
    id: "cust-10",
    initials: "GS",
    name: "Gretchen Septimus",
    email: "gretchen@finledger.io",
    product: "Enterprise",
    region: "Europe",
    purchase: "Completed",
    status: "Shipped",
    lastUpdated: "Apr 20, 2026",
    price: 3740,
    tone: "red",
  },
  {
    id: "cust-11",
    initials: "OV",
    name: "Omar Vetrovs",
    email: "omar.vetrovs@pulsemedia.co",
    product: "Analytics Pro",
    region: "APAC",
    purchase: "Waiting",
    status: "Delivery failed",
    lastUpdated: "Jul 10, 2026",
    price: 1747,
    tone: "orange",
  },
  {
    id: "cust-12",
    initials: "TC",
    name: "Talan Calzoni",
    email: "talan@meridianlabs.ai",
    product: "Enterprise",
    region: "North America",
    purchase: "Completed",
    status: "Confirmed",
    lastUpdated: "Nov 13, 2026",
    price: 3976,
    tone: "purple",
  },
];

export function formatDotPrice(price: number): string {
  return `$${price.toLocaleString("de-DE")}`;
}
