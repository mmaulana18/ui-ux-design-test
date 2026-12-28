"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  KeyRound,
  MoreHorizontal,
  Plus,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Trash2,
  X,
} from "lucide-react";
import {
  ALL_API_SCOPES,
  SCOPE_STYLE_MAP,
  type ApiKeyRecord,
  type ApiScope,
} from "@/data/integrationsData";

interface ApiKeysSectionProps {
  apiKeys: ApiKeyRecord[];
  highlightQuery?: string;
  createOpen: boolean;
  onOpenCreate: () => void;
  onCloseCreate: () => void;
  onCreateKey: (created: ApiKeyRecord) => void;
  onCopyKey: (key: ApiKeyRecord) => void;
  onRevokeKey: (key: ApiKeyRecord) => void;
}

type SortField = "name" | "created";

export function ApiKeysSection({
  apiKeys,
  highlightQuery,
  createOpen,
  onOpenCreate,
  onCloseCreate,
  onCreateKey,
  onCopyKey,
  onRevokeKey,
}: ApiKeysSectionProps) {
  const [sortField, setSortField] = useState<SortField>("created");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [menuKeyId, setMenuKeyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Create key modal state
  const [nameInput, setNameInput] = useState("");
  const [envInput, setEnvInput] = useState<"live" | "test">("live");
  const [expiryInput, setExpiryInput] = useState("Never expires");
  const [selectedScopes, setSelectedScopes] = useState<ApiScope[]>([
    "Read",
    "Write",
  ]);
  const [newlyCreatedKey, setNewlyCreatedKey] = useState<ApiKeyRecord | null>(
    null
  );
  const [copiedNew, setCopiedNew] = useState(false);

  useEffect(() => {
    if (!menuKeyId) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuKeyId(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuKeyId]);

  useEffect(() => {
    if (createOpen) {
      setNameInput("");
      setEnvInput("live");
      setExpiryInput("Never expires");
      setSelectedScopes(["Read", "Write"]);
      setNewlyCreatedKey(null);
      setCopiedNew(false);
    }
  }, [createOpen]);

  const sortedKeys = useMemo(() => {
    const q = (highlightQuery ?? "").trim().toLowerCase();
    const list = [...apiKeys];
    list.sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") {
        cmp = a.name.localeCompare(b.name);
      } else {
        cmp = a.createdSort - b.createdSort;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    if (!q) return list;
    const matching = list.filter(
      (k) =>
        k.name.toLowerCase().includes(q) ||
        k.keyMask.toLowerCase().includes(q) ||
        k.scopes.some((s) => s.toLowerCase().includes(q))
    );
    return matching.length > 0 ? matching : list;
  }, [apiKeys, sortField, sortDir, highlightQuery]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const toggleScope = (scope: ApiScope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const handleCopy = (item: ApiKeyRecord) => {
    onCopyKey(item);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1500);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim() || "Automation service";
    const suffix = Math.random().toString(16).slice(2, 6);
    const body = Math.random().toString(16).slice(2, 16);
    const prefix = envInput === "live" ? "core_live_" : "core_test_";
    const created: ApiKeyRecord = {
      id: `key-${Date.now()}`,
      name: trimmed,
      expiry: expiryInput,
      keyMask: `${prefix}••••${suffix}`,
      fullPreview: `${prefix}${body}${suffix}`,
      environment: envInput,
      scopes: selectedScopes,
      created: "29 Dec 2026",
      createdSort: 20261229,
      lastUsed: "Never used",
    };
    onCreateKey(created);
    setNewlyCreatedKey(created);
  };

  return (
    <section className="animate-enter stagger-2 flex flex-col gap-3">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2
            className="m-0"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "var(--typography-heading-xsmall-size)",
              lineHeight: "var(--typography-heading-xsmall-line-height)",
              fontWeight: "var(--typography-font-weight-semibold)",
            }}
          >
            API keys
          </h2>
          <p
            className="m-0"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-small-size)",
              lineHeight: "var(--typography-text-single-line-small-line-height)",
            }}
          >
            Keys act for CoreOps, so they keep working when the person who made
            them leaves.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreate}
          className="tactile-btn inline-flex items-center gap-1.5 px-3 cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
          style={{
            height: "var(--primitive-control-height-default)",
            backgroundColor: "var(--semantic-surface-canvas)",
            border: "1px solid var(--semantic-border-default)",
            borderRadius: "var(--primitive-radius-dialog)",
            color: "var(--semantic-text-control)",
            fontSize: "var(--typography-text-single-line-default-size)",
            fontWeight: "var(--typography-font-weight-medium)",
          }}
        >
          <Plus size={13} />
          <span>Create key</span>
        </button>
      </div>

      {/* API Keys Table Card */}
      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr
                style={{
                  backgroundColor: "var(--semantic-surface-subtle)",
                  borderBottom: "1px solid var(--semantic-border-default)",
                  height: "var(--primitive-control-height-lg)",
                }}
              >
                <th className="px-4 font-medium" style={{ fontSize: "11px", color: "var(--semantic-text-secondary)" }}>
                  <button
                    type="button"
                    onClick={() => toggleSort("name")}
                    className="inline-flex items-center gap-1 cursor-pointer hover:text-[var(--semantic-text-strong)]"
                  >
                    <span>Name</span>
                    {sortField === "name" && sortDir === "desc" ? (
                      <ChevronUp size={12} />
                    ) : (
                      <ChevronDown size={12} />
                    )}
                  </button>
                </th>
                <th
                  className="px-3 font-medium"
                  style={{ width: "190px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Key
                </th>
                <th
                  className="px-3 font-medium"
                  style={{ width: "260px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Scopes
                </th>
                <th
                  className="px-3 font-medium"
                  style={{ width: "128px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort("created")}
                    className="inline-flex items-center gap-1 cursor-pointer hover:text-[var(--semantic-text-strong)]"
                  >
                    <span>Created</span>
                    {sortField === "created" && sortDir === "desc" ? (
                      <ChevronUp size={12} />
                    ) : (
                      <ChevronDown size={12} />
                    )}
                  </button>
                </th>
                <th
                  className="px-3 font-medium"
                  style={{ width: "128px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Last used
                </th>
                <th
                  className="px-4 text-right font-medium"
                  style={{ width: "64px", fontSize: "11px", color: "var(--semantic-text-secondary)" }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedKeys.map((item, idx) => {
                const isLast = idx === sortedKeys.length - 1;
                return (
                  <tr
                    key={item.id}
                    className="group transition-colors hover:bg-[var(--semantic-surface-subtle)]"
                    style={{
                      borderBottom: isLast
                        ? "none"
                        : "1px solid var(--semantic-border-subtle)",
                    }}
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex shrink-0 items-center justify-center"
                          style={{
                            width: "var(--primitive-control-height-sm)",
                            height: "var(--primitive-control-height-sm)",
                            backgroundColor: "var(--semantic-surface-subtle)",
                            border: "1px solid var(--semantic-border-default)",
                            borderRadius: "var(--primitive-radius-dialog)",
                            color: "var(--semantic-text-secondary)",
                          }}
                        >
                          <KeyRound size={13} />
                        </div>
                        <div className="flex flex-col">
                          <span
                            style={{
                              color: "var(--semantic-text-strong)",
                              fontSize: "13px",
                              fontWeight: "var(--typography-font-weight-semibold)",
                            }}
                          >
                            {item.name}
                          </span>
                          <span
                            style={{
                              color: "var(--semantic-text-secondary)",
                              fontSize: "11px",
                            }}
                          >
                            {item.expiry}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <code
                          className="font-mono"
                          style={{
                            color: "var(--semantic-text-control)",
                            fontSize: "12px",
                          }}
                        >
                          {item.keyMask}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          title="Copy API key"
                          aria-label={`Copy ${item.name} key`}
                          className="tactile-btn flex h-6 w-6 items-center justify-center opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{
                            borderRadius: "var(--primitive-radius-control)",
                            color:
                              copiedId === item.id
                                ? "var(--semantic-status-positive)"
                                : "var(--semantic-text-secondary)",
                          }}
                        >
                          {copiedId === item.id ? (
                            <Check size={12} />
                          ) : (
                            <Copy size={12} />
                          )}
                        </button>
                      </div>
                    </td>

                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.scopes.map((scope) => (
                          <span
                            key={scope}
                            className="px-2 py-0.5"
                            style={{
                              backgroundColor: SCOPE_STYLE_MAP[scope].bg,
                              color: SCOPE_STYLE_MAP[scope].color,
                              borderRadius: "var(--primitive-radius-control)",
                              fontSize: "11px",
                              fontWeight: "var(--typography-font-weight-medium)",
                            }}
                          >
                            {scope}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td
                      className="px-3 py-2.5 tabular-nums"
                      style={{ color: "var(--semantic-text-secondary)", fontSize: "13px" }}
                    >
                      {item.created}
                    </td>

                    <td
                      className="px-3 py-2.5"
                      style={{ color: "var(--semantic-text-secondary)", fontSize: "13px" }}
                    >
                      {item.lastUsed}
                    </td>

                    <td className="px-4 py-2.5 text-right">
                      <div
                        className="relative inline-block"
                        ref={menuKeyId === item.id ? menuRef : null}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setMenuKeyId((cur) => (cur === item.id ? null : item.id))
                          }
                          aria-label={`Actions for ${item.name}`}
                          className="tactile-btn inline-flex h-7 w-7 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                          style={{
                            borderRadius: "var(--primitive-radius-control)",
                            color: "var(--semantic-text-secondary)",
                          }}
                        >
                          <MoreHorizontal size={14} />
                        </button>

                        {menuKeyId === item.id && (
                          <div
                            className="animate-scale-in absolute right-0 top-8 z-30 w-36 p-1 text-left"
                            style={{
                              backgroundColor: "var(--semantic-surface-canvas)",
                              border: "1px solid var(--semantic-border-default)",
                              borderRadius: "var(--primitive-radius-dialog)",
                              boxShadow: "var(--shadow-popover)",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setMenuKeyId(null);
                                handleCopy(item);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 text-[12px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-text-strong)",
                              }}
                            >
                              <Copy size={12} />
                              <span>Copy key</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setMenuKeyId(null);
                                onRevokeKey(item);
                              }}
                              className="flex w-full items-center gap-2 px-2 py-1.5 text-[12px] cursor-pointer hover:bg-[var(--semantic-status-critical-subtle)]"
                              style={{
                                borderRadius: "var(--primitive-radius-control)",
                                color: "var(--semantic-status-critical)",
                              }}
                            >
                              <Trash2 size={12} />
                              <span>Revoke</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Key Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Create API key"
        >
          <div
            className="animate-backdrop fixed inset-0 backdrop-blur-[2px]"
            style={{ backgroundColor: "var(--semantic-surface-scrim)" }}
            onClick={onCloseCreate}
          />
          <div
            className="animate-scale-in relative z-10 flex w-full max-w-[460px] flex-col gap-4 p-5"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-modal)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  className="m-0 font-semibold"
                  style={{ color: "var(--semantic-text-strong)", fontSize: "15px" }}
                >
                  {newlyCreatedKey ? "API key created" : "Create API key"}
                </h3>
                <p
                  className="m-0 text-[11px]"
                  style={{ color: "var(--semantic-text-secondary)" }}
                >
                  {newlyCreatedKey
                    ? "Copy your key now — for security, it won’t be shown in full again."
                    : "Workspace-scoped keys stay active independently of individual accounts."}
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseCreate}
                aria-label="Close modal"
                className="tactile-btn flex h-7 w-7 items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  color: "var(--semantic-text-secondary)",
                }}
              >
                <X size={15} />
              </button>
            </div>

            {newlyCreatedKey ? (
              <div className="flex flex-col gap-4">
                <div
                  className="flex items-center justify-between gap-2 p-3"
                  style={{
                    backgroundColor: "var(--semantic-surface-subtle)",
                    border: "1px solid var(--semantic-border-default)",
                    borderRadius: "var(--primitive-radius-dialog)",
                  }}
                >
                  <code
                    className="truncate font-mono text-[12px]"
                    style={{ color: "var(--semantic-text-strong)" }}
                  >
                    {newlyCreatedKey.fullPreview}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      onCopyKey(newlyCreatedKey);
                      setCopiedNew(true);
                    }}
                    className="tactile-btn inline-flex shrink-0 items-center gap-1.5 px-2.5 cursor-pointer hover:opacity-95"
                    style={{
                      height: "var(--primitive-control-height-sm)",
                      backgroundColor: "var(--semantic-brand-primary)",
                      color: "var(--semantic-text-inverse)",
                      borderRadius: "var(--primitive-radius-control)",
                      fontSize: "12px",
                      fontWeight: 500,
                    }}
                  >
                    {copiedNew ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedNew ? "Copied" : "Copy key"}</span>
                  </button>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onCloseCreate}
                    className="tactile-btn px-3.5 cursor-pointer"
                    style={{
                      height: "var(--primitive-control-height-default)",
                      backgroundColor: "var(--semantic-surface-canvas)",
                      border: "1px solid var(--semantic-border-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      color: "var(--semantic-text-strong)",
                      fontSize: "13px",
                      fontWeight: 500,
                    }}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGenerate} className="flex flex-col gap-3.5">
                <label className="flex flex-col gap-1">
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: "var(--semantic-text-secondary)" }}
                  >
                    Key name
                  </span>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Data warehouse sync"
                    className="px-2.5 outline-none"
                    style={{
                      height: "var(--primitive-control-height-default)",
                      border: "1px solid var(--semantic-border-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      backgroundColor: "var(--semantic-surface-canvas)",
                      color: "var(--semantic-text-strong)",
                      fontSize: "13px",
                    }}
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: "var(--semantic-text-secondary)" }}
                    >
                      Environment prefix
                    </span>
                    <select
                      value={envInput}
                      onChange={(e) =>
                        setEnvInput(e.target.value as "live" | "test")
                      }
                      className="px-2.5 outline-none"
                      style={{
                        height: "var(--primitive-control-height-default)",
                        border: "1px solid var(--semantic-border-default)",
                        borderRadius: "var(--primitive-radius-dialog)",
                        backgroundColor: "var(--semantic-surface-canvas)",
                        color: "var(--semantic-text-strong)",
                        fontSize: "13px",
                      }}
                    >
                      <option value="live">core_live_ (Production)</option>
                      <option value="test">core_test_ (Sandbox)</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1">
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: "var(--semantic-text-secondary)" }}
                    >
                      Expiration
                    </span>
                    <select
                      value={expiryInput}
                      onChange={(e) => setExpiryInput(e.target.value)}
                      className="px-2.5 outline-none"
                      style={{
                        height: "var(--primitive-control-height-default)",
                        border: "1px solid var(--semantic-border-default)",
                        borderRadius: "var(--primitive-radius-dialog)",
                        backgroundColor: "var(--semantic-surface-canvas)",
                        color: "var(--semantic-text-strong)",
                        fontSize: "13px",
                      }}
                    >
                      <option value="Never expires">Never expires</option>
                      <option value="Expires 28 Jan 2027">30 days</option>
                      <option value="Expires 29 Mar 2027">90 days</option>
                      <option value="Expires 29 Dec 2027">1 year</option>
                    </select>
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: "var(--semantic-text-secondary)" }}
                  >
                    Scopes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_API_SCOPES.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          className="tactile-btn inline-flex items-center gap-1 px-2.5 py-1 cursor-pointer"
                          style={{
                            borderRadius: "var(--primitive-radius-control)",
                            backgroundColor: active
                              ? SCOPE_STYLE_MAP[scope].bg
                              : "var(--semantic-surface-subtle)",
                            color: active
                              ? SCOPE_STYLE_MAP[scope].color
                              : "var(--semantic-text-secondary)",
                            border: active
                              ? "1px solid transparent"
                              : "1px solid var(--semantic-border-default)",
                            fontSize: "12px",
                            fontWeight: 500,
                          }}
                        >
                          {active && <Check size={11} />}
                          <span>{scope}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={onCloseCreate}
                    className="tactile-btn px-3 cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                    style={{
                      height: "var(--primitive-control-height-default)",
                      border: "1px solid var(--semantic-border-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      backgroundColor: "var(--semantic-surface-canvas)",
                      color: "var(--semantic-text-control)",
                      fontSize: "13px",
                      fontWeight: 500,
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="tactile-btn px-3.5 cursor-pointer hover:opacity-95"
                    style={{
                      height: "var(--primitive-control-height-default)",
                      borderRadius: "var(--primitive-radius-dialog)",
                      backgroundColor: "var(--semantic-brand-primary)",
                      color: "var(--semantic-text-inverse)",
                      fontSize: "13px",
                      fontWeight: 500,
                    }}
                  >
                    Generate key
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
