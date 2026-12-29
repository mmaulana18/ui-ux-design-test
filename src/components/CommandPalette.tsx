"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Home,
  Megaphone,
  Wallet,
  FileHeart,
  CreditCard,
  MessageSquare,
  Blocks,
  KeyRound,
  ArrowRight,
  Plus,
  Compass,
  UserRound,
  Users,
  Receipt,
  FileText,
  Layers,
  HeartPulse,
} from "lucide-react";
import type { AppRoute } from "@/components/AppShell";
import type { CustomerRecord } from "@/data/homeData";
import { formatDotPrice } from "@/data/homeData";
import type { Campaign } from "@/data/marketingData";
import type { TransactionRecord } from "@/data/financeData";
import { formatTxAmount } from "@/data/financeData";
import type { PatientRecord } from "@/data/medicalData";
import type { InvoiceRecord } from "@/data/billingData";
import { formatEuro } from "@/data/billingData";
import type { ChatThread } from "@/data/chatData";
import type { ApiKeyRecord, IntegrationApp } from "@/data/integrationsData";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  customers: CustomerRecord[];
  campaigns: Campaign[];
  transactions: TransactionRecord[];
  patients: PatientRecord[];
  invoices: InvoiceRecord[];
  chatThreads: ChatThread[];
  apps: IntegrationApp[];
  apiKeys: ApiKeyRecord[];
  onNavigate: (route: AppRoute) => void;
  onSelectCustomer: (customer: CustomerRecord) => void;
  onSelectCampaign: (campaign: Campaign) => void;
  onSelectTransaction: (transaction: TransactionRecord) => void;
  onSelectPatient: (patient: PatientRecord) => void;
  onSelectInvoice: (invoice: InvoiceRecord) => void;
  onSelectChatThread: (thread: ChatThread) => void;
  onSelectApp: (app: IntegrationApp) => void;
  onSelectApiKey: (key: ApiKeyRecord) => void;
  onNewTicket: () => void;
  onNewCampaign: () => void;
  onNewTransaction: () => void;
  onNewReport: () => void;
  onBuyCredits: () => void;
  onCreateApiKey: () => void;
  onNewMessage: () => void;
}

export function CommandPalette({
  open,
  onClose,
  customers,
  campaigns,
  transactions,
  patients,
  invoices,
  chatThreads,
  apps,
  apiKeys,
  onNavigate,
  onSelectCustomer,
  onSelectCampaign,
  onSelectTransaction,
  onSelectPatient,
  onSelectInvoice,
  onSelectChatThread,
  onSelectApp,
  onSelectApiKey,
  onNewTicket,
  onNewCampaign,
  onNewTransaction,
  onNewReport,
  onBuyCredits,
  onCreateApiKey,
  onNewMessage,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: {
      id: string;
      group:
        | "Navigation"
        | "Actions"
        | "Apps"
        | "API Keys"
        | "Chat Threads"
        | "Invoices"
        | "Customers"
        | "Campaigns"
        | "Transactions"
        | "Patients";
      label: string;
      meta: string;
      run: () => void;
    }[] = [];

    if (!q || "home workspace overview revenue customers".includes(q)) {
      items.push({
        id: "nav-home",
        group: "Navigation",
        label: "Go to Home Dashboard",
        meta: "/home",
        run: () => {
          onNavigate("/home");
          onClose();
        },
      });
    }

    if (!q || "marketing dashboard analytics campaigns".includes(q)) {
      items.push({
        id: "nav-marketing",
        group: "Navigation",
        label: "Go to Marketing Dashboard",
        meta: "/marketing",
        run: () => {
          onNavigate("/marketing");
          onClose();
        },
      });
    }

    if (!q || "finance treasury cash flow portfolio transactions".includes(q)) {
      items.push({
        id: "nav-finance",
        group: "Navigation",
        label: "Go to Finance Dashboard",
        meta: "/finance",
        run: () => {
          onNavigate("/finance");
          onClose();
        },
      });
    }

    if (!q || "medical report clinical patients health".includes(q)) {
      items.push({
        id: "nav-medical",
        group: "Navigation",
        label: "Go to Medical Report Dashboard",
        meta: "/medical-report",
        run: () => {
          onNavigate("/medical-report");
          onClose();
        },
      });
    }

    if (!q || "team billing settings plan credits invoices payment".includes(q)) {
      items.push({
        id: "nav-billing",
        group: "Navigation",
        label: "Go to Team Billing & Settings",
        meta: "/team/billing",
        run: () => {
          onNavigate("/team/billing");
          onClose();
        },
      });
    }

    if (!q || "team integrations apps api keys webhooks slack github okta".includes(q)) {
      items.push({
        id: "nav-integrations",
        group: "Navigation",
        label: "Go to Team Integrations",
        meta: "/team/integrations",
        run: () => {
          onNavigate("/team/integrations");
          onClose();
        },
      });
    }

    if (!q || "chat messages direct channels livia saris".includes(q)) {
      items.push({
        id: "nav-chat",
        group: "Navigation",
        label: "Go to Team Messages & Chat",
        meta: "/chat",
        run: () => {
          onNavigate("/chat");
          onClose();
        },
      });
    }

    if (!q || "nftr treasury finance cash flow macos ios comparison".includes(q)) {
      items.push({
        id: "nav-nftr-treasury",
        group: "Navigation",
        label: "Go to NFTR Treasury (Dual-Platform Comparison)",
        meta: "/nftr/treasury",
        run: () => {
          onNavigate("/nftr/treasury");
          onClose();
        },
      });
    }

    if (!q || "nftr clinical ops medical vitals payout modal macos ios comparison".includes(q)) {
      items.push({
        id: "nav-nftr-clinical",
        group: "Navigation",
        label: "Go to NFTR Clinical Ops (Dual-Platform Comparison)",
        meta: "/nftr/clinical",
        run: () => {
          onNavigate("/nftr/clinical");
          onClose();
        },
      });
    }

    if (!q || "new message chat direct send invite".includes(q)) {
      items.push({
        id: "action-new-message",
        group: "Actions",
        label: "Start a new message",
        meta: "Chat",
        run: () => {
          onClose();
          onNewMessage();
        },
      });
    }

    if (!q || "create api key token integrations core_live".includes(q)) {
      items.push({
        id: "action-create-api-key",
        group: "Actions",
        label: "Create API key",
        meta: "Team Integrations",
        run: () => {
          onClose();
          onCreateApiKey();
        },
      });
    }

    if (!q || "buy credits top up billing ai credits".includes(q)) {
      items.push({
        id: "action-buy-credits",
        group: "Actions",
        label: "Buy AI credit pack",
        meta: "Team Billing",
        run: () => {
          onClose();
          onBuyCredits();
        },
      });
    }

    if (!q || "create ticket customer order add home".includes(q)) {
      items.push({
        id: "action-new-ticket",
        group: "Actions",
        label: "Create ticket / customer order",
        meta: "Home",
        run: () => {
          onClose();
          onNewTicket();
        },
      });
    }

    if (!q || "new campaign create add marketing".includes(q)) {
      items.push({
        id: "action-new-campaign",
        group: "Actions",
        label: "Create new campaign",
        meta: "Marketing",
        run: () => {
          onClose();
          onNewCampaign();
        },
      });
    }

    if (!q || "add transaction expense income finance".includes(q)) {
      items.push({
        id: "action-new-transaction",
        group: "Actions",
        label: "Add financial transaction",
        meta: "Finance",
        run: () => {
          onClose();
          onNewTransaction();
        },
      });
    }

    if (!q || "file report new patient clinical add".includes(q)) {
      items.push({
        id: "action-new-report",
        group: "Actions",
        label: "File a medical report",
        meta: "Medical Report",
        run: () => {
          onClose();
          onNewReport();
        },
      });
    }

    apps
      .filter(
        (a) =>
          !q ||
          a.name.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q)
      )
      .slice(0, q ? 5 : 3)
      .forEach((a) => {
        items.push({
          id: a.id,
          group: "Apps",
          label: a.name,
          meta: `${a.category} · ${a.connected ? "Connected" : "Available"}`,
          run: () => {
            onSelectApp(a);
            onClose();
          },
        });
      });

    apiKeys
      .filter(
        (k) =>
          !q ||
          k.name.toLowerCase().includes(q) ||
          k.keyMask.toLowerCase().includes(q) ||
          k.scopes.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, q ? 4 : 2)
      .forEach((k) => {
        items.push({
          id: k.id,
          group: "API Keys",
          label: k.name,
          meta: `${k.keyMask} · ${k.scopes.join(", ")}`,
          run: () => {
            onSelectApiKey(k);
            onClose();
          },
        });
      });

    chatThreads
      .filter(
        (t) =>
          !q ||
          t.name.toLowerCase().includes(q) ||
          t.role.toLowerCase().includes(q) ||
          t.preview.toLowerCase().includes(q)
      )
      .slice(0, q ? 5 : 3)
      .forEach((t) => {
        items.push({
          id: t.id,
          group: "Chat Threads",
          label: t.name,
          meta: `${t.role} · ${t.lastTime}`,
          run: () => {
            onSelectChatThread(t);
            onClose();
          },
        });
      });

    invoices
      .filter(
        (inv) =>
          !q ||
          inv.invoiceNumber.toLowerCase().includes(q) ||
          inv.description.toLowerCase().includes(q) ||
          inv.status.toLowerCase().includes(q)
      )
      .slice(0, q ? 4 : 2)
      .forEach((inv) => {
        items.push({
          id: inv.id,
          group: "Invoices",
          label: inv.invoiceNumber,
          meta: `${inv.description} · ${inv.status} · ${formatEuro(inv.amount)}`,
          run: () => {
            onSelectInvoice(inv);
            onClose();
          },
        });
      });

    customers
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.purchase.toLowerCase().includes(q) ||
          c.status.toLowerCase().includes(q)
      )
      .slice(0, q ? 4 : 2)
      .forEach((c) => {
        items.push({
          id: c.id,
          group: "Customers",
          label: c.name,
          meta: `${c.purchase} · ${c.status} · ${formatDotPrice(c.price)}`,
          run: () => {
            onSelectCustomer(c);
            onClose();
          },
        });
      });

    campaigns
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.channel.toLowerCase().includes(q) ||
          c.objective.toLowerCase().includes(q)
      )
      .slice(0, q ? 4 : 2)
      .forEach((c) => {
        items.push({
          id: c.id,
          group: "Campaigns",
          label: c.name,
          meta: `${c.channel} · ${c.delivery} · $${c.spend.toLocaleString()}`,
          run: () => {
            onSelectCampaign(c);
            onClose();
          },
        });
      });

    transactions
      .filter(
        (t) =>
          !q ||
          t.name.toLowerCase().includes(q) ||
          t.account.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      )
      .slice(0, q ? 4 : 2)
      .forEach((t) => {
        items.push({
          id: t.id,
          group: "Transactions",
          label: t.name,
          meta: `${t.account} · ${t.category} · ${formatTxAmount(t.amount)}`,
          run: () => {
            onSelectTransaction(t);
            onClose();
          },
        });
      });

    patients
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.status.toLowerCase().includes(q) ||
          p.conditions.some((cond) => cond.toLowerCase().includes(q))
      )
      .slice(0, q ? 4 : 2)
      .forEach((p) => {
        items.push({
          id: p.id,
          group: "Patients",
          label: p.name,
          meta: `${p.admission} · ${p.status} · ${p.conditions.join(", ")}`,
          run: () => {
            onSelectPatient(p);
            onClose();
          },
        });
      });

    return items;
  }, [
    query,
    customers,
    campaigns,
    transactions,
    patients,
    invoices,
    chatThreads,
    apps,
    apiKeys,
    onClose,
    onNavigate,
    onNewTicket,
    onNewCampaign,
    onNewTransaction,
    onNewReport,
    onBuyCredits,
    onCreateApiKey,
    onNewMessage,
    onSelectCustomer,
    onSelectCampaign,
    onSelectTransaction,
    onSelectPatient,
    onSelectInvoice,
    onSelectChatThread,
    onSelectApp,
    onSelectApiKey,
  ]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) =>
          results.length ? (i - 1 + results.length) % results.length : 0
        );
      } else if (e.key === "Enter" && results[activeIdx]) {
        e.preventDefault();
        results[activeIdx].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
    >
      <div
        className="animate-backdrop fixed inset-0 backdrop-blur-[3px]"
        style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
        onClick={onClose}
      />
      <div
        className="animate-scale-in relative z-10 w-full max-w-[580px] overflow-hidden"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
          boxShadow: "var(--shadow-modal)",
        }}
      >
        <div
          className="flex items-center gap-2.5 px-3.5"
          style={{
            height: "46px",
            borderBottom: "1px solid var(--semantic-border-subtle)",
          }}
        >
          <Search size={16} style={{ color: "var(--semantic-text-muted)" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search 9 pages, NFTR templates, apps, API keys, invoices, or patients..."
            className="w-full bg-transparent outline-none"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "14px",
            }}
          />
          <kbd
            className="shrink-0 px-1.5 py-0.5 text-[11px]"
            style={{
              backgroundColor: "var(--semantic-surface-control)",
              color: "var(--semantic-text-secondary)",
              borderRadius: "var(--primitive-radius-control)",
            }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-[430px] overflow-y-auto p-1.5">
          {results.length === 0 ? (
            <div
              className="py-8 text-center"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              No matching pages, chat threads, invoices, customers, campaigns,
              transactions, or patients found.
            </div>
          ) : (
            results.map((item, idx) => {
              const selected = idx === activeIdx;
              const prevGroup = idx > 0 ? results[idx - 1].group : null;
              const showGroupHeader = item.group !== prevGroup;

              return (
                <div key={item.id}>
                  {showGroupHeader && (
                    <div
                      className="px-2.5 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.05em]"
                      style={{ color: "var(--semantic-text-muted)" }}
                    >
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={item.run}
                    className="tactile-btn flex w-full items-center justify-between gap-3 px-2.5 py-2 text-left cursor-pointer"
                    style={{
                      borderRadius: "var(--primitive-radius-control)",
                      backgroundColor: selected
                        ? "var(--semantic-surface-control)"
                        : "transparent",
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.group === "Actions" ? (
                        <Plus
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.group === "Apps" ? (
                        <Blocks
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.group === "API Keys" ? (
                        <KeyRound
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.group === "Chat Threads" ? (
                        <MessageSquare
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.group === "Invoices" ? (
                        <FileText
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.group === "Customers" ? (
                        <Users
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.group === "Campaigns" ? (
                        <Megaphone
                          size={14}
                          style={{ color: "var(--semantic-text-secondary)" }}
                        />
                      ) : item.group === "Transactions" ? (
                        <Receipt
                          size={14}
                          style={{ color: "var(--primitive-color-teal-dark-1)" }}
                        />
                      ) : item.group === "Patients" ? (
                        <UserRound
                          size={14}
                          style={{ color: "var(--primitive-color-teal-dark-1)" }}
                        />
                      ) : item.id === "nav-home" ? (
                        <Home
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.id === "nav-finance" ? (
                        <Wallet
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.id === "nav-medical" ? (
                        <FileHeart
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.id === "nav-billing" ? (
                        <CreditCard
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.id === "nav-integrations" ? (
                        <Blocks
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.id === "nav-chat" ? (
                        <MessageSquare
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.id === "nav-nftr-treasury" ? (
                        <Layers
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : item.id === "nav-nftr-clinical" ? (
                        <HeartPulse
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      ) : (
                        <Compass
                          size={14}
                          style={{ color: "var(--semantic-brand-primary)" }}
                        />
                      )}
                      <span
                        className="truncate font-medium"
                        style={{ color: "var(--semantic-text-strong)" }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="max-w-[230px] truncate"
                        style={{
                          color: "var(--semantic-text-secondary)",
                          fontSize: "11px",
                        }}
                      >
                        {item.meta}
                      </span>
                      {selected && (
                        <ArrowRight
                          size={13}
                          style={{ color: "var(--semantic-text-muted)" }}
                        />
                      )}
                    </div>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
