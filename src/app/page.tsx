"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  INITIAL_CAMPAIGNS,
  KPI_DATA_BY_TIMEFRAME,
  type Campaign,
  type CampaignObjective,
  type ChannelType,
  type DeliveryStatus,
  type TimeframeKey,
} from "@/data/marketingData";
import { Sidebar, type NavSection } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { KpiRow } from "@/components/KpiRow";
import { AcquisitionFunnelCard } from "@/components/AcquisitionFunnelCard";
import { SpendByChannelCard } from "@/components/SpendByChannelCard";
import { ChannelTabsCard } from "@/components/ChannelTabsCard";
import { AdSpendRoasCard } from "@/components/AdSpendRoasCard";
import { VisitorsCard } from "@/components/VisitorsCard";
import { CampaignsTable } from "@/components/CampaignsTable";
import { CommandPalette } from "@/components/CommandPalette";
import { CampaignModal } from "@/components/CampaignModal";
import { ToastContainer, type ToastItem } from "@/components/ToastContainer";

function formatToday(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function MarketingDashboardPage() {
  const [activeNav, setActiveNav] = useState<NavSection>("Marketing");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeframe, setTimeframe] = useState<TimeframeKey>("Last 30 days");

  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [searchQuery, setSearchQuery] = useState("");
  const [channelFilter, setChannelFilter] = useState("all");
  const [objectiveFilter, setObjectiveFilter] = useState("all");
  const [spendFilter, setSpendFilter] = useState("all");

  const [cmdOpen, setCmdOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const tableSearchRef = useRef<HTMLInputElement | null>(null);

  const pushToast = useCallback(
    (message: string, opts?: { tone?: "success" | "info"; onUndo?: () => void }) => {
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

  // Global keyboard shortcuts: Cmd/Ctrl + K or Cmd/Ctrl + L
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === "k" || e.key.toLowerCase() === "l")) {
        e.preventDefault();
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (channelFilter !== "all" ? 1 : 0) +
    (objectiveFilter !== "all" ? 1 : 0) +
    (spendFilter !== "all" ? 1 : 0);

  const handleFocusFilters = () => {
    setActiveNav("Marketing");
    setTimeout(() => {
      tableSearchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      tableSearchRef.current?.focus();
    }, 60);
  };

  const handleSaveCampaign = (data: {
    id?: string;
    name: string;
    channel: ChannelType;
    delivery: DeliveryStatus;
    objective: CampaignObjective;
    spend: number;
  }) => {
    if (data.id) {
      setCampaigns((prev) =>
        prev.map((c) =>
          c.id === data.id
            ? {
                ...c,
                name: data.name,
                channel: data.channel,
                delivery: data.delivery,
                objective: data.objective,
                spend: data.spend,
                lastUpdated: formatToday(),
              }
            : c
        )
      );
      pushToast(`Updated "${data.name}"`);
    } else {
      const created: Campaign = {
        id: `cmp-${Date.now()}`,
        name: data.name,
        channel: data.channel,
        delivery: data.delivery,
        objective: data.objective,
        spend: data.spend,
        lastUpdated: formatToday(),
        selected: false,
      };
      setCampaigns((prev) => [created, ...prev]);
      setActiveNav("Marketing");
      pushToast(`Created "${data.name}"`);
    }
  };

  const handleChangeDelivery = (id: string, nextStatus: DeliveryStatus) => {
    const target = campaigns.find((c) => c.id === id);
    if (!target || target.delivery === nextStatus) return;
    const prevStatus = target.delivery;
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, delivery: nextStatus } : c))
    );
    pushToast(`"${target.name}" set to ${nextStatus}`, {
      onUndo: () => {
        setCampaigns((prev) =>
          prev.map((c) => (c.id === id ? { ...c, delivery: prevStatus } : c))
        );
      },
    });
  };

  const handleDeleteCampaign = (campaign: Campaign) => {
    const snapshot = campaigns;
    setCampaigns((prev) => prev.filter((c) => c.id !== campaign.id));
    pushToast(`Deleted "${campaign.name}"`, {
      tone: "info",
      onUndo: () => setCampaigns(snapshot),
    });
  };

  const handleDuplicateCampaign = (campaign: Campaign) => {
    const copy: Campaign = {
      ...campaign,
      id: `cmp-${Date.now()}`,
      name: `${campaign.name} (Copy)`,
      delivery: "Draft",
      lastUpdated: formatToday(),
      selected: false,
    };
    setCampaigns((prev) => [copy, ...prev]);
    pushToast(`Duplicated "${campaign.name}"`);
  };

  const handleBulkDelivery = (ids: string[], status: DeliveryStatus) => {
    const snapshot = campaigns;
    setCampaigns((prev) =>
      prev.map((c) =>
        ids.includes(c.id) ? { ...c, delivery: status, selected: false } : c
      )
    );
    pushToast(`${ids.length} campaigns set to ${status}`, {
      onUndo: () => setCampaigns(snapshot),
    });
  };

  const handleBulkDelete = (ids: string[]) => {
    const snapshot = campaigns;
    setCampaigns((prev) => prev.filter((c) => !ids.includes(c.id)));
    pushToast(`Deleted ${ids.length} campaigns`, {
      tone: "info",
      onUndo: () => setCampaigns(snapshot),
    });
  };

  return (
    <div
      className="flex min-h-screen w-full"
      style={{ backgroundColor: "var(--semantic-surface-canvas)" }}
    >
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onOpenSearch={() => setCmdOpen(true)}
      />

      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4">
          <Topbar
            activeSection={activeNav}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenNewCampaign={() => {
              setEditingCampaign(null);
              setModalOpen(true);
            }}
            onFocusFilters={handleFocusFilters}
            activeFilterCount={activeFilterCount}
          />

          {activeNav === "Marketing" ? (
            <>
              {/* 4 KPI Cards */}
              <KpiRow items={KPI_DATA_BY_TIMEFRAME[timeframe]} />

              {/* Charts Row 1 (3 Columns) */}
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_320px]">
                <AcquisitionFunnelCard
                  timeframe={timeframe}
                  onChangeTimeframe={setTimeframe}
                />
                <SpendByChannelCard
                  timeframe={timeframe}
                  onChangeTimeframe={setTimeframe}
                />
                <ChannelTabsCard />
              </div>

              {/* Charts Row 2 (2 Columns) */}
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                <AdSpendRoasCard />
                <VisitorsCard />
              </div>

              {/* Campaigns Table */}
              <CampaignsTable
                campaigns={campaigns}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                channelFilter={channelFilter}
                onChannelFilterChange={setChannelFilter}
                objectiveFilter={objectiveFilter}
                onObjectiveFilterChange={setObjectiveFilter}
                spendFilter={spendFilter}
                onSpendFilterChange={setSpendFilter}
                searchInputRef={tableSearchRef}
                onToggleSelect={(id) =>
                  setCampaigns((prev) =>
                    prev.map((c) =>
                      c.id === id ? { ...c, selected: !c.selected } : c
                    )
                  )
                }
                onToggleSelectAll={(ids, checked) =>
                  setCampaigns((prev) =>
                    prev.map((c) =>
                      ids.includes(c.id) ? { ...c, selected: checked } : c
                    )
                  )
                }
                onClearSelection={() =>
                  setCampaigns((prev) => prev.map((c) => ({ ...c, selected: false })))
                }
                onChangeDelivery={handleChangeDelivery}
                onEditCampaign={(cmp) => {
                  setEditingCampaign(cmp);
                  setModalOpen(true);
                }}
                onDuplicateCampaign={handleDuplicateCampaign}
                onDeleteCampaign={handleDeleteCampaign}
                onBulkDelivery={handleBulkDelivery}
                onBulkDelete={handleBulkDelete}
              />
            </>
          ) : (
            <div
              className="surface-card animate-enter flex flex-col items-center justify-center gap-3 py-20 text-center"
            >
              <h2
                className="m-0 font-semibold"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-heading-small-size)",
                }}
              >
                {activeNav} workspace
              </h2>
              <p
                className="m-0 max-w-md"
                style={{ color: "var(--semantic-text-secondary)" }}
              >
                You are previewing the {activeNav} section of CoreOps. Return to the
                Marketing analytics view for live charts, funnel metrics, and campaign
                operations.
              </p>
              <button
                type="button"
                onClick={() => setActiveNav("Marketing")}
                className="tactile-btn mt-1 px-4 cursor-pointer hover:brightness-110"
                style={{
                  height: "var(--primitive-control-height-default)",
                  backgroundColor: "var(--semantic-brand-primary)",
                  color: "var(--semantic-text-inverse)",
                  borderRadius: "var(--primitive-radius-dialog)",
                  fontWeight: 600,
                }}
              >
                Back to Marketing
              </button>
            </div>
          )}
        </div>
      </main>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        campaigns={campaigns}
        onSelectCampaign={(cmp) => {
          setActiveNav("Marketing");
          setSearchQuery(cmp.name);
          handleFocusFilters();
        }}
        onSelectNav={(nav) => setActiveNav(nav)}
        onNewCampaign={() => {
          setEditingCampaign(null);
          setModalOpen(true);
        }}
      />

      <CampaignModal
        open={modalOpen}
        editingCampaign={editingCampaign}
        onClose={() => {
          setModalOpen(false);
          setEditingCampaign(null);
        }}
        onSubmit={handleSaveCampaign}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
