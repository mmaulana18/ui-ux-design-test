export type FinancePeriod = "This month" | "Last month" | "This quarter";
export type PortfolioPeriod = "Year to date" | "1Y" | "All time";
export type DailyPeriod = "Last 12 weeks" | "Last 8 weeks" | "Last 24 weeks";

export type AccountType = "Savings" | "Credit card" | "Checking";
export type TxCategory =
  | "Groceries"
  | "Subscriptions"
  | "Income"
  | "Utilities"
  | "Transport";

export interface SankeySource {
  id: "salary" | "freelance" | "dividends";
  label: string;
  amount: number;
  barColor: string;
  ribbonColor: string;
}

export interface SankeyTarget {
  id: string;
  label: string;
  pct: number;
  amount: number;
}

export interface SankeyFlow {
  id: string;
  source: SankeySource["id"];
  target: string;
  amount: number;
}

export interface SpendingRing {
  id: string;
  label: string;
  amount: number;
  pct: number;
  color: string;
}

export interface PortfolioBubble {
  id: string;
  name: string;
  group: "Stocks" | "Funds" | "Crypto";
  risk: number; // 0..80
  returnPct: number; // 0..15
  size: number; // radius 6..12
  allocation: string;
}

export interface DailySpendCell {
  row: number; // 0..6 Mon..Sun
  col: number; // 0..11 W1..W12
  day: string;
  week: string;
  level: 0 | 1 | 2 | 3;
  amount: number;
}

export interface TransactionRecord {
  id: string;
  name: string;
  account: AccountType;
  category: TxCategory;
  date: string;
  amount: number; // negative for expense, positive for income
  defaultChecked?: boolean;
}

export const FINANCE_KPIS = [
  {
    id: "total-balance",
    label: "Total balance",
    value: 84230,
    delta: "+3.2%",
    tone: "positive" as const,
    icon: "wallet" as const,
  },
  {
    id: "income",
    label: "Income",
    value: 18420,
    delta: "+6.1%",
    tone: "positive" as const,
    icon: "banknote" as const,
  },
  {
    id: "expenses",
    label: "Expenses",
    value: 9140,
    delta: "+2.4%",
    tone: "critical" as const,
    icon: "credit-card" as const,
  },
  {
    id: "invested",
    label: "Invested",
    value: 32400,
    delta: "+8.4%",
    tone: "positive" as const,
    icon: "trending-up" as const,
  },
];

export const SANKEY_BY_PERIOD: Record<
  FinancePeriod,
  {
    total: number;
    delta: string;
    sources: SankeySource[];
    targets: SankeyTarget[];
    flows: SankeyFlow[];
  }
> = {
  "This month": {
    total: 18420,
    delta: "+6.1%",
    sources: [
      {
        id: "salary",
        label: "Salary",
        amount: 12400,
        barColor: "var(--primitive-color-teal-base)",
        ribbonColor: "var(--primitive-color-teal-light-1)",
      },
      {
        id: "freelance",
        label: "Freelance",
        amount: 3800,
        barColor: "var(--semantic-action-primary)",
        ribbonColor: "var(--primitive-color-blue-light-1)",
      },
      {
        id: "dividends",
        label: "Dividends",
        amount: 2220,
        barColor: "var(--primitive-color-purple-bright)",
        ribbonColor: "var(--primitive-color-purple-light-1)",
      },
    ],
    targets: [
      { id: "housing", label: "Housing", pct: 14, amount: 2580 },
      { id: "groceries", label: "Groceries", pct: 7, amount: 1290 },
      { id: "transport", label: "Transport", pct: 3, amount: 550 },
      { id: "subscriptions", label: "Subscriptions", pct: 2, amount: 370 },
      { id: "dining", label: "Dining", pct: 5, amount: 920 },
      { id: "investing", label: "Investing", pct: 36, amount: 6630 },
      { id: "savings", label: "Savings", pct: 33, amount: 6080 },
    ],
    flows: [
      { id: "f-s-hou", source: "salary", target: "housing", amount: 2580 },
      { id: "f-s-gro", source: "salary", target: "groceries", amount: 1290 },
      { id: "f-s-tra", source: "salary", target: "transport", amount: 550 },
      { id: "f-s-sub", source: "salary", target: "subscriptions", amount: 370 },
      { id: "f-s-din", source: "salary", target: "dining", amount: 920 },
      { id: "f-s-inv", source: "salary", target: "investing", amount: 3590 },
      { id: "f-s-sav", source: "salary", target: "savings", amount: 3100 },
      { id: "f-f-inv", source: "freelance", target: "investing", amount: 2020 },
      { id: "f-f-sav", source: "freelance", target: "savings", amount: 1780 },
      { id: "f-d-inv", source: "dividends", target: "investing", amount: 1020 },
      { id: "f-d-sav", source: "dividends", target: "savings", amount: 1200 },
    ],
  },
  "Last month": {
    total: 17360,
    delta: "+4.2%",
    sources: [
      {
        id: "salary",
        label: "Salary",
        amount: 12400,
        barColor: "var(--primitive-color-teal-base)",
        ribbonColor: "var(--primitive-color-teal-light-1)",
      },
      {
        id: "freelance",
        label: "Freelance",
        amount: 3100,
        barColor: "var(--semantic-action-primary)",
        ribbonColor: "var(--primitive-color-blue-light-1)",
      },
      {
        id: "dividends",
        label: "Dividends",
        amount: 1860,
        barColor: "var(--primitive-color-purple-bright)",
        ribbonColor: "var(--primitive-color-purple-light-1)",
      },
    ],
    targets: [
      { id: "housing", label: "Housing", pct: 15, amount: 2580 },
      { id: "groceries", label: "Groceries", pct: 8, amount: 1380 },
      { id: "transport", label: "Transport", pct: 4, amount: 690 },
      { id: "subscriptions", label: "Subscriptions", pct: 2, amount: 350 },
      { id: "dining", label: "Dining", pct: 6, amount: 1040 },
      { id: "investing", label: "Investing", pct: 34, amount: 5900 },
      { id: "savings", label: "Savings", pct: 31, amount: 5420 },
    ],
    flows: [
      { id: "f-s-hou", source: "salary", target: "housing", amount: 2580 },
      { id: "f-s-gro", source: "salary", target: "groceries", amount: 1380 },
      { id: "f-s-tra", source: "salary", target: "transport", amount: 690 },
      { id: "f-s-sub", source: "salary", target: "subscriptions", amount: 350 },
      { id: "f-s-din", source: "salary", target: "dining", amount: 1040 },
      { id: "f-s-inv", source: "salary", target: "investing", amount: 3260 },
      { id: "f-s-sav", source: "salary", target: "savings", amount: 3100 },
      { id: "f-f-inv", source: "freelance", target: "investing", amount: 1740 },
      { id: "f-f-sav", source: "freelance", target: "savings", amount: 1360 },
      { id: "f-d-inv", source: "dividends", target: "investing", amount: 900 },
      { id: "f-d-sav", source: "dividends", target: "savings", amount: 960 },
    ],
  },
  "This quarter": {
    total: 54890,
    delta: "+11.4%",
    sources: [
      {
        id: "salary",
        label: "Salary",
        amount: 37200,
        barColor: "var(--primitive-color-teal-base)",
        ribbonColor: "var(--primitive-color-teal-light-1)",
      },
      {
        id: "freelance",
        label: "Freelance",
        amount: 11250,
        barColor: "var(--semantic-action-primary)",
        ribbonColor: "var(--primitive-color-blue-light-1)",
      },
      {
        id: "dividends",
        label: "Dividends",
        amount: 6440,
        barColor: "var(--primitive-color-purple-bright)",
        ribbonColor: "var(--primitive-color-purple-light-1)",
      },
    ],
    targets: [
      { id: "housing", label: "Housing", pct: 14, amount: 7740 },
      { id: "groceries", label: "Groceries", pct: 7, amount: 3840 },
      { id: "transport", label: "Transport", pct: 3, amount: 1650 },
      { id: "subscriptions", label: "Subscriptions", pct: 2, amount: 1100 },
      { id: "dining", label: "Dining", pct: 5, amount: 2740 },
      { id: "investing", label: "Investing", pct: 37, amount: 20310 },
      { id: "savings", label: "Savings", pct: 32, amount: 17510 },
    ],
    flows: [
      { id: "f-s-hou", source: "salary", target: "housing", amount: 7740 },
      { id: "f-s-gro", source: "salary", target: "groceries", amount: 3840 },
      { id: "f-s-tra", source: "salary", target: "transport", amount: 1650 },
      { id: "f-s-sub", source: "salary", target: "subscriptions", amount: 1100 },
      { id: "f-s-din", source: "salary", target: "dining", amount: 2740 },
      { id: "f-s-inv", source: "salary", target: "investing", amount: 10930 },
      { id: "f-s-sav", source: "salary", target: "savings", amount: 9200 },
      { id: "f-f-inv", source: "freelance", target: "investing", amount: 6150 },
      { id: "f-f-sav", source: "freelance", target: "savings", amount: 5100 },
      { id: "f-d-inv", source: "dividends", target: "investing", amount: 3230 },
      { id: "f-d-sav", source: "dividends", target: "savings", amount: 3210 },
    ],
  },
};

export const SPENDING_BY_PERIOD: Record<
  FinancePeriod,
  { total: number; delta: string; rings: SpendingRing[] }
> = {
  "This month": {
    total: 5810,
    delta: "+2.4%",
    rings: [
      {
        id: "housing",
        label: "Housing",
        amount: 2580,
        pct: 78,
        color: "var(--primitive-color-yellow-bright)",
      },
      {
        id: "groceries",
        label: "Groceries",
        amount: 1290,
        pct: 66,
        color: "var(--primitive-color-teal-bright)",
      },
      {
        id: "dining",
        label: "Dining",
        amount: 920,
        pct: 54,
        color: "var(--primitive-color-purple-bright)",
      },
      {
        id: "transport",
        label: "Transport",
        amount: 650,
        pct: 42,
        color: "var(--primitive-color-pink-bright)",
      },
      {
        id: "subscriptions",
        label: "Subscriptions",
        amount: 370,
        pct: 30,
        color: "var(--semantic-action-primary)",
      },
    ],
  },
  "Last month": {
    total: 5670,
    delta: "+1.1%",
    rings: [
      {
        id: "housing",
        label: "Housing",
        amount: 2580,
        pct: 76,
        color: "var(--primitive-color-yellow-bright)",
      },
      {
        id: "groceries",
        label: "Groceries",
        amount: 1210,
        pct: 61,
        color: "var(--primitive-color-teal-bright)",
      },
      {
        id: "dining",
        label: "Dining",
        amount: 880,
        pct: 50,
        color: "var(--primitive-color-purple-bright)",
      },
      {
        id: "transport",
        label: "Transport",
        amount: 640,
        pct: 40,
        color: "var(--primitive-color-pink-bright)",
      },
      {
        id: "subscriptions",
        label: "Subscriptions",
        amount: 360,
        pct: 28,
        color: "var(--semantic-action-primary)",
      },
    ],
  },
  "This quarter": {
    total: 17120,
    delta: "+3.8%",
    rings: [
      {
        id: "housing",
        label: "Housing",
        amount: 7740,
        pct: 82,
        color: "var(--primitive-color-yellow-bright)",
      },
      {
        id: "groceries",
        label: "Groceries",
        amount: 3810,
        pct: 70,
        color: "var(--primitive-color-teal-bright)",
      },
      {
        id: "dining",
        label: "Dining",
        amount: 2680,
        pct: 58,
        color: "var(--primitive-color-purple-bright)",
      },
      {
        id: "transport",
        label: "Transport",
        amount: 1790,
        pct: 46,
        color: "var(--primitive-color-pink-bright)",
      },
      {
        id: "subscriptions",
        label: "Subscriptions",
        amount: 1100,
        pct: 34,
        color: "var(--semantic-action-primary)",
      },
    ],
  },
};

export const PORTFOLIO_BY_PERIOD: Record<
  PortfolioPeriod,
  {
    headlinePct: number;
    delta: string;
    legend: { group: "Stocks" | "Funds" | "Crypto"; label: string }[];
    bubbles: PortfolioBubble[];
  }
> = {
  "Year to date": {
    headlinePct: 7,
    delta: "+6.2%",
    legend: [
      { group: "Stocks", label: "Stocks 8%" },
      { group: "Funds", label: "Funds 3%" },
      { group: "Crypto", label: "Crypto 12%" },
    ],
    bubbles: [
      { id: "b1", name: "US Tech Core", group: "Stocks", risk: 38, returnPct: 8.8, size: 10, allocation: "$7,400" },
      { id: "b2", name: "Global Growth", group: "Stocks", risk: 50, returnPct: 10.4, size: 8, allocation: "$5,100" },
      { id: "b3", name: "Dividend Aristocrats", group: "Stocks", risk: 31, returnPct: 6.2, size: 7, allocation: "$4,200" },
      { id: "b4", name: "Healthcare Select", group: "Stocks", risk: 57, returnPct: 7.7, size: 9, allocation: "$3,900" },
      { id: "b5", name: "Treasury Bond ETF", group: "Funds", risk: 12, returnPct: 2.9, size: 11, allocation: "$4,800" },
      { id: "b6", name: "S&P 500 Index", group: "Funds", risk: 22, returnPct: 4.3, size: 9, allocation: "$3,100" },
      { id: "b7", name: "Short Duration Cash", group: "Funds", risk: 17, returnPct: 1.6, size: 6, allocation: "$1,400" },
      { id: "b8", name: "Intl Developed Fund", group: "Funds", risk: 29, returnPct: 2.5, size: 8, allocation: "$1,200" },
      { id: "b9", name: "BTC Spot Trust", group: "Crypto", risk: 66, returnPct: 12.1, size: 10, allocation: "$780" },
      { id: "b10", name: "ETH Staking", group: "Crypto", risk: 73, returnPct: 13.5, size: 7, allocation: "$320" },
      { id: "b11", name: "SOL Ecosystem", group: "Crypto", risk: 61, returnPct: 9.8, size: 6, allocation: "$200" },
    ],
  },
  "1Y": {
    headlinePct: 11,
    delta: "+9.4%",
    legend: [
      { group: "Stocks", label: "Stocks 11%" },
      { group: "Funds", label: "Funds 5%" },
      { group: "Crypto", label: "Crypto 15%" },
    ],
    bubbles: [
      { id: "b1", name: "US Tech Core", group: "Stocks", risk: 41, returnPct: 10.6, size: 10, allocation: "$7,400" },
      { id: "b2", name: "Global Growth", group: "Stocks", risk: 53, returnPct: 11.8, size: 8, allocation: "$5,100" },
      { id: "b3", name: "Dividend Aristocrats", group: "Stocks", risk: 34, returnPct: 7.4, size: 7, allocation: "$4,200" },
      { id: "b4", name: "Healthcare Select", group: "Stocks", risk: 59, returnPct: 9.1, size: 9, allocation: "$3,900" },
      { id: "b5", name: "Treasury Bond ETF", group: "Funds", risk: 14, returnPct: 4.1, size: 11, allocation: "$4,800" },
      { id: "b6", name: "S&P 500 Index", group: "Funds", risk: 24, returnPct: 6.0, size: 9, allocation: "$3,100" },
      { id: "b7", name: "Short Duration Cash", group: "Funds", risk: 16, returnPct: 3.1, size: 6, allocation: "$1,400" },
      { id: "b8", name: "Intl Developed Fund", group: "Funds", risk: 30, returnPct: 4.4, size: 8, allocation: "$1,200" },
      { id: "b9", name: "BTC Spot Trust", group: "Crypto", risk: 69, returnPct: 13.8, size: 10, allocation: "$780" },
      { id: "b10", name: "ETH Staking", group: "Crypto", risk: 75, returnPct: 14.5, size: 7, allocation: "$320" },
      { id: "b11", name: "SOL Ecosystem", group: "Crypto", risk: 64, returnPct: 11.2, size: 6, allocation: "$200" },
    ],
  },
  "All time": {
    headlinePct: 14,
    delta: "+14.8%",
    legend: [
      { group: "Stocks", label: "Stocks 13%" },
      { group: "Funds", label: "Funds 6%" },
      { group: "Crypto", label: "Crypto 18%" },
    ],
    bubbles: [
      { id: "b1", name: "US Tech Core", group: "Stocks", risk: 43, returnPct: 12.2, size: 11, allocation: "$7,400" },
      { id: "b2", name: "Global Growth", group: "Stocks", risk: 55, returnPct: 12.9, size: 9, allocation: "$5,100" },
      { id: "b3", name: "Dividend Aristocrats", group: "Stocks", risk: 36, returnPct: 8.6, size: 7, allocation: "$4,200" },
      { id: "b4", name: "Healthcare Select", group: "Stocks", risk: 58, returnPct: 10.2, size: 9, allocation: "$3,900" },
      { id: "b5", name: "Treasury Bond ETF", group: "Funds", risk: 13, returnPct: 4.8, size: 10, allocation: "$4,800" },
      { id: "b6", name: "S&P 500 Index", group: "Funds", risk: 25, returnPct: 7.4, size: 9, allocation: "$3,100" },
      { id: "b7", name: "Short Duration Cash", group: "Funds", risk: 18, returnPct: 3.9, size: 6, allocation: "$1,400" },
      { id: "b8", name: "Intl Developed Fund", group: "Funds", risk: 32, returnPct: 5.7, size: 8, allocation: "$1,200" },
      { id: "b9", name: "BTC Spot Trust", group: "Crypto", risk: 70, returnPct: 14.3, size: 10, allocation: "$780" },
      { id: "b10", name: "ETH Staking", group: "Crypto", risk: 76, returnPct: 14.8, size: 8, allocation: "$320" },
      { id: "b11", name: "SOL Ecosystem", group: "Crypto", risk: 65, returnPct: 12.6, size: 6, allocation: "$200" },
    ],
  },
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function buildDailyCells(seedOffset: number): DailySpendCell[] {
  const basePattern: (0 | 1 | 2 | 3)[] = [
    1, 0, 2, 3, 1, 2, 0, 1, 3, 2, 1, 3,
    0, 2, 3, 1, 2, 3, 1, 2, 0, 3, 2, 1,
    2, 1, 0, 2, 3, 1, 2, 3, 1, 0, 3, 2,
    3, 2, 1, 0, 1, 2, 3, 1, 2, 3, 0, 1,
    1, 3, 2, 3, 0, 1, 2, 0, 3, 2, 1, 3,
    2, 1, 3, 2, 3, 0, 1, 2, 3, 1, 2, 0,
    0, 2, 1, 3, 2, 1, 3, 2, 1, 0, 3, 2,
  ];
  const cells: DailySpendCell[] = [];
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 12; col++) {
      const idx = row * 12 + col;
      const raw = basePattern[(idx + seedOffset * 5) % basePattern.length];
      const level = (
        seedOffset === 0 ? raw : ((raw + (idx % 2 === 0 ? seedOffset : 0)) % 4)
      ) as 0 | 1 | 2 | 3;
      const amount =
        level === 0 ? 14 : level === 1 ? 48 + (idx % 19) : level === 2 ? 96 + (idx % 34) : 165 + (idx % 58);
      cells.push({
        row,
        col,
        day: DAYS[row],
        week: `W${col + 1}`,
        level,
        amount,
      });
    }
  }
  return cells;
}

export const DAILY_SPENDING_BY_PERIOD: Record<
  DailyPeriod,
  { total: number; delta: string; cells: DailySpendCell[] }
> = {
  "Last 12 weeks": {
    total: 4390,
    delta: "+3.6%",
    cells: buildDailyCells(0),
  },
  "Last 8 weeks": {
    total: 2980,
    delta: "+2.1%",
    cells: buildDailyCells(1),
  },
  "Last 24 weeks": {
    total: 8640,
    delta: "+5.4%",
    cells: buildDailyCells(2),
  },
};

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: "tx-01",
    name: "Whole Foods Market",
    account: "Savings",
    category: "Groceries",
    date: "Oct 28, 2026",
    amount: -135,
  },
  {
    id: "tx-02",
    name: "Spotify",
    account: "Savings",
    category: "Subscriptions",
    date: "Jul 15, 2026",
    amount: -12,
  },
  {
    id: "tx-03",
    name: "Acme Corp payroll",
    account: "Savings",
    category: "Income",
    date: "Jun 17, 2026",
    amount: 6200,
    defaultChecked: true,
  },
  {
    id: "tx-04",
    name: "iCloud storage",
    account: "Savings",
    category: "Subscriptions",
    date: "Feb 03, 2026",
    amount: -3,
  },
  {
    id: "tx-05",
    name: "Electric utility",
    account: "Credit card",
    category: "Utilities",
    date: "Jun 06, 2026",
    amount: -91,
    defaultChecked: true,
  },
  {
    id: "tx-06",
    name: "Whole Foods Market",
    account: "Savings",
    category: "Groceries",
    date: "Apr 05, 2026",
    amount: -161,
  },
  {
    id: "tx-07",
    name: "Studio K invoice",
    account: "Checking",
    category: "Income",
    date: "Dec 14, 2026",
    amount: 1286,
  },
  {
    id: "tx-08",
    name: "Shell",
    account: "Credit card",
    category: "Transport",
    date: "Nov 01, 2026",
    amount: -76,
  },
  {
    id: "tx-09",
    name: "Netflix",
    account: "Credit card",
    category: "Subscriptions",
    date: "Dec 14, 2026",
    amount: -18,
  },
  {
    id: "tx-10",
    name: "iCloud storage",
    account: "Checking",
    category: "Subscriptions",
    date: "Apr 24, 2026",
    amount: -3,
  },
];

export function formatTxAmount(amount: number): string {
  const abs = Math.abs(amount).toLocaleString("en-US");
  return amount >= 0 ? `+$${abs}` : `-$${abs}`;
}
