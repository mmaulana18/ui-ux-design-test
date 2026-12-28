export type ChatSidebarFilter =
  | "all"
  | "direct"
  | "channels"
  | "mentions"
  | "pinned"
  | "archived";

export type AvatarTone =
  | "purple"
  | "blue"
  | "green"
  | "yellow"
  | "pink"
  | "cyan"
  | "orange"
  | "teal"
  | "red";

export interface ChatMessage {
  id: string;
  sender: "them" | "me";
  senderName: string;
  text: string;
  timestamp: string;
  read?: boolean;
  attachment?: {
    name: string;
    size: string;
  };
}

export interface ChatThread {
  id: string;
  name: string;
  initials: string;
  role: string;
  tone: AvatarTone;
  online: boolean;
  isTyping?: boolean;
  lastTime: string;
  preview: string;
  unreadCount: number;
  readReceipt?: boolean;
  kind: "direct" | "channel";
  hasMention?: boolean;
  pinned?: boolean;
  archived?: boolean;
  messages: ChatMessage[];
}

export const AVATAR_TONE_STYLES: Record<
  AvatarTone,
  { bg: string; ink: string }
> = {
  purple: {
    bg: "var(--primitive-color-purple-light-2)",
    ink: "var(--primitive-color-token-ink-purple)",
  },
  blue: {
    bg: "var(--primitive-color-blue-light-2)",
    ink: "var(--primitive-color-token-ink-blue)",
  },
  green: {
    bg: "var(--primitive-color-green-light-2)",
    ink: "var(--primitive-color-token-ink-green)",
  },
  yellow: {
    bg: "var(--primitive-color-yellow-light-2)",
    ink: "var(--primitive-color-token-ink-yellow)",
  },
  pink: {
    bg: "var(--primitive-color-pink-light-2)",
    ink: "var(--primitive-color-token-ink-pink)",
  },
  cyan: {
    bg: "var(--primitive-color-cyan-light-2)",
    ink: "var(--primitive-color-token-ink-cyan)",
  },
  orange: {
    bg: "var(--primitive-color-orange-light-2)",
    ink: "var(--primitive-color-token-ink-orange)",
  },
  teal: {
    bg: "var(--primitive-color-teal-light-2)",
    ink: "var(--primitive-color-token-ink-teal)",
  },
  red: {
    bg: "var(--primitive-color-red-light-2)",
    ink: "var(--primitive-color-token-ink-red)",
  },
};

export const QUICK_EMOJIS = [
  "👍",
  "🎉",
  "✅",
  "🙏",
  "💡",
  "📊",
  "🚀",
  "👋",
  "🔥",
  "💬",
  "📎",
  "😊",
];

export const SAMPLE_ATTACHMENTS = [
  { name: "CoreOps_Payout_Breakdown_Dec2026.pdf", size: "248 KB" },
  { name: "INV-2080_Payment_Receipt.pdf", size: "112 KB" },
  { name: "Q4_Treasury_Ledger.csv", size: "86 KB" },
  { name: "Clinic_Report_Summary.pdf", size: "410 KB" },
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: "thread-livia",
    name: "Livia Saris",
    initials: "LS",
    role: "Finance Manager",
    tone: "purple",
    online: true,
    isTyping: true,
    lastTime: "10:10 AM",
    preview: "Livia is typing...",
    unreadCount: 0,
    kind: "direct",
    pinned: true,
    messages: [
      {
        id: "m-ls-1",
        sender: "them",
        senderName: "Livia Saris",
        text: "Hi Alex, I wanted to ask about my payout breakdown this month. Why is the net amount slightly different from what I usually receive?",
        timestamp: "10:09 AM",
      },
      {
        id: "m-ls-2",
        sender: "me",
        senderName: "Alex Morgan",
        text: "Hi Livia, thanks for reaching out. Let me check the details in Finance for you. Have you looked at your payslip? It could be due to updated deductions or overtime.",
        timestamp: "10:10 AM",
        read: true,
      },
      {
        id: "m-ls-3",
        sender: "them",
        senderName: "Livia Saris",
        text: "Yes, I checked the CoreOps statement, and it looks like the deductions are higher than last month. Was there a change in the tax rates?",
        timestamp: "10:10 AM",
      },
      {
        id: "m-ls-4",
        sender: "me",
        senderName: "Alex Morgan",
        text: "That's correct, Livia. There was an updated withholding rate starting this month, so deductions are slightly higher. Is there anything else you'd like to discuss?",
        timestamp: "10:11 AM",
        read: true,
      },
      {
        id: "m-ls-5",
        sender: "them",
        senderName: "Livia Saris",
        text: "I understand. Also, I wanted to confirm if my weekend deployment overtime is included in this month's cycle.",
        timestamp: "10:11 AM",
      },
      {
        id: "m-ls-6",
        sender: "me",
        senderName: "Alex Morgan",
        text: "I've checked the ledger, and your overtime has been calculated and included in this month's payout. I can send you the detailed PDF breakdown right now.",
        timestamp: "10:12 AM",
        read: true,
      },
    ],
  },
  {
    id: "thread-jaydon",
    name: "Jaydon Aminoff",
    initials: "JA",
    role: "Growth Analyst",
    tone: "blue",
    online: true,
    lastTime: "10:09 AM",
    preview: "Just a quick reminder on Q4...",
    unreadCount: 2,
    kind: "direct",
    hasMention: true,
    messages: [
      {
        id: "m-ja-1",
        sender: "them",
        senderName: "Jaydon Aminoff",
        text: "Hey @Alex — Paid search ROAS jumped to 4.1x after we shifted 15% of the Q4 budget into retargeting.",
        timestamp: "10:07 AM",
      },
      {
        id: "m-ja-2",
        sender: "them",
        senderName: "Jaydon Aminoff",
        text: "Just a quick reminder on Q4 campaign sign-off before noon so we can lock spend pacing in Marketing.",
        timestamp: "10:09 AM",
      },
    ],
  },
  {
    id: "thread-maria",
    name: "Maria Lubin",
    initials: "ML",
    role: "Product Designer",
    tone: "green",
    online: false,
    lastTime: "10:08 AM",
    preview: "Hey Alex, I've processed the...",
    unreadCount: 3,
    kind: "channel",
    messages: [
      {
        id: "m-ml-1",
        sender: "them",
        senderName: "Maria Lubin",
        text: "Updated the token parity checklist across all 6 CoreOps views — 0 unbound colors or radii left.",
        timestamp: "10:04 AM",
      },
      {
        id: "m-ml-2",
        sender: "me",
        senderName: "Alex Morgan",
        text: "Awesome work Maria! Are the Team Billing and Messages specs ready for handoff?",
        timestamp: "10:06 AM",
        read: true,
      },
      {
        id: "m-ml-3",
        sender: "them",
        senderName: "Maria Lubin",
        text: "Hey Alex, I've processed the final Figma token export and uploaded the specs for engineering.",
        timestamp: "10:08 AM",
      },
    ],
  },
  {
    id: "thread-ann",
    name: "Ann Press",
    initials: "AP",
    role: "Staff Engineer",
    tone: "yellow",
    online: true,
    lastTime: "10:07 AM",
    preview: "Hi there, I noticed an issue on...",
    unreadCount: 1,
    kind: "direct",
    messages: [
      {
        id: "m-ap-1",
        sender: "them",
        senderName: "Ann Press",
        text: "Hi there, I noticed an issue on INV-2080 webhook retries — the card ending 4242 needs a quick retry from Team Billing.",
        timestamp: "10:07 AM",
      },
    ],
  },
  {
    id: "thread-kianna",
    name: "Kianna Vaccaro",
    initials: "KV",
    role: "Operations Manager",
    tone: "pink",
    online: false,
    lastTime: "10:06 AM",
    preview: "What's up! Just wanted to ask...",
    unreadCount: 2,
    kind: "channel",
    messages: [
      {
        id: "m-kv-1",
        sender: "them",
        senderName: "Kianna Vaccaro",
        text: "We hit 56 recent hires this quarter and seat utilization is at 24 of 30 Pro team seats.",
        timestamp: "10:03 AM",
      },
      {
        id: "m-kv-2",
        sender: "them",
        senderName: "Kianna Vaccaro",
        text: "What's up! Just wanted to ask if we should enable Auto top-up for AI credits before the sprint demo?",
        timestamp: "10:06 AM",
      },
    ],
  },
  {
    id: "thread-aspen",
    name: "Aspen Lubin",
    initials: "AL",
    role: "Clinical Director",
    tone: "cyan",
    online: true,
    lastTime: "10:05 AM",
    preview: "Checking in on the clinic repo...",
    unreadCount: 1,
    kind: "direct",
    messages: [
      {
        id: "m-al-1",
        sender: "me",
        senderName: "Alex Morgan",
        text: "Hi Aspen, just published the updated Medical Report dashboard with Sleep Score & Activity rings.",
        timestamp: "10:02 AM",
        read: true,
      },
      {
        id: "m-al-2",
        sender: "them",
        senderName: "Aspen Lubin",
        text: "Checking in on the clinic report metrics — the 12 patient records and weekly step trends look super sharp!",
        timestamp: "10:05 AM",
      },
    ],
  },
  {
    id: "thread-zaire",
    name: "Zaire Torff",
    initials: "ZT",
    role: "Treasury Analyst",
    tone: "orange",
    online: false,
    lastTime: "10:04 AM",
    preview: "I'm finalizing this month's ledger...",
    unreadCount: 0,
    readReceipt: true,
    kind: "channel",
    messages: [
      {
        id: "m-zt-1",
        sender: "them",
        senderName: "Zaire Torff",
        text: "I'm finalizing this month's ledger in Finance — total cash flow stands at $18,420 with +3.2% net balance.",
        timestamp: "10:01 AM",
      },
      {
        id: "m-zt-2",
        sender: "me",
        senderName: "Alex Morgan",
        text: "Sounds great Zaire, I'll review the Sankey breakdown right after lunch.",
        timestamp: "10:04 AM",
        read: true,
      },
    ],
  },
  {
    id: "thread-gretchen",
    name: "Gretchen Septimus",
    initials: "GS",
    role: "People Operations",
    tone: "teal",
    online: false,
    lastTime: "10:03 AM",
    preview: "Confirming the salary adjustme...",
    unreadCount: 0,
    readReceipt: true,
    kind: "direct",
    archived: true,
    messages: [
      {
        id: "m-gs-1",
        sender: "them",
        senderName: "Gretchen Septimus",
        text: "Confirming the salary adjustment approvals for Q1 are synced to CoreOps payroll.",
        timestamp: "10:00 AM",
      },
      {
        id: "m-gs-2",
        sender: "me",
        senderName: "Alex Morgan",
        text: "Confirmed and archived — thanks Gretchen!",
        timestamp: "10:03 AM",
        read: true,
      },
    ],
  },
  {
    id: "thread-omar",
    name: "Omar Vetrovs",
    initials: "OV",
    role: "Billing Specialist",
    tone: "red",
    online: false,
    lastTime: "10:02 AM",
    preview: "Received your note about INV...",
    unreadCount: 0,
    readReceipt: true,
    kind: "direct",
    pinned: true,
    messages: [
      {
        id: "m-ov-1",
        sender: "them",
        senderName: "Omar Vetrovs",
        text: "Received your note about INV-2080 and INV-2076 credit note — both receipts are synced to hello@coreops.app.",
        timestamp: "9:59 AM",
      },
      {
        id: "m-ov-2",
        sender: "me",
        senderName: "Alex Morgan",
        text: "Perfect, appreciate the fast turnaround Omar!",
        timestamp: "10:02 AM",
        read: true,
      },
    ],
  },
];

export function formatCurrentTime(): string {
  const now = new Date();
  return now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function generateSimulatedReply(
  thread: ChatThread,
  userMessage: string
): string {
  const lower = userMessage.toLowerCase();
  if (lower.includes("pdf") || lower.includes("breakdown") || lower.includes("receipt")) {
    return "Got it — thanks for sending that over! I'll review the PDF breakdown and confirm right away.";
  }
  if (lower.includes("inv-") || lower.includes("invoice") || lower.includes("billing")) {
    return "Thanks Alex, I see the updated status reflected in CoreOps Team Billing now.";
  }
  if (lower.includes("overtime") || lower.includes("payroll") || lower.includes("payout")) {
    return "That clears everything up completely. Really appreciate you checking the ledger so quickly!";
  }
  if (lower.includes("budget") || lower.includes("campaign") || lower.includes("q4")) {
    return "Awesome, I'll update the Q4 pacing targets in Marketing right now and share the readout.";
  }
  return `Thanks Alex! Noted on "${userMessage.slice(0, 48)}${userMessage.length > 48 ? "..." : ""}" — I'll follow up on CoreOps shortly.`;
}
