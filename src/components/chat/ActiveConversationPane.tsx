"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Search,
  MoreHorizontal,
  Smile,
  Paperclip,
  Send,
  CheckCheck,
  X,
  Pin,
  Archive,
  FileText,
  ArrowLeft,
} from "lucide-react";
import {
  AVATAR_TONE_STYLES,
  QUICK_EMOJIS,
  SAMPLE_ATTACHMENTS,
  type ChatThread,
} from "@/data/chatData";

interface ActiveConversationPaneProps {
  thread: ChatThread;
  replying: boolean;
  onSendMessage: (
    text: string,
    attachment?: { name: string; size: string }
  ) => void;
  onTogglePin: (threadId: string) => void;
  onToggleArchive: (threadId: string) => void;
  onBackMobile?: () => void;
}

export function ActiveConversationPane({
  thread,
  replying,
  onSendMessage,
  onTogglePin,
  onToggleArchive,
  onBackMobile,
}: ActiveConversationPaneProps) {
  const [draft, setDraft] = useState("");
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    size: string;
  } | null>(null);
  const [inChatSearchOpen, setInChatSearchOpen] = useState(false);
  const [inChatQuery, setInChatQuery] = useState("");
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [attachOpen, setAttachOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [thread.id, thread.messages.length, replying]);

  useEffect(() => {
    setInChatSearchOpen(false);
    setInChatQuery("");
    setEmojiOpen(false);
    setAttachOpen(false);
    setMoreOpen(false);
  }, [thread.id]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setEmojiOpen(false);
        setAttachOpen(false);
        setMoreOpen(false);
      }
    };
    document.addEventListener("click", onOutside);
    return () => document.removeEventListener("click", onOutside);
  }, []);

  const tone = AVATAR_TONE_STYLES[thread.tone];
  const isTypingActive = Boolean(thread.isTyping || replying);

  const visibleMessages = inChatQuery.trim()
    ? thread.messages.filter((m) =>
        m.text.toLowerCase().includes(inChatQuery.trim().toLowerCase())
      )
    : thread.messages;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned && !attachedFile) return;
    onSendMessage(
      cleaned || `Shared ${attachedFile?.name}`,
      attachedFile ?? undefined
    );
    setDraft("");
    setAttachedFile(null);
    setEmojiOpen(false);
    setAttachOpen(false);
  };

  return (
    <section
      className="flex h-full min-w-0 flex-1 flex-col"
      style={{ backgroundColor: "var(--semantic-surface-canvas)" }}
      ref={popoverRef}
    >
      {/* Chat Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 px-4 py-3"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          borderBottom: "1px solid var(--semantic-border-default)",
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          {onBackMobile && (
            <button
              type="button"
              onClick={onBackMobile}
              aria-label="Back to thread list"
              className="tactile-btn flex h-8 w-8 items-center justify-center rounded-[6px] md:hidden cursor-pointer hover:bg-[var(--semantic-surface-control)]"
              style={{
                border: "1px solid var(--semantic-border-default)",
                color: "var(--semantic-text-control)",
              }}
            >
              <ArrowLeft size={15} />
            </button>
          )}

          <div className="relative h-9 w-9 shrink-0">
            <div
              className="flex h-9 w-9 items-center justify-center font-bold"
              style={{
                backgroundColor: tone.bg,
                color: tone.ink,
                borderRadius: "var(--primitive-radius-full)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              {thread.initials}
            </div>
            {thread.online && (
              <span
                className="absolute right-0 bottom-0 h-2.5 w-2.5"
                style={{
                  backgroundColor: "var(--semantic-status-positive)",
                  border: "1.5px solid var(--semantic-surface-canvas)",
                  borderRadius: "var(--primitive-radius-full)",
                }}
              />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <h2
                className="m-0 truncate"
                style={{
                  color: "var(--semantic-text-strong)",
                  fontSize: "var(--typography-heading-xsmall-size)",
                  lineHeight: "20px",
                  fontWeight: "var(--typography-font-weight-semibold)",
                }}
              >
                {thread.name}
              </h2>
              {thread.pinned && (
                <Pin
                  size={12}
                  style={{ color: "var(--semantic-brand-primary)" }}
                />
              )}
            </div>

            {isTypingActive ? (
              <span
                className="inline-flex items-center gap-1.5 font-medium"
                style={{
                  color: "var(--semantic-status-positive)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                <span>{thread.name.split(" ")[0]} is typing</span>
                <span className="inline-flex items-center gap-[2px]">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </span>
              </span>
            ) : (
              <span
                style={{
                  color: "var(--semantic-text-secondary)",
                  fontSize: "var(--typography-text-single-line-small-size)",
                }}
              >
                {thread.role} · {thread.online ? "Online" : `Last seen ${thread.lastTime}`}
              </span>
            )}
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setInChatSearchOpen((o) => !o)}
            title="Search in conversation"
            aria-label="Search in conversation"
            className="tactile-btn flex items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
            style={{
              width: "var(--primitive-control-height-default)",
              height: "var(--primitive-control-height-default)",
              backgroundColor: inChatSearchOpen
                ? "var(--semantic-brand-subtle)"
                : "var(--semantic-surface-canvas)",
              border: inChatSearchOpen
                ? "1px solid var(--semantic-brand-primary)"
                : "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: inChatSearchOpen
                ? "var(--semantic-brand-primary)"
                : "var(--semantic-text-control)",
            }}
          >
            <Search size={14} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setEmojiOpen(false);
                setAttachOpen(false);
                setMoreOpen((o) => !o);
              }}
              aria-label="Conversation options"
              className="tactile-btn flex items-center justify-center cursor-pointer hover:bg-[var(--semantic-surface-subtle)]"
              style={{
                width: "var(--primitive-control-height-default)",
                height: "var(--primitive-control-height-default)",
                backgroundColor: "var(--semantic-surface-canvas)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "var(--primitive-radius-dialog)",
                color: "var(--semantic-text-control)",
              }}
            >
              <MoreHorizontal size={15} />
            </button>

            {moreOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="animate-scale-in absolute right-0 top-full z-30 mt-1.5 w-[170px] p-1"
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
                    onTogglePin(thread.id);
                    setMoreOpen(false);
                  }}
                  className="tactile-btn flex w-full items-center gap-2 px-2.5 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                  style={{
                    borderRadius: "var(--primitive-radius-control)",
                    color: "var(--semantic-text-control)",
                    fontSize: "12px",
                  }}
                >
                  <Pin size={13} />
                  <span>{thread.pinned ? "Unpin thread" : "Pin thread"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleArchive(thread.id);
                    setMoreOpen(false);
                  }}
                  className="tactile-btn flex w-full items-center gap-2 px-2.5 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                  style={{
                    borderRadius: "var(--primitive-radius-control)",
                    color: "var(--semantic-text-control)",
                    fontSize: "12px",
                  }}
                >
                  <Archive size={13} />
                  <span>
                    {thread.archived ? "Unarchive thread" : "Archive thread"}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Optional In-Conversation Search Bar */}
      {inChatSearchOpen && (
        <div
          className="animate-scale-in flex items-center gap-2 px-4 py-2"
          style={{
            backgroundColor: "var(--semantic-surface-subtle)",
            borderBottom: "1px solid var(--semantic-border-subtle)",
          }}
        >
          <Search size={13} style={{ color: "var(--semantic-text-muted)" }} />
          <input
            type="text"
            autoFocus
            value={inChatQuery}
            onChange={(e) => setInChatQuery(e.target.value)}
            placeholder={`Search in ${thread.name}'s messages...`}
            className="flex-1 bg-transparent outline-none"
            style={{
              color: "var(--semantic-text-strong)",
              fontSize: "12px",
            }}
          />
          {inChatQuery && (
            <span
              className="tabular-nums"
              style={{
                color: "var(--semantic-text-secondary)",
                fontSize: "11px",
              }}
            >
              {visibleMessages.length} matches
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setInChatQuery("");
              setInChatSearchOpen(false);
            }}
            aria-label="Close conversation search"
            className="cursor-pointer"
            style={{ color: "var(--semantic-text-secondary)" }}
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Messages Thread */}
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        {visibleMessages.length === 0 ? (
          <div
            className="py-12 text-center"
            style={{
              color: "var(--semantic-text-secondary)",
              fontSize: "var(--typography-text-single-line-default-size)",
            }}
          >
            No messages match &ldquo;{inChatQuery}&rdquo;.
          </div>
        ) : (
          visibleMessages.map((msg) => {
            if (msg.sender === "them") {
              return (
                <div
                  key={msg.id}
                  className="animate-enter flex items-start gap-2.5"
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center font-bold"
                    style={{
                      backgroundColor: tone.bg,
                      color: tone.ink,
                      borderRadius: "var(--primitive-radius-full)",
                      fontSize: "var(--typography-text-single-line-small-size)",
                    }}
                  >
                    {thread.initials}
                  </div>

                  <div className="flex max-w-[520px] flex-col gap-1">
                    <span
                      className="font-semibold"
                      style={{
                        color: "var(--semantic-text-strong)",
                        fontSize:
                          "var(--typography-text-single-line-small-size)",
                      }}
                    >
                      {msg.senderName}
                    </span>

                    <div
                      className="p-3"
                      style={{
                        backgroundColor: "var(--semantic-surface-subtle)",
                        border: "1px solid var(--semantic-border-default)",
                        borderRadius: "3px 6px 6px 6px",
                        color: "var(--semantic-text-primary)",
                        fontSize:
                          "var(--typography-text-paragraph-default-size)",
                        lineHeight:
                          "var(--typography-text-paragraph-default-line-height)",
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className="animate-enter flex flex-col items-end gap-1"
              >
                <span
                  className="tabular-nums"
                  style={{
                    color: "var(--semantic-text-secondary)",
                    fontSize: "var(--typography-text-single-line-small-size)",
                  }}
                >
                  {msg.timestamp}
                </span>

                <div
                  className="max-w-[520px] p-3"
                  style={{
                    backgroundColor: "var(--semantic-brand-subtle)",
                    border: "1px solid var(--semantic-border-dialog)",
                    borderRadius: "6px 3px 6px 6px",
                    color: "var(--semantic-brand-ink)",
                    fontSize: "var(--typography-text-paragraph-default-size)",
                    lineHeight:
                      "var(--typography-text-paragraph-default-line-height)",
                  }}
                >
                  {msg.attachment && (
                    <div
                      className="mb-2 flex items-center gap-2 px-2.5 py-1.5"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.65)",
                        borderRadius: "var(--primitive-radius-control)",
                        fontSize: "11px",
                      }}
                    >
                      <FileText
                        size={13}
                        style={{ color: "var(--semantic-brand-primary)" }}
                      />
                      <span className="font-semibold truncate">
                        {msg.attachment.name}
                      </span>
                      <span style={{ opacity: 0.7 }}>{msg.attachment.size}</span>
                    </div>
                  )}
                  <span>{msg.text}</span>
                </div>

                {msg.read && (
                  <CheckCheck
                    size={14}
                    style={{ color: "var(--semantic-status-positive)" }}
                  />
                )}
              </div>
            );
          })
        )}

        {/* Simulated Live Incoming Typing Bubble */}
        {replying && (
          <div className="animate-enter flex items-center gap-2.5">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center font-bold"
              style={{
                backgroundColor: tone.bg,
                color: tone.ink,
                borderRadius: "var(--primitive-radius-full)",
                fontSize: "var(--typography-text-single-line-small-size)",
              }}
            >
              {thread.initials}
            </div>
            <div
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5"
              style={{
                backgroundColor: "var(--semantic-surface-subtle)",
                border: "1px solid var(--semantic-border-default)",
                borderRadius: "3px 6px 6px 6px",
              }}
            >
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Composer Bar */}
      <div
        className="relative shrink-0 px-4 py-2.5"
        style={{
          backgroundColor: "var(--semantic-surface-canvas)",
          borderTop: "1px solid var(--semantic-border-default)",
        }}
      >
        {/* Attached File Preview Chip */}
        {attachedFile && (
          <div
            className="animate-scale-in mb-2 inline-flex items-center gap-2 px-2.5 py-1"
            style={{
              backgroundColor: "var(--semantic-brand-subtle)",
              color: "var(--semantic-brand-ink)",
              borderRadius: "var(--primitive-radius-control)",
              fontSize: "11px",
            }}
          >
            <FileText size={12} />
            <span className="font-medium">{attachedFile.name}</span>
            <span style={{ opacity: 0.7 }}>({attachedFile.size})</span>
            <button
              type="button"
              onClick={() => setAttachedFile(null)}
              aria-label="Remove attachment"
              className="cursor-pointer"
            >
              <X size={12} />
            </button>
          </div>
        )}

        {/* Mini Emoji Picker Popover */}
        {emojiOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-scale-in absolute bottom-full left-4 z-30 mb-2 grid grid-cols-6 gap-1 p-2"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-popover)",
            }}
          >
            {QUICK_EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => {
                  setDraft((d) => `${d}${em}`);
                  setEmojiOpen(false);
                }}
                className="tactile-btn flex h-8 w-8 items-center justify-center rounded-[4px] text-[15px] cursor-pointer hover:bg-[var(--semantic-surface-control)]"
              >
                {em}
              </button>
            ))}
          </div>
        )}

        {/* Simulated Attachment Popover */}
        {attachOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-scale-in absolute right-14 bottom-full z-30 mb-2 w-[260px] p-1.5"
            style={{
              backgroundColor: "var(--semantic-surface-canvas)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
              boxShadow: "var(--shadow-popover)",
            }}
          >
            <div
              className="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.05em]"
              style={{ color: "var(--semantic-text-muted)" }}
            >
              Attach CoreOps file
            </div>
            {SAMPLE_ATTACHMENTS.map((file) => (
              <button
                key={file.name}
                type="button"
                onClick={() => {
                  setAttachedFile(file);
                  setAttachOpen(false);
                }}
                className="tactile-btn flex w-full items-center justify-between gap-2 px-2 py-1.5 text-left cursor-pointer hover:bg-[var(--semantic-surface-control)]"
                style={{
                  borderRadius: "var(--primitive-radius-control)",
                  fontSize: "12px",
                  color: "var(--semantic-text-strong)",
                }}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <FileText
                    size={13}
                    style={{ color: "var(--semantic-brand-primary)" }}
                  />
                  <span className="truncate">{file.name}</span>
                </span>
                <span
                  className="shrink-0"
                  style={{
                    color: "var(--semantic-text-muted)",
                    fontSize: "10px",
                  }}
                >
                  {file.size}
                </span>
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
          <div
            className="flex flex-1 items-center gap-2 px-3"
            style={{
              height: "var(--primitive-control-height-lg)",
              backgroundColor: "var(--semantic-surface-subtle)",
              border: "1px solid var(--semantic-border-default)",
              borderRadius: "var(--primitive-radius-dialog)",
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setAttachOpen(false);
                setEmojiOpen((o) => !o);
              }}
              aria-label="Insert emoji"
              className="tactile-btn flex items-center justify-center cursor-pointer hover:text-[var(--semantic-text-strong)]"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              <Smile size={16} />
            </button>

            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message..."
              aria-label="Type a message"
              className="flex-1 bg-transparent outline-none min-w-0"
              style={{
                color: "var(--semantic-text-strong)",
                fontSize: "var(--typography-text-single-line-default-size)",
              }}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setEmojiOpen(false);
                setAttachOpen((o) => !o);
              }}
              aria-label="Attach file"
              className="tactile-btn flex items-center justify-center cursor-pointer hover:text-[var(--semantic-text-strong)]"
              style={{ color: "var(--semantic-text-secondary)" }}
            >
              <Paperclip size={16} />
            </button>
          </div>

          <button
            type="submit"
            aria-label="Send message"
            className="tactile-btn flex shrink-0 items-center justify-center cursor-pointer hover:opacity-95"
            style={{
              width: "var(--primitive-control-height-lg)",
              height: "var(--primitive-control-height-lg)",
              backgroundColor: "var(--semantic-brand-primary)",
              borderRadius: "var(--primitive-radius-dialog)",
              color: "var(--semantic-text-inverse)",
            }}
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </section>
  );
}
