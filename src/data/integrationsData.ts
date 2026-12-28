export type AppCategory =
  | "All"
  | "Communication"
  | "Engineering"
  | "Design"
  | "Storage"
  | "Security";

export type AppIconKey =
  | "slack"
  | "teams"
  | "discord"
  | "github"
  | "gitlab"
  | "issue-tracker"
  | "figma"
  | "notion"
  | "google-drive"
  | "dropbox"
  | "okta"
  | "auth0";

export interface IntegrationApp {
  id: string;
  name: string;
  category: Exclude<AppCategory, "All">;
  description: string;
  connected: boolean;
  icon: AppIconKey;
  permissions: string[];
  config: {
    autoSync: boolean;
    channelAlerts: boolean;
    auditMetadata: boolean;
    targetWorkspace: string;
  };
}

export type ApiScope = "Read" | "Write" | "Webhooks" | "Billing" | "Members";

export interface ApiKeyRecord {
  id: string;
  name: string;
  expiry: string;
  keyMask: string;
  fullPreview: string;
  environment: "live" | "test";
  scopes: ApiScope[];
  created: string;
  createdSort: number;
  lastUsed: string;
}

export type WebhookStatus = "Healthy" | "Failing";

export interface WebhookRecord {
  id: string;
  url: string;
  eventTypes: string[];
  status: WebhookStatus;
  lastDeliveryTime: string;
  lastDeliveryDetail: string;
}

export const APP_CATEGORIES: AppCategory[] = [
  "All",
  "Communication",
  "Engineering",
  "Design",
  "Storage",
  "Security",
];

export const ALL_API_SCOPES: ApiScope[] = [
  "Read",
  "Write",
  "Webhooks",
  "Billing",
  "Members",
];

export const ALL_WEBHOOK_EVENTS: string[] = [
  "ticket.created",
  "ticket.updated",
  "invoice.paid",
  "invoice.failed",
  "member.invited",
  "member.removed",
  "key.created",
  "app.connected",
  "report.filed",
];

export const SCOPE_STYLE_MAP: Record<
  ApiScope,
  { bg: string; color: string }
> = {
  Read: {
    bg: "var(--primitive-color-blue-light-2)",
    color: "var(--primitive-color-token-ink-blue)",
  },
  Write: {
    bg: "var(--primitive-color-purple-light-2)",
    color: "var(--primitive-color-token-ink-purple)",
  },
  Webhooks: {
    bg: "var(--primitive-color-cyan-light-2)",
    color: "var(--primitive-color-token-ink-cyan)",
  },
  Billing: {
    bg: "var(--primitive-color-green-light-2)",
    color: "var(--primitive-color-token-ink-green)",
  },
  Members: {
    bg: "var(--primitive-color-yellow-light-2)",
    color: "var(--primitive-color-token-ink-yellow)",
  },
};

export const INITIAL_APPS: IntegrationApp[] = [
  {
    id: "app-slack",
    name: "Slack",
    category: "Communication",
    description:
      "Post ticket updates to channels and send mentions as direct messages.",
    connected: true,
    icon: "slack",
    permissions: [
      "Post ticket activity to selected Slack channels",
      "Deliver direct message mentions to CoreOps members",
      "Read workspace channel directory",
    ],
    config: {
      autoSync: true,
      channelAlerts: true,
      auditMetadata: true,
      targetWorkspace: "#coreops-alerts",
    },
  },
  {
    id: "app-teams",
    name: "Microsoft Teams",
    category: "Communication",
    description:
      "Share ticket updates and meeting notes with your Teams channels.",
    connected: false,
    icon: "teams",
    permissions: [
      "Post adaptive cards into Teams channels",
      "Attach meeting summaries to CoreOps tickets",
      "Read team roster for mention routing",
    ],
    config: {
      autoSync: true,
      channelAlerts: true,
      auditMetadata: false,
      targetWorkspace: "CoreOps Operations",
    },
  },
  {
    id: "app-discord",
    name: "Discord",
    category: "Communication",
    description:
      "Announce releases and roadmap updates in your community server.",
    connected: false,
    icon: "discord",
    permissions: [
      "Send release announcements to Discord channels",
      "Create webhook embeds for roadmap milestones",
      "Read server channel list",
    ],
    config: {
      autoSync: false,
      channelAlerts: true,
      auditMetadata: false,
      targetWorkspace: "#announcements",
    },
  },
  {
    id: "app-github",
    name: "GitHub",
    category: "Engineering",
    description:
      "Link pull requests and commits to tickets, and close tickets on merge.",
    connected: true,
    icon: "github",
    permissions: [
      "Read pull request metadata and commit references",
      "Update CoreOps ticket statuses on branch merge",
      "Subscribe to repository deployment webhooks",
    ],
    config: {
      autoSync: true,
      channelAlerts: true,
      auditMetadata: true,
      targetWorkspace: "coreops/platform",
    },
  },
  {
    id: "app-gitlab",
    name: "GitLab",
    category: "Engineering",
    description:
      "Link merge requests to tickets and track pipeline status.",
    connected: false,
    icon: "gitlab",
    permissions: [
      "Read merge request details and CI/CD pipeline runs",
      "Sync merge state back to linked CoreOps issues",
      "Receive group-level pipeline webhooks",
    ],
    config: {
      autoSync: true,
      channelAlerts: false,
      auditMetadata: true,
      targetWorkspace: "coreops-group",
    },
  },
  {
    id: "app-issue-tracker",
    name: "Issue tracker",
    category: "Engineering",
    description:
      "Sync tickets both ways with the issue tracker your engineers use.",
    connected: false,
    icon: "issue-tracker",
    permissions: [
      "Bidirectional sync for ticket titles, assignees, and labels",
      "Mirror comments and status transitions automatically",
      "Read engineering sprint cycles",
    ],
    config: {
      autoSync: true,
      channelAlerts: true,
      auditMetadata: true,
      targetWorkspace: "CORE Engineering",
    },
  },
  {
    id: "app-figma",
    name: "Figma",
    category: "Design",
    description:
      "Embed live frames in tickets and get notified when a design changes.",
    connected: true,
    icon: "figma",
    permissions: [
      "Render live frame previews inside CoreOps specs",
      "Notify owners when linked components are updated",
      "Read team design library metadata",
    ],
    config: {
      autoSync: true,
      channelAlerts: true,
      auditMetadata: false,
      targetWorkspace: "CoreOps Design System",
    },
  },
  {
    id: "app-notion",
    name: "Notion",
    category: "Design",
    description:
      "Attach specs and docs to tickets with a live preview.",
    connected: false,
    icon: "notion",
    permissions: [
      "Unfurl Notion pages and databases inside CoreOps",
      "Link product specs directly to workspace milestones",
      "Read shared wiki permissions",
    ],
    config: {
      autoSync: true,
      channelAlerts: false,
      auditMetadata: false,
      targetWorkspace: "CoreOps Wiki",
    },
  },
  {
    id: "app-google-drive",
    name: "Google Drive",
    category: "Storage",
    description:
      "Attach Drive files to tickets and keep sharing in step.",
    connected: true,
    icon: "google-drive",
    permissions: [
      "Pick and attach Docs, Sheets, and PDFs from Drive",
      "Keep workspace viewing permissions aligned",
      "Index file titles for CoreOps Quick Search",
    ],
    config: {
      autoSync: true,
      channelAlerts: false,
      auditMetadata: true,
      targetWorkspace: "CoreOps Shared Drive",
    },
  },
  {
    id: "app-dropbox",
    name: "Dropbox",
    category: "Storage",
    description:
      "Attach Dropbox files and back up workspace exports.",
    connected: false,
    icon: "dropbox",
    permissions: [
      "Attach shared Dropbox folders and assets to tickets",
      "Archive scheduled CSV and PDF exports automatically",
      "Read team folder structure",
    ],
    config: {
      autoSync: false,
      channelAlerts: false,
      auditMetadata: true,
      targetWorkspace: "/CoreOps-Exports",
    },
  },
  {
    id: "app-okta",
    name: "Okta",
    category: "Security",
    description:
      "Single sign-on and automatic provisioning for every member.",
    connected: true,
    icon: "okta",
    permissions: [
      "Authenticate CoreOps members via SAML 2.0 SSO",
      "Provision and deprovision seats automatically via SCIM",
      "Sync security groups to workspace roles",
    ],
    config: {
      autoSync: true,
      channelAlerts: true,
      auditMetadata: true,
      targetWorkspace: "coreops.okta.com",
    },
  },
  {
    id: "app-auth0",
    name: "Auth0",
    category: "Security",
    description:
      "Sign members in through your Auth0 tenant.",
    connected: false,
    icon: "auth0",
    permissions: [
      "Enable OpenID Connect authentication for workspace users",
      "Enforce MFA policies configured in Auth0",
      "Stream sign-in audit events to CoreOps",
    ],
    config: {
      autoSync: true,
      channelAlerts: false,
      auditMetadata: true,
      targetWorkspace: "coreops.eu.auth0.com",
    },
  },
];

export const INITIAL_API_KEYS: ApiKeyRecord[] = [
  {
    id: "key-1",
    name: "Production",
    expiry: "Never expires",
    keyMask: "core_live_••••4f2a",
    fullPreview: "core_live_98d21e77c041a8e4f2a",
    environment: "live",
    scopes: ["Read", "Write"],
    created: "12 Aug 2026",
    createdSort: 20260812,
    lastUsed: "2 minutes ago",
  },
  {
    id: "key-2",
    name: "CI pipeline",
    expiry: "Expires 3 Mar 2027",
    keyMask: "core_live_••••9c1e",
    fullPreview: "core_live_52f84a10b387e6d9c1e",
    environment: "live",
    scopes: ["Read", "Webhooks"],
    created: "3 Sep 2026",
    createdSort: 20260903,
    lastUsed: "1 hour ago",
  },
  {
    id: "key-3",
    name: "Finance export",
    expiry: "Expires 28 Sep 2027",
    keyMask: "core_live_••••71b0",
    fullPreview: "core_live_44c91f83a220b1f71b0",
    environment: "live",
    scopes: ["Read", "Billing"],
    created: "28 Sep 2026",
    createdSort: 20260928,
    lastUsed: "Yesterday",
  },
  {
    id: "key-4",
    name: "Staging",
    expiry: "Expires 21 Jan 2027",
    keyMask: "core_test_••••d82c",
    fullPreview: "core_test_70a31c95f104e2ad82c",
    environment: "test",
    scopes: ["Read", "Write", "Members", "Webhooks"],
    created: "21 Oct 2026",
    createdSort: 20261021,
    lastUsed: "Never used",
  },
];

export const INITIAL_WEBHOOKS: WebhookRecord[] = [
  {
    id: "wh-1",
    url: "https://api.coreops.app/hooks/events",
    eventTypes: [...ALL_WEBHOOK_EVENTS],
    status: "Healthy",
    lastDeliveryTime: "2 minutes ago",
    lastDeliveryDetail: "200 OK",
  },
  {
    id: "wh-2",
    url: "https://ingest.coreops-analytics.io/v1/events",
    eventTypes: [
      "ticket.created",
      "ticket.updated",
      "invoice.paid",
      "report.filed",
    ],
    status: "Failing",
    lastDeliveryTime: "14 minutes ago",
    lastDeliveryDetail: "502, retrying in 4 min",
  },
  {
    id: "wh-3",
    url: "https://ops.coreops.dev/alerts/billing",
    eventTypes: ["invoice.paid", "invoice.failed"],
    status: "Healthy",
    lastDeliveryTime: "1 hour ago",
    lastDeliveryDetail: "200 OK",
  },
];
