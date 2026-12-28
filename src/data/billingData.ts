export type InvoiceStatus =
  | "Processing"
  | "Due"
  | "Failed"
  | "Paid"
  | "Refunded";

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  description: string;
  date: string;
  dateSort: number;
  amount: number;
  status: InvoiceStatus;
}

export interface AiCreditItem {
  id: string;
  name: string;
  role?: string;
  initials?: string;
  credits: number;
}

export interface PlanTier {
  id: "starter" | "pro-team" | "enterprise";
  name: string;
  pricePerSeat: number;
  billingCycle: "Monthly" | "Yearly";
  seatsLimit: number;
  creditsPerMonth: number;
  storage: string;
  features: string[];
  badge?: string;
}

export interface CreditPack {
  id: string;
  credits: number;
  price: number;
  label: string;
  savings?: string;
}

export interface PaymentCardInfo {
  brand: "VISA" | "MASTERCARD";
  last4: string;
  expiry: string;
}

export interface BillingProfileInfo {
  email: string;
  address: string;
  taxId: string;
}

export type SettingsTab =
  | "Billing"
  | "People"
  | "Company"
  | "Integrations"
  | "Notifications"
  | "Account";

export const SETTINGS_TABS: SettingsTab[] = [
  "Billing",
  "People",
  "Company",
  "Integrations",
  "Notifications",
  "Account",
];

export const PLAN_TIERS: PlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    pricePerSeat: 24,
    billingCycle: "Yearly",
    seatsLimit: 15,
    creditsPerMonth: 25000,
    storage: "50 GB of storage",
    features: [
      "25,000 AI credits a month",
      "Up to 15 seats",
      "50 GB of storage",
      "Google OAuth sign-in",
      "90-day version history",
      "Standard email support",
    ],
  },
  {
    id: "pro-team",
    name: "Pro team",
    pricePerSeat: 49,
    billingCycle: "Yearly",
    seatsLimit: 50,
    creditsPerMonth: 100000,
    storage: "250 GB of storage",
    badge: "Current",
    features: [
      "100,000 AI credits a month",
      "Up to 50 seats",
      "250 GB of storage",
      "SSO with Google and Okta",
      "Unlimited version history",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    pricePerSeat: 89,
    billingCycle: "Yearly",
    seatsLimit: 250,
    creditsPerMonth: 400000,
    storage: "2 TB of storage",
    badge: "Best for scale",
    features: [
      "400,000 AI credits a month",
      "Up to 250 seats",
      "2 TB of storage",
      "SAML SSO & SCIM provisioning",
      "Audit logs & data residency",
      "Dedicated solutions engineer",
    ],
  },
];

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: "pack-25k",
    credits: 25000,
    price: 20,
    label: "25,000 credits",
  },
  {
    id: "pack-50k",
    credits: 50000,
    price: 40,
    label: "50,000 credits",
    savings: "Most popular",
  },
  {
    id: "pack-100k",
    credits: 100000,
    price: 75,
    label: "100,000 credits",
    savings: "Save 6%",
  },
];

export const AI_CREDITS_BY_MODEL: AiCreditItem[] = [
  { id: "m-1", name: "Sonnet 5", credits: 24180 },
  { id: "m-2", name: "GPT-5.5", credits: 16920 },
  { id: "m-3", name: "Gemini 3.5 Pro", credits: 9860 },
  { id: "m-4", name: "Grok 5", credits: 5140 },
  { id: "m-5", name: "Mistral Large 3", credits: 3260 },
  { id: "m-6", name: "Llama 5", credits: 1880 },
];

export const AI_CREDITS_BY_MEMBER: AiCreditItem[] = [
  { id: "u-1", name: "Alex Morgan", role: "Operations Lead", initials: "AM", credits: 18420 },
  { id: "u-2", name: "Livia Saris", role: "Finance Manager", initials: "LS", credits: 14190 },
  { id: "u-3", name: "Aspen Lubin", role: "Clinical Director", initials: "AL", credits: 10850 },
  { id: "u-4", name: "Jaydon Aminoff", role: "Growth Analyst", initials: "JA", credits: 7640 },
  { id: "u-5", name: "Maria Lubin", role: "Product Designer", initials: "ML", credits: 5820 },
  { id: "u-6", name: "Ann Press", role: "Staff Engineer", initials: "AP", credits: 4320 },
];

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: "inv-2082",
    invoiceNumber: "INV-2082",
    description: "Extra credits, 100,000",
    date: "2 Dec 2026",
    dateSort: 20261202,
    amount: 75,
    status: "Processing",
  },
  {
    id: "inv-2081",
    invoiceNumber: "INV-2081",
    description: "Extra credits, 25,000",
    date: "1 Dec 2026",
    dateSort: 20261201,
    amount: 20,
    status: "Due",
  },
  {
    id: "inv-2080",
    invoiceNumber: "INV-2080",
    description: "Extra credits, 50,000",
    date: "18 Nov 2026",
    dateSort: 20261118,
    amount: 40,
    status: "Failed",
  },
  {
    id: "inv-2079",
    invoiceNumber: "INV-2079",
    description: "Extra credits, 25,000",
    date: "2 Nov 2026",
    dateSort: 20261102,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2078",
    invoiceNumber: "INV-2078",
    description: "Extra credits, 25,000",
    date: "6 Oct 2026",
    dateSort: 20261006,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2077",
    invoiceNumber: "INV-2077",
    description: "5 seats added, prorated",
    date: "14 Sep 2026",
    dateSort: 20260914,
    amount: 980,
    status: "Paid",
  },
  {
    id: "inv-2076",
    invoiceNumber: "INV-2076",
    description: "Extra credits, 50,000",
    date: "4 Aug 2026",
    dateSort: 20260804,
    amount: 40,
    status: "Refunded",
  },
  {
    id: "inv-2075",
    invoiceNumber: "INV-2075",
    description: "Extra credits, 25,000",
    date: "1 Jul 2026",
    dateSort: 20260701,
    amount: 20,
    status: "Paid",
  },
  // Page 2+ archive rows (total 26 invoices badge parity)
  {
    id: "inv-2074",
    invoiceNumber: "INV-2074",
    description: "Extra credits, 50,000",
    date: "12 Jun 2026",
    dateSort: 20260612,
    amount: 40,
    status: "Paid",
  },
  {
    id: "inv-2073",
    invoiceNumber: "INV-2073",
    description: "3 seats added, prorated",
    date: "19 May 2026",
    dateSort: 20260519,
    amount: 735,
    status: "Paid",
  },
  {
    id: "inv-2072",
    invoiceNumber: "INV-2072",
    description: "Extra credits, 25,000",
    date: "4 May 2026",
    dateSort: 20260504,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2071",
    invoiceNumber: "INV-2071",
    description: "Extra credits, 100,000",
    date: "16 Apr 2026",
    dateSort: 20260416,
    amount: 75,
    status: "Paid",
  },
  {
    id: "inv-2070",
    invoiceNumber: "INV-2070",
    description: "Extra credits, 25,000",
    date: "2 Apr 2026",
    dateSort: 20260402,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2069",
    invoiceNumber: "INV-2069",
    description: "2 seats added, prorated",
    date: "11 Mar 2026",
    dateSort: 20260311,
    amount: 588,
    status: "Paid",
  },
  {
    id: "inv-2068",
    invoiceNumber: "INV-2068",
    description: "Extra credits, 25,000",
    date: "22 Feb 2026",
    dateSort: 20260222,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2067",
    invoiceNumber: "INV-2067",
    description: "Pro team, 20 seats, 12 months",
    date: "14 Jan 2026",
    dateSort: 20260114,
    amount: 11760,
    status: "Paid",
  },
  {
    id: "inv-2066",
    invoiceNumber: "INV-2066",
    description: "Extra credits, 50,000",
    date: "18 Dec 2025",
    dateSort: 20251218,
    amount: 40,
    status: "Paid",
  },
  {
    id: "inv-2065",
    invoiceNumber: "INV-2065",
    description: "Extra credits, 25,000",
    date: "29 Nov 2025",
    dateSort: 20251129,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2064",
    invoiceNumber: "INV-2064",
    description: "Extra credits, 25,000",
    date: "9 Nov 2025",
    dateSort: 20251109,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2063",
    invoiceNumber: "INV-2063",
    description: "4 seats added, prorated",
    date: "14 Oct 2025",
    dateSort: 20251014,
    amount: 588,
    status: "Paid",
  },
  {
    id: "inv-2062",
    invoiceNumber: "INV-2062",
    description: "Extra credits, 50,000",
    date: "27 Sep 2025",
    dateSort: 20250927,
    amount: 40,
    status: "Paid",
  },
  {
    id: "inv-2061",
    invoiceNumber: "INV-2061",
    description: "Extra credits, 25,000",
    date: "8 Sep 2025",
    dateSort: 20250908,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2060",
    invoiceNumber: "INV-2060",
    description: "Extra credits, 25,000",
    date: "19 Aug 2025",
    dateSort: 20250819,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2059",
    invoiceNumber: "INV-2059",
    description: "Extra credits, 50,000",
    date: "31 Jul 2025",
    dateSort: 20250731,
    amount: 40,
    status: "Paid",
  },
  {
    id: "inv-2058",
    invoiceNumber: "INV-2058",
    description: "Extra credits, 25,000",
    date: "12 Jul 2025",
    dateSort: 20250712,
    amount: 20,
    status: "Paid",
  },
  {
    id: "inv-2057",
    invoiceNumber: "INV-2057",
    description: "Initial Pro team onboarding",
    date: "14 Jun 2025",
    dateSort: 20250614,
    amount: 980,
    status: "Paid",
  },
];

export const INITIAL_PAYMENT_CARD: PaymentCardInfo = {
  brand: "VISA",
  last4: "4242",
  expiry: "08/28",
};

export const INITIAL_BILLING_PROFILE: BillingProfileInfo = {
  email: "hello@coreops.app",
  address: "Keizersgracht 241, 1016 EA Amsterdam, Netherlands",
  taxId: "NL859312447B01",
};

export function formatEuro(amount: number): string {
  return `€${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
