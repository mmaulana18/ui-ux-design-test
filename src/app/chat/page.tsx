"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAppShell } from "@/components/AppShell";
import {
  ChatTopbar,
  type QuickChatFilter,
} from "@/components/chat/ChatTopbar";
import { ThreadListPane } from "@/components/chat/ThreadListPane";
import { ActiveConversationPane } from "@/components/chat/ActiveConversationPane";
import { NewMessageModal } from "@/components/chat/ChatModals";
import {
  INITIAL_CHAT_THREADS,
  formatCurrentTime,
  generateSimulatedReply,
  type AvatarTone,
  type ChatMessage,
  type ChatThread,
} from "@/data/chatData";

export default function ChatPage() {
  const {
    pushToast,
    openMobileMenu,
    pendingSearch,
    consumePendingSearch,
    registerNewAction,
    chatFilter,
    setChatFilter,
  } = useAppShell();

  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string>(
    INITIAL_CHAT_THREADS[0].id
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [quickFilter, setQuickFilter] = useState<QuickChatFilter>("all");
  const [replyingThreadId, setReplyingThreadId] = useState<string | null>(null);
  const [newMessageOpen, setNewMessageOpen] = useState(false);
  const [mobileShowThread, setMobileShowThread] = useState(false);

  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  // Consume search/jump from Command Palette
  useEffect(() => {
    if (pendingSearch && pendingSearch.route === "/chat") {
      const q = pendingSearch.query.toLowerCase();
      const match = threads.find((t) => t.name.toLowerCase().includes(q));
      if (match) {
        setActiveThreadId(match.id);
        setThreads((prev) =>
          prev.map((t) =>
            t.id === match.id ? { ...t, unreadCount: 0 } : t
          )
        );
        setMobileShowThread(true);
      } else {
        setSearchQuery(pendingSearch.query);
      }
      consumePendingSearch();
    }
  }, [pendingSearch, consumePendingSearch, threads]);

  // Register global Cmd+K action -> New message
  useEffect(() => {
    return registerNewAction("/chat", () => setNewMessageOpen(true));
  }, [registerNewAction]);

  const filteredThreads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return threads.filter((t) => {
      if (chatFilter === "direct" && t.kind !== "direct") return false;
      if (chatFilter === "channels" && t.kind !== "channel") return false;
      if (chatFilter === "mentions" && !t.hasMention) return false;
      if (chatFilter === "pinned" && !t.pinned) return false;
      if (chatFilter === "archived" && !t.archived) return false;
      if (chatFilter !== "archived" && t.archived && chatFilter !== "all") {
        return false;
      }

      if (quickFilter === "unread" && t.unreadCount === 0) return false;
      if (quickFilter === "online" && !t.online) return false;

      if (
        q &&
        !t.name.toLowerCase().includes(q) &&
        !t.preview.toLowerCase().includes(q) &&
        !t.role.toLowerCase().includes(q) &&
        !t.messages.some((m) => m.text.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [threads, chatFilter, quickFilter, searchQuery]);

  const activeThread = useMemo(
    () =>
      threads.find((t) => t.id === activeThreadId) ??
      filteredThreads[0] ??
      threads[0],
    [threads, activeThreadId, filteredThreads]
  );

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
    setMobileShowThread(true);
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unreadCount: 0 } : t))
    );
  };

  const handleSendMessage = (
    text: string,
    attachment?: { name: string; size: string }
  ) => {
    const target = activeThread;
    if (!target) return;
    const nowTime = formatCurrentTime();
    const outgoing: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "me",
      senderName: "Alex Morgan",
      text,
      timestamp: nowTime,
      read: true,
      attachment,
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === target.id
          ? {
              ...t,
              messages: [...t.messages, outgoing],
              lastTime: nowTime,
              preview: text.length > 34 ? `${text.slice(0, 34)}...` : text,
              readReceipt: true,
              unreadCount: 0,
              isTyping: true,
            }
          : t
      )
    );

    setReplyingThreadId(target.id);
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);

    replyTimerRef.current = setTimeout(() => {
      const replyText = generateSimulatedReply(target, text);
      const replyTime = formatCurrentTime();
      const incoming: ChatMessage = {
        id: `reply-${Date.now()}`,
        sender: "them",
        senderName: target.name,
        text: replyText,
        timestamp: replyTime,
      };
      setThreads((prev) =>
        prev.map((t) =>
          t.id === target.id
            ? {
                ...t,
                messages: [...t.messages, incoming],
                lastTime: replyTime,
                preview:
                  replyText.length > 34
                    ? `${replyText.slice(0, 34)}...`
                    : replyText,
                isTyping: false,
                readReceipt: false,
              }
            : t
        )
      );
      setReplyingThreadId(null);
    }, 1200);
  };

  const handleCreateThread = (payload: {
    name: string;
    role: string;
    kind: "direct" | "channel";
    tone: AvatarTone;
    message: string;
  }) => {
    const cleanName = payload.name.replace(/^#/, "");
    const parts = cleanName.split(/\s+/).filter(Boolean);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : cleanName.slice(0, 2).toUpperCase();
    const nowTime = formatCurrentTime();

    const created: ChatThread = {
      id: `thread-${Date.now()}`,
      name: payload.name,
      initials,
      role: payload.role,
      tone: payload.tone,
      online: true,
      lastTime: nowTime,
      preview:
        payload.message.length > 34
          ? `${payload.message.slice(0, 34)}...`
          : payload.message,
      unreadCount: 0,
      readReceipt: true,
      kind: payload.kind,
      messages: [
        {
          id: `msg-init-${Date.now()}`,
          sender: "me",
          senderName: "Alex Morgan",
          text: payload.message,
          timestamp: nowTime,
          read: true,
        },
      ],
    };

    setThreads((prev) => [created, ...prev]);
    setChatFilter("all");
    setQuickFilter("all");
    setActiveThreadId(created.id);
    setMobileShowThread(true);
    setNewMessageOpen(false);
    pushToast(`Started conversation with ${created.name}`, { tone: "success" });
  };

  return (
    <div className="flex flex-col gap-4 pb-4">
      <ChatTopbar
        onOpenMobileMenu={openMobileMenu}
        quickFilter={quickFilter}
        onQuickFilterChange={setQuickFilter}
        onNewMessage={() => setNewMessageOpen(true)}
        onMarkAllNotificationsRead={() =>
          pushToast("All message alerts marked as read", { tone: "success" })
        }
      />

      {/* Split Chat Container (matching 66:3992) */}
      <div
        className="animate-enter stagger-1 flex overflow-hidden"
        style={{
          height: "calc(100vh - 152px)",
          minHeight: "640px",
          backgroundColor: "var(--semantic-surface-canvas)",
          border: "1px solid var(--semantic-border-default)",
          borderRadius: "var(--primitive-radius-dialog)",
        }}
      >
        <div
          className={`${
            mobileShowThread ? "hidden md:flex" : "flex"
          } h-full w-full md:w-auto`}
        >
          <ThreadListPane
            threads={filteredThreads}
            activeThreadId={activeThread.id}
            searchQuery={searchQuery}
            quickFilter={quickFilter}
            onSearchChange={setSearchQuery}
            onSelectThread={handleSelectThread}
            onToggleUnreadFilter={() =>
              setQuickFilter((f) => (f === "unread" ? "all" : "unread"))
            }
            onMarkAllRead={() => {
              setThreads((prev) =>
                prev.map((t) => ({ ...t, unreadCount: 0 }))
              );
              pushToast("All conversations marked as read", {
                tone: "success",
              });
            }}
            onInviteMembers={() => setNewMessageOpen(true)}
          />
        </div>

        <div
          className={`${
            mobileShowThread ? "flex" : "hidden md:flex"
          } h-full min-w-0 flex-1`}
        >
          <ActiveConversationPane
            thread={activeThread}
            replying={replyingThreadId === activeThread.id}
            onSendMessage={handleSendMessage}
            onTogglePin={(id) => {
              const target = threads.find((t) => t.id === id);
              setThreads((prev) =>
                prev.map((t) =>
                  t.id === id ? { ...t, pinned: !t.pinned } : t
                )
              );
              if (target) {
                pushToast(
                  target.pinned
                    ? `Unpinned ${target.name}`
                    : `Pinned ${target.name}`,
                  { tone: "info" }
                );
              }
            }}
            onToggleArchive={(id) => {
              const target = threads.find((t) => t.id === id);
              setThreads((prev) =>
                prev.map((t) =>
                  t.id === id ? { ...t, archived: !t.archived } : t
                )
              );
              if (target) {
                pushToast(
                  target.archived
                    ? `Unarchived ${target.name}`
                    : `Archived ${target.name}`,
                  { tone: "info" }
                );
              }
            }}
            onBackMobile={() => setMobileShowThread(false)}
          />
        </div>
      </div>

      {newMessageOpen && (
        <NewMessageModal
          onCreateThread={handleCreateThread}
          onClose={() => setNewMessageOpen(false)}
        />
      )}
    </div>
  );
}
