export type DeliveryStatus = "Active" | "Paused" | "Draft";

export type CampaignObjective =
  | "Awareness"
  | "Traffic"
  | "Conversions"
  | "Leads"
  | "Retargeting";

export type ChannelType = "Google Ads" | "Meta" | "X Ads" | "LinkedIn" | "Email";

export interface Campaign {
  id: string;
  name: string;
  channel: ChannelType;
  delivery: DeliveryStatus;
  objective: CampaignObjective;
  lastUpdated: string;
  spend: number;
  selected?: boolean;
}

export interface KpiItem {
  id: string;
  label: string;
  value: number;
  format: "currency" | "compact" | "integer" | "decimalCurrency";
  delta: string;
  positive: boolean;
}

export type TimeframeKey = "Last 30 days" | "Last 7 days" | "Last 90 days";
export type YearKey = "This year" | "Last year";

export interface FunnelStage {
  id: string;
  label: string;
  count: number;
  formattedCount: string;
  pct: number;
  colorVar: string;
  connectorColorVar: string;
}

export interface ChannelSpendSegment {
  id: string;
  label: string;
  spend: number;
  pct: number;
  colorVar: string;
}

export interface ChannelBarItem {
  label: string;
  pct: number;
  sessions: string;
  clicks: string;
}

export interface MonthlyRoasPoint {
  month: string;
  spendK: number; // in $K
  roas: number;
}

export interface MonthlyVisitorPoint {
  month: string;
  organic: number;
  paid: number;
  social: number;
}

export const KPI_DATA_BY_TIMEFRAME: Record<TimeframeKey, KpiItem[]> = {
  "Last 30 days": [
    { id: "spend", label: "Ad spend", value: 24380, format: "currency", delta: "+8.4%", positive: true },
    { id: "impressions", label: "Impressions", value: 1.94, format: "compact", delta: "+12.6%", positive: true },
    { id: "conversions", label: "Conversions", value: 1286, format: "integer", delta: "+5.2%", positive: true },
    { id: "cpc", label: "Cost per click", value: 1.24, format: "decimalCurrency", delta: "-3.1%", positive: false },
  ],
  "Last 7 days": [
    { id: "spend", label: "Ad spend", value: 6420, format: "currency", delta: "+4.2%", positive: true },
    { id: "impressions", label: "Impressions", value: 0.52, format: "compact", delta: "+9.1%", positive: true },
    { id: "conversions", label: "Conversions", value: 348, format: "integer", delta: "+6.8%", positive: true },
    { id: "cpc", label: "Cost per click", value: 1.18, format: "decimalCurrency", delta: "-4.8%", positive: false },
  ],
  "Last 90 days": [
    { id: "spend", label: "Ad spend", value: 71840, format: "currency", delta: "+14.2%", positive: true },
    { id: "impressions", label: "Impressions", value: 5.68, format: "compact", delta: "+18.4%", positive: true },
    { id: "conversions", label: "Conversions", value: 3912, format: "integer", delta: "+11.5%", positive: true },
    { id: "cpc", label: "Cost per click", value: 1.29, format: "decimalCurrency", delta: "-1.9%", positive: false },
  ],
};

export const FUNNEL_BY_TIMEFRAME: Record<
  TimeframeKey,
  { total: string; delta: string; stages: FunnelStage[] }
> = {
  "Last 30 days": {
    total: "96.4K",
    delta: "+5.8%",
    stages: [
      {
        id: "visits",
        label: "Visits",
        count: 96400,
        formattedCount: "96.4K",
        pct: 100,
        colorVar: "var(--primitive-color-green-bright)",
        connectorColorVar: "var(--primitive-color-green-light-2)",
      },
      {
        id: "signups",
        label: "Sign-ups",
        count: 38600,
        formattedCount: "38.6K",
        pct: 40,
        colorVar: "var(--semantic-action-primary)",
        connectorColorVar: "var(--primitive-color-blue-light-2)",
      },
      {
        id: "trials",
        label: "Trials",
        count: 14100,
        formattedCount: "14.1K",
        pct: 15,
        colorVar: "var(--primitive-color-purple-light-1)",
        connectorColorVar: "var(--primitive-color-purple-light-2)",
      },
      {
        id: "customers",
        label: "Customers",
        count: 5200,
        formattedCount: "5.2K",
        pct: 5,
        colorVar: "var(--primitive-color-pink-light-1)",
        connectorColorVar: "var(--primitive-color-pink-light-2)",
      },
    ],
  },
  "Last 7 days": {
    total: "26.8K",
    delta: "+7.1%",
    stages: [
      {
        id: "visits",
        label: "Visits",
        count: 26800,
        formattedCount: "26.8K",
        pct: 100,
        colorVar: "var(--primitive-color-green-bright)",
        connectorColorVar: "var(--primitive-color-green-light-2)",
      },
      {
        id: "signups",
        label: "Sign-ups",
        count: 12060,
        formattedCount: "12.1K",
        pct: 45,
        colorVar: "var(--semantic-action-primary)",
        connectorColorVar: "var(--primitive-color-blue-light-2)",
      },
      {
        id: "trials",
        label: "Trials",
        count: 4820,
        formattedCount: "4.8K",
        pct: 18,
        colorVar: "var(--primitive-color-purple-light-1)",
        connectorColorVar: "var(--primitive-color-purple-light-2)",
      },
      {
        id: "customers",
        label: "Customers",
        count: 1880,
        formattedCount: "1.9K",
        pct: 7,
        colorVar: "var(--primitive-color-pink-light-1)",
        connectorColorVar: "var(--primitive-color-pink-light-2)",
      },
    ],
  },
  "Last 90 days": {
    total: "284.2K",
    delta: "+11.4%",
    stages: [
      {
        id: "visits",
        label: "Visits",
        count: 284200,
        formattedCount: "284.2K",
        pct: 100,
        colorVar: "var(--primitive-color-green-bright)",
        connectorColorVar: "var(--primitive-color-green-light-2)",
      },
      {
        id: "signups",
        label: "Sign-ups",
        count: 108000,
        formattedCount: "108.0K",
        pct: 38,
        colorVar: "var(--semantic-action-primary)",
        connectorColorVar: "var(--primitive-color-blue-light-2)",
      },
      {
        id: "trials",
        label: "Trials",
        count: 39800,
        formattedCount: "39.8K",
        pct: 14,
        colorVar: "var(--primitive-color-purple-light-1)",
        connectorColorVar: "var(--primitive-color-purple-light-2)",
      },
      {
        id: "customers",
        label: "Customers",
        count: 17050,
        formattedCount: "17.1K",
        pct: 6,
        colorVar: "var(--primitive-color-pink-light-1)",
        connectorColorVar: "var(--primitive-color-pink-light-2)",
      },
    ],
  },
};

export const SPEND_BY_CHANNEL_DATA: Record<
  TimeframeKey,
  { total: number; delta: string; segments: ChannelSpendSegment[] }
> = {
  "Last 30 days": {
    total: 24880,
    delta: "+8.4%",
    segments: [
      { id: "paid-search", label: "Paid search", spend: 11400, pct: 46, colorVar: "var(--primitive-color-green-bright)" },
      { id: "paid-social", label: "Paid social", spend: 7620, pct: 31, colorVar: "var(--semantic-action-primary)" },
      { id: "email", label: "Email", spend: 3180, pct: 13, colorVar: "var(--primitive-color-purple-bright)" },
      { id: "affiliates", label: "Affiliates", spend: 2680, pct: 10, colorVar: "var(--primitive-color-pink-bright)" },
    ],
  },
  "Last 7 days": {
    total: 6420,
    delta: "+4.9%",
    segments: [
      { id: "paid-search", label: "Paid search", spend: 2760, pct: 43, colorVar: "var(--primitive-color-green-bright)" },
      { id: "paid-social", label: "Paid social", spend: 2120, pct: 33, colorVar: "var(--semantic-action-primary)" },
      { id: "email", label: "Email", spend: 960, pct: 15, colorVar: "var(--primitive-color-purple-bright)" },
      { id: "affiliates", label: "Affiliates", spend: 580, pct: 9, colorVar: "var(--primitive-color-pink-bright)" },
    ],
  },
  "Last 90 days": {
    total: 72460,
    delta: "+13.2%",
    segments: [
      { id: "paid-search", label: "Paid search", spend: 34780, pct: 48, colorVar: "var(--primitive-color-green-bright)" },
      { id: "paid-social", label: "Paid social", spend: 21010, pct: 29, colorVar: "var(--semantic-action-primary)" },
      { id: "email", label: "Email", spend: 9420, pct: 13, colorVar: "var(--primitive-color-purple-bright)" },
      { id: "affiliates", label: "Affiliates", spend: 7250, pct: 10, colorVar: "var(--primitive-color-pink-bright)" },
    ],
  },
};

export type ChannelTabKey = "Channels" | "Campaigns" | "Landing pages" | "Sessions";

export const CHANNEL_TABS_DATA: Record<ChannelTabKey, ChannelBarItem[]> = {
  Channels: [
    { label: "Google Ads", pct: 39, sessions: "37,596 sessions", clicks: "19,420 clicks" },
    { label: "Meta", pct: 25, sessions: "24,100 sessions", clicks: "12,840 clicks" },
    { label: "X Ads", pct: 14, sessions: "13,496 sessions", clicks: "6,210 clicks" },
    { label: "LinkedIn", pct: 8, sessions: "7,712 sessions", clicks: "3,480 clicks" },
    { label: "Email", pct: 7, sessions: "6,748 sessions", clicks: "4,190 clicks" },
  ],
  Campaigns: [
    { label: "Founder story video", pct: 34, sessions: "32,776 sessions", clicks: "16,890 clicks" },
    { label: "Holiday gift guide", pct: 27, sessions: "26,028 sessions", clicks: "14,120 clicks" },
    { label: "Newsletter promo", pct: 19, sessions: "18,316 sessions", clicks: "9,540 clicks" },
    { label: "Brand search US", pct: 12, sessions: "11,568 sessions", clicks: "5,920 clicks" },
    { label: "Webinar signups", pct: 8, sessions: "7,712 sessions", clicks: "3,810 clicks" },
  ],
  "Landing pages": [
    { label: "/pricing", pct: 42, sessions: "40,488 views", clicks: "8.4% CVR" },
    { label: "/product/analytics", pct: 26, sessions: "25,064 views", clicks: "6.1% CVR" },
    { label: "/customers", pct: 16, sessions: "15,424 views", clicks: "4.8% CVR" },
    { label: "/templates", pct: 10, sessions: "9,640 views", clicks: "5.3% CVR" },
    { label: "/demo", pct: 6, sessions: "5,784 views", clicks: "12.9% CVR" },
  ],
  Sessions: [
    { label: "United States", pct: 44, sessions: "42,416 sessions", clicks: "3m 42s avg" },
    { label: "United Kingdom", pct: 21, sessions: "20,244 sessions", clicks: "3m 18s avg" },
    { label: "Germany", pct: 15, sessions: "14,460 sessions", clicks: "2m 54s avg" },
    { label: "Canada", pct: 11, sessions: "10,604 sessions", clicks: "3m 09s avg" },
    { label: "Australia", pct: 9, sessions: "8,676 sessions", clicks: "2m 48s avg" },
  ],
};

export const ROAS_BY_YEAR: Record<
  YearKey,
  { totalSpend: string; avgRoas: string; delta: string; points: MonthlyRoasPoint[] }
> = {
  "This year": {
    totalSpend: "$217.7K",
    avgRoas: "3.6x",
    delta: "+9.4%",
    points: [
      { month: "Jan", spendK: 14.2, roas: 3.1 },
      { month: "Feb", spendK: 16.0, roas: 3.4 },
      { month: "Mar", spendK: 15.1, roas: 3.2 },
      { month: "Apr", spendK: 17.8, roas: 3.6 },
      { month: "May", spendK: 19.4, roas: 3.9 },
      { month: "Jun", spendK: 18.2, roas: 3.5 },
      { month: "Jul", spendK: 16.8, roas: 3.3 },
      { month: "Aug", spendK: 18.9, roas: 3.7 },
      { month: "Sep", spendK: 20.5, roas: 4.1 },
      { month: "Oct", spendK: 19.6, roas: 3.8 },
      { month: "Nov", spendK: 22.1, roas: 4.2 },
      { month: "Dec", spendK: 19.1, roas: 3.6 },
    ],
  },
  "Last year": {
    totalSpend: "$198.9K",
    avgRoas: "3.2x",
    delta: "+6.1%",
    points: [
      { month: "Jan", spendK: 12.6, roas: 2.8 },
      { month: "Feb", spendK: 13.8, roas: 3.0 },
      { month: "Mar", spendK: 14.4, roas: 2.9 },
      { month: "Apr", spendK: 15.9, roas: 3.2 },
      { month: "May", spendK: 17.1, roas: 3.4 },
      { month: "Jun", spendK: 16.4, roas: 3.1 },
      { month: "Jul", spendK: 15.8, roas: 3.0 },
      { month: "Aug", spendK: 17.2, roas: 3.3 },
      { month: "Sep", spendK: 18.4, roas: 3.5 },
      { month: "Oct", spendK: 18.0, roas: 3.4 },
      { month: "Nov", spendK: 20.1, roas: 3.7 },
      { month: "Dec", spendK: 19.2, roas: 3.3 },
    ],
  },
};

export const VISITORS_BY_YEAR: Record<
  YearKey,
  {
    total: number;
    delta: string;
    organicTotal: number;
    paidTotal: number;
    socialTotal: number;
    points: MonthlyVisitorPoint[];
  }
> = {
  "This year": {
    total: 134400,
    delta: "+8.8%",
    organicTotal: 74500,
    paidTotal: 38500,
    socialTotal: 21400,
    points: [
      { month: "Jan", organic: 5100, paid: 2700, social: 1250 },
      { month: "Feb", organic: 5800, paid: 3150, social: 1500 },
      { month: "Mar", organic: 5400, paid: 2900, social: 1380 },
      { month: "Apr", organic: 6450, paid: 3450, social: 1680 },
      { month: "May", organic: 7050, paid: 3880, social: 1960 },
      { month: "Jun", organic: 6600, paid: 3520, social: 1810 },
      { month: "Jul", organic: 6150, paid: 3300, social: 1620 },
      { month: "Aug", organic: 7200, paid: 3920, social: 1980 },
      { month: "Sep", organic: 7950, paid: 4320, social: 2240 },
      { month: "Oct", organic: 7500, paid: 4050, social: 2100 },
      { month: "Nov", organic: 8550, paid: 4620, social: 2540 },
      { month: "Dec", organic: 7800, paid: 4200, social: 2260 },
    ],
  },
  "Last year": {
    total: 123500,
    delta: "+5.4%",
    organicTotal: 68200,
    paidTotal: 35600,
    socialTotal: 19700,
    points: [
      { month: "Jan", organic: 4600, paid: 2450, social: 1120 },
      { month: "Feb", organic: 5050, paid: 2720, social: 1310 },
      { month: "Mar", organic: 4920, paid: 2640, social: 1260 },
      { month: "Apr", organic: 5650, paid: 3080, social: 1520 },
      { month: "May", organic: 6200, paid: 3420, social: 1740 },
      { month: "Jun", organic: 5900, paid: 3180, social: 1640 },
      { month: "Jul", organic: 5520, paid: 2980, social: 1510 },
      { month: "Aug", organic: 6420, paid: 3510, social: 1790 },
      { month: "Sep", organic: 7100, paid: 3840, social: 2040 },
      { month: "Oct", organic: 6850, paid: 3680, social: 1920 },
      { month: "Nov", organic: 7650, paid: 4120, social: 2260 },
      { month: "Dec", organic: 7100, paid: 3780, social: 2040 },
    ],
  },
};

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: "cmp-01",
    name: "Founder story video · Global",
    channel: "Meta",
    delivery: "Active",
    objective: "Awareness",
    lastUpdated: "Jul 22, 2026",
    spend: 34800,
    selected: false,
  },
  {
    id: "cmp-02",
    name: "Holiday gift guide · Global",
    channel: "Google Ads",
    delivery: "Paused",
    objective: "Traffic",
    lastUpdated: "Sep 16, 2026",
    spend: 30884,
    selected: true,
  },
  {
    id: "cmp-03",
    name: "Founder story video · US",
    channel: "Meta",
    delivery: "Active",
    objective: "Conversions",
    lastUpdated: "Dec 24, 2026",
    spend: 1330,
    selected: false,
  },
  {
    id: "cmp-04",
    name: "Newsletter promo · EU",
    channel: "Email",
    delivery: "Paused",
    objective: "Leads",
    lastUpdated: "Dec 08, 2026",
    spend: 34445,
    selected: true,
  },
  {
    id: "cmp-05",
    name: "Spring launch · UK",
    channel: "LinkedIn",
    delivery: "Draft",
    objective: "Awareness",
    lastUpdated: "Oct 04, 2026",
    spend: 0,
    selected: false,
  },
  {
    id: "cmp-06",
    name: "Brand search · US",
    channel: "Google Ads",
    delivery: "Paused",
    objective: "Leads",
    lastUpdated: "Mar 23, 2026",
    spend: 19116,
    selected: false,
  },
  {
    id: "cmp-07",
    name: "Cart retargeting · UK",
    channel: "X Ads",
    delivery: "Draft",
    objective: "Awareness",
    lastUpdated: "Aug 21, 2026",
    spend: 0,
    selected: false,
  },
  {
    id: "cmp-08",
    name: "Newsletter promo · US",
    channel: "Email",
    delivery: "Active",
    objective: "Awareness",
    lastUpdated: "Oct 24, 2026",
    spend: 28095,
    selected: false,
  },
  {
    id: "cmp-09",
    name: "Webinar signups · UK",
    channel: "LinkedIn",
    delivery: "Active",
    objective: "Awareness",
    lastUpdated: "Mar 08, 2026",
    spend: 25305,
    selected: false,
  },
  {
    id: "cmp-10",
    name: "Case study promo · UK",
    channel: "Google Ads",
    delivery: "Active",
    objective: "Retargeting",
    lastUpdated: "Mar 01, 2026",
    spend: 333,
    selected: false,
  },
  // Page 2+ entries so pagination 1..8 works smoothly with realistic data
  {
    id: "cmp-11",
    name: "Enterprise demo push · US",
    channel: "LinkedIn",
    delivery: "Active",
    objective: "Leads",
    lastUpdated: "Feb 19, 2026",
    spend: 22450,
    selected: false,
  },
  {
    id: "cmp-12",
    name: "Q1 product teaser · Global",
    channel: "X Ads",
    delivery: "Active",
    objective: "Awareness",
    lastUpdated: "Feb 14, 2026",
    spend: 11920,
    selected: false,
  },
  {
    id: "cmp-13",
    name: "Pricing page retargeting · EU",
    channel: "Meta",
    delivery: "Active",
    objective: "Retargeting",
    lastUpdated: "Feb 08, 2026",
    spend: 14780,
    selected: false,
  },
  {
    id: "cmp-14",
    name: "Annual plan discount · US",
    channel: "Email",
    delivery: "Paused",
    objective: "Conversions",
    lastUpdated: "Jan 28, 2026",
    spend: 8940,
    selected: false,
  },
  {
    id: "cmp-15",
    name: "Competitor comparison · Global",
    channel: "Google Ads",
    delivery: "Active",
    objective: "Traffic",
    lastUpdated: "Jan 19, 2026",
    spend: 27610,
    selected: false,
  },
  {
    id: "cmp-16",
    name: "Customer summit invite · UK",
    channel: "Email",
    delivery: "Draft",
    objective: "Leads",
    lastUpdated: "Jan 12, 2026",
    spend: 0,
    selected: false,
  },
];
