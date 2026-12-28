"use client";

import { useEffect, useState } from "react";
import { useAppShell } from "@/components/AppShell";
import { IntegrationsTopbar } from "@/components/integrations/IntegrationsTopbar";
import { AppsGridSection } from "@/components/integrations/AppsGridSection";
import { ApiKeysSection } from "@/components/integrations/ApiKeysSection";
import { WebhooksSection } from "@/components/integrations/WebhooksSection";
import { SettingsPlaceholderTab } from "@/components/billing/SettingsPlaceholderTab";
import type { SettingsTab } from "@/data/billingData";
import {
  INITIAL_API_KEYS,
  INITIAL_APPS,
  INITIAL_WEBHOOKS,
  type ApiKeyRecord,
  type IntegrationApp,
  type WebhookRecord,
} from "@/data/integrationsData";

export default function TeamIntegrationsPage() {
  const {
    pushToast,
    openMobileMenu,
    pendingSearch,
    consumePendingSearch,
    registerNewAction,
  } = useAppShell();

  const [activeTab, setActiveTab] = useState<SettingsTab>("Integrations");
  const [apps, setApps] = useState<IntegrationApp[]>(INITIAL_APPS);
  const [appSearch, setAppSearch] = useState("");
  const [apiKeys, setApiKeys] = useState<ApiKeyRecord[]>(INITIAL_API_KEYS);
  const [createKeyOpen, setCreateKeyOpen] = useState(false);
  const [webhooks, setWebhooks] = useState<WebhookRecord[]>(INITIAL_WEBHOOKS);
  const [retryingWebhookId, setRetryingWebhookId] = useState<string | null>(
    null
  );

  // Consume search query from Global Command Palette (Apps / API Keys)
  useEffect(() => {
    if (pendingSearch && pendingSearch.route === "/team/integrations") {
      setActiveTab("Integrations");
      const q = pendingSearch.query;
      const matchesApp = INITIAL_APPS.some((a) =>
        a.name.toLowerCase().includes(q.toLowerCase())
      );
      if (matchesApp) {
        setAppSearch(q);
      } else {
        setAppSearch("");
        pushToast(`Located "${q}" in Team Integrations`, { tone: "info" });
      }
      consumePendingSearch();
    }
  }, [pendingSearch, consumePendingSearch, pushToast]);

  // Register global Cmd+K action for /team/integrations -> Create API key
  useEffect(() => {
    return registerNewAction("/team/integrations", () => {
      setActiveTab("Integrations");
      setCreateKeyOpen(true);
    });
  }, [registerNewAction]);

  const copyToClipboard = (text: string, successMessage: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    pushToast(successMessage, { tone: "success" });
  };

  const handleConnectApp = (appId: string) => {
    const target = apps.find((a) => a.id === appId);
    setApps((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, connected: true } : a))
    );
    if (target) {
      pushToast(`${target.name} connected to CoreOps`, { tone: "success" });
    }
  };

  const handleUpdateAppConfig = (
    appId: string,
    config: IntegrationApp["config"]
  ) => {
    const target = apps.find((a) => a.id === appId);
    setApps((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, config } : a))
    );
    if (target) {
      pushToast(`Saved ${target.name} integration settings`, {
        tone: "success",
      });
    }
  };

  const handleDisconnectApp = (app: IntegrationApp) => {
    setApps((prev) =>
      prev.map((a) => (a.id === app.id ? { ...a, connected: false } : a))
    );
    pushToast(`Disconnected ${app.name} from CoreOps`, {
      tone: "info",
      onUndo: () => {
        setApps((prev) =>
          prev.map((a) => (a.id === app.id ? { ...a, connected: true } : a))
        );
        pushToast(`Reconnected ${app.name}`, { tone: "success" });
      },
    });
  };

  const handleSyncApp = (app: IntegrationApp) => {
    pushToast(`Synced ${app.name} (${app.config.targetWorkspace})`, {
      tone: "success",
    });
  };

  const handleCreateKey = (created: ApiKeyRecord) => {
    setApiKeys((prev) => [created, ...prev]);
    pushToast(`Created API key "${created.name}" (${created.keyMask})`, {
      tone: "success",
    });
  };

  const handleRevokeKey = (key: ApiKeyRecord) => {
    const previous = apiKeys;
    setApiKeys((prev) => prev.filter((k) => k.id !== key.id));
    pushToast(`Revoked API key "${key.name}"`, {
      tone: "info",
      onUndo: () => {
        setApiKeys(previous);
        pushToast(`Restored API key "${key.name}"`, { tone: "success" });
      },
    });
  };

  const handleAddWebhook = (webhook: WebhookRecord) => {
    setWebhooks((prev) => [webhook, ...prev]);
    pushToast(`Added webhook endpoint (${webhook.eventTypes.length} events)`, {
      tone: "success",
    });
  };

  const handleRetryWebhook = (webhook: WebhookRecord) => {
    if (retryingWebhookId) return;
    setRetryingWebhookId(webhook.id);
    setTimeout(() => {
      setWebhooks((prev) =>
        prev.map((item) =>
          item.id === webhook.id
            ? {
                ...item,
                status: "Healthy",
                lastDeliveryTime: "Just now",
                lastDeliveryDetail: "200 OK",
              }
            : item
        )
      );
      setRetryingWebhookId(null);
      pushToast(`Webhook delivery succeeded (200 OK) for ${webhook.url}`, {
        tone: "success",
      });
    }, 650);
  };

  const handleDeleteWebhook = (webhook: WebhookRecord) => {
    const previous = webhooks;
    setWebhooks((prev) => prev.filter((w) => w.id !== webhook.id));
    pushToast(`Deleted webhook ${webhook.url}`, {
      tone: "info",
      onUndo: () => {
        setWebhooks(previous);
        pushToast(`Restored webhook ${webhook.url}`, { tone: "success" });
      },
    });
  };

  return (
    <div className="flex flex-col gap-6 pb-8">
      <IntegrationsTopbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenMobileMenu={openMobileMenu}
      />

      {activeTab !== "Integrations" && activeTab !== "Billing" ? (
        <SettingsPlaceholderTab
          tab={activeTab}
          onReturnToBilling={() => setActiveTab("Integrations")}
          returnLabel="Back to Integrations"
          onAction={(msg) => pushToast(msg, { tone: "info" })}
        />
      ) : (
        <>
          <AppsGridSection
            apps={apps}
            searchQuery={appSearch}
            onSearchChange={setAppSearch}
            onConnectApp={handleConnectApp}
            onUpdateAppConfig={handleUpdateAppConfig}
            onDisconnectApp={handleDisconnectApp}
            onSyncApp={handleSyncApp}
          />

          <ApiKeysSection
            apiKeys={apiKeys}
            createOpen={createKeyOpen}
            onOpenCreate={() => setCreateKeyOpen(true)}
            onCloseCreate={() => setCreateKeyOpen(false)}
            onCreateKey={handleCreateKey}
            onCopyKey={(key) =>
              copyToClipboard(
                key.fullPreview,
                `Copied ${key.name} key (${key.keyMask})`
              )
            }
            onRevokeKey={handleRevokeKey}
          />

          <WebhooksSection
            webhooks={webhooks}
            retryingId={retryingWebhookId}
            onAddWebhook={handleAddWebhook}
            onRetryWebhook={handleRetryWebhook}
            onCopyUrl={(wh) =>
              copyToClipboard(wh.url, `Copied webhook URL: ${wh.url}`)
            }
            onDeleteWebhook={handleDeleteWebhook}
          />
        </>
      )}
    </div>
  );
}
