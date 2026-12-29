"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { CommandPalette } from "@/components/CommandPalette";
import { ToastContainer, type ToastItem } from "@/components/ToastContainer";
import { INITIAL_CUSTOMERS } from "@/data/homeData";
import { INITIAL_CAMPAIGNS } from "@/data/marketingData";
import { INITIAL_TRANSACTIONS } from "@/data/financeData";
import { INITIAL_PATIENTS } from "@/data/medicalData";
import { INITIAL_INVOICES } from "@/data/billingData";
import { INITIAL_API_KEYS, INITIAL_APPS } from "@/data/integrationsData";
import {
  INITIAL_CHAT_THREADS,
  type ChatSidebarFilter,
} from "@/data/chatData";

export type AppRoute =
  | "/home"
  | "/marketing"
  | "/finance"
  | "/medical-report"
  | "/team/billing"
  | "/team/integrations"
  | "/chat"
  | "/nftr/treasury"
  | "/nftr/clinical";

interface AppShellContextValue {
  pushToast: (
    message: string,
    opts?: { tone?: "success" | "info"; onUndo?: () => void }
  ) => void;
  openMobileMenu: () => void;
  openCommandPalette: () => void;
  pendingSearch: { route: AppRoute; query: string } | null;
  consumePendingSearch: () => void;
  registerNewAction: (route: AppRoute, handler: () => void) => () => void;
  chatFilter: ChatSidebarFilter;
  setChatFilter: (filter: ChatSidebarFilter) => void;
}

const AppShellContext = createContext<AppShellContextValue | null>(null);

export function useAppShell(): AppShellContextValue {
  const ctx = useContext(AppShellContext);
  if (!ctx) {
    throw new Error("useAppShell must be used inside AppShell");
  }
  return ctx;
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [chatFilter, setChatFilter] = useState<ChatSidebarFilter>("all");
  const [pendingSearch, setPendingSearch] = useState<{
    route: AppRoute;
    query: string;
  } | null>(null);

  const actionHandlersRef = useRef<Partial<Record<AppRoute, () => void>>>({});

  const pushToast = useCallback(
    (
      message: string,
      opts?: { tone?: "success" | "info"; onUndo?: () => void }
    ) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, ...opts }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4800);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const registerNewAction = useCallback(
    (route: AppRoute, handler: () => void) => {
      actionHandlersRef.current[route] = handler;
      return () => {
        if (actionHandlersRef.current[route] === handler) {
          delete actionHandlersRef.current[route];
        }
      };
    },
    []
  );

  // Global keyboard shortcuts: Cmd/Ctrl + K or Cmd/Ctrl + L
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        (e.key.toLowerCase() === "k" || e.key.toLowerCase() === "l")
      ) {
        e.preventDefault();
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const triggerRouteNewAction = (route: AppRoute) => {
    if (pathname === route && actionHandlersRef.current[route]) {
      actionHandlersRef.current[route]?.();
    } else {
      router.push(route);
      setTimeout(() => {
        actionHandlersRef.current[route]?.();
      }, 280);
    }
  };

  return (
    <AppShellContext.Provider
      value={{
        pushToast,
        openMobileMenu: () => setMobileMenuOpen(true),
        openCommandPalette: () => setCmdOpen(true),
        pendingSearch,
        consumePendingSearch: () => setPendingSearch(null),
        registerNewAction,
        chatFilter,
        setChatFilter,
      }}
    >
      <div
        className="flex min-h-screen w-full"
        style={{ backgroundColor: "var(--semantic-surface-canvas)" }}
      >
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onOpenSearch={() => setCmdOpen(true)}
          chatFilter={chatFilter}
          onSelectChatFilter={(f) => {
            setChatFilter(f);
            if (!pathname.startsWith("/chat")) {
              router.push("/chat");
            }
          }}
          onPreviewSection={(label) =>
            pushToast(
              `${label} preview — live modules: Home, Marketing, Finance, Medical Report, Chat, Team Billing & Team Integrations`,
              { tone: "info" }
            )
          }
        />

        <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4">
            {children}
          </div>
        </main>
      </div>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        customers={INITIAL_CUSTOMERS}
        campaigns={INITIAL_CAMPAIGNS}
        transactions={INITIAL_TRANSACTIONS}
        patients={INITIAL_PATIENTS}
        invoices={INITIAL_INVOICES}
        chatThreads={INITIAL_CHAT_THREADS}
        apps={INITIAL_APPS}
        apiKeys={INITIAL_API_KEYS}
        onNavigate={(route) => router.push(route)}
        onSelectCustomer={(cust) => {
          setPendingSearch({ route: "/home", query: cust.name });
          if (pathname !== "/home") router.push("/home");
        }}
        onSelectCampaign={(cmp) => {
          setPendingSearch({ route: "/marketing", query: cmp.name });
          if (pathname !== "/marketing") router.push("/marketing");
        }}
        onSelectTransaction={(tx) => {
          setPendingSearch({ route: "/finance", query: tx.name });
          if (pathname !== "/finance") router.push("/finance");
        }}
        onSelectPatient={(pat) => {
          setPendingSearch({ route: "/medical-report", query: pat.name });
          if (pathname !== "/medical-report") router.push("/medical-report");
        }}
        onSelectInvoice={(inv) => {
          setPendingSearch({ route: "/team/billing", query: inv.invoiceNumber });
          if (pathname !== "/team/billing") router.push("/team/billing");
        }}
        onSelectChatThread={(thread) => {
          setChatFilter("all");
          setPendingSearch({ route: "/chat", query: thread.name });
          if (pathname !== "/chat") router.push("/chat");
        }}
        onSelectApp={(app) => {
          setPendingSearch({ route: "/team/integrations", query: app.name });
          if (pathname !== "/team/integrations") router.push("/team/integrations");
        }}
        onSelectApiKey={(key) => {
          setPendingSearch({ route: "/team/integrations", query: key.name });
          if (pathname !== "/team/integrations") router.push("/team/integrations");
        }}
        onNewTicket={() => triggerRouteNewAction("/home")}
        onNewCampaign={() => triggerRouteNewAction("/marketing")}
        onNewTransaction={() => triggerRouteNewAction("/finance")}
        onNewReport={() => triggerRouteNewAction("/medical-report")}
        onBuyCredits={() => triggerRouteNewAction("/team/billing")}
        onCreateApiKey={() => triggerRouteNewAction("/team/integrations")}
        onNewMessage={() => triggerRouteNewAction("/chat")}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </AppShellContext.Provider>
  );
}
