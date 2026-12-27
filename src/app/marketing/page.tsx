"use client";

import { useEffect, useRef, useState } from "react";
import {
  INITIAL_CAMPAIGNS,
  KPI_DATA_BY_TIMEFRAME,
  type Campaign,
  type CampaignObjective,
  type ChannelType,
  type DeliveryStatus,
  type TimeframeKey,
} from "@/data/marketingData";
import { useAppShell } from "@/components/AppShell";
import { Topbar } from "@/components/Topbar";
import { KpiRow } from "@/components/KpiRow";
import { AcquisitionFunnelCard } from "@/components/AcquisitionFunnelCard";
import { SpendByChannelCard } from "@/components/SpendByChannelCard";
import { ChannelTabsCard } from "@/components/ChannelTabsCard";
import { AdSpendRoasCard } from "@/components/AdSpendRoasCard";
import { VisitorsCard } from "@/components/VisitorsCard";
import { CampaignsTable } from "@/components/CampaignsTable";
import { CampaignModal } from "@/components/CampaignModal";

function formatToday(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function MarketingDashboardPage() {
  const {
    pushToast,
    openMobileMenu,
    pendingSearch,
    consumePendingSearch,
    registerNewAction,
  } = useAppShell();

  const [timeframe, setTimeframe] = useState<TimeframeKey>("Last 30 days");
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [searchQuery, setSearchQuery] = useState("");
  const [channelFilter, setChannelFilter] = useState("all");
  const [objectiveFilter, setObjectiveFilter] = useState("all");
  const [spendFilter, setSpendFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);

  const tableSearchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return registerNewAction("/marketing", () => {
      setEditingCampaign(null);
      setModalOpen(true);
    });
  }, [registerNewAction]);

  useEffect(() => {
    if (pendingSearch && pendingSearch.route === "/marketing") {
      setSearchQuery(pendingSearch.query);
      consumePendingSearch();
      setTimeout(() => {
        tableSearchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        tableSearchRef.current?.focus();
      }, 80);
    }
  }, [pendingSearch, consumePendingSearch]);

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (channelFilter !== "all" ? 1 : 0) +
    (objectiveFilter !== "all" ? 1 : 0) +
    (spendFilter !== "all" ? 1 : 0);

  const handleFocusFilters = () => {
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
    <>
      <Topbar
        activeSection="Marketing"
        onOpenMobileMenu={openMobileMenu}
        onOpenNewCampaign={() => {
          setEditingCampaign(null);
          setModalOpen(true);
        }}
        onFocusFilters={handleFocusFilters}
        activeFilterCount={activeFilterCount}
      />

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

      <CampaignModal
        open={modalOpen}
        editingCampaign={editingCampaign}
        onClose={() => {
          setModalOpen(false);
          setEditingCampaign(null);
        }}
        onSubmit={handleSaveCampaign}
      />
    </>
  );
}
