"use client";

import { ArrowUpIcon, ChatCircleDotsIcon, XIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MessageBubbles, QuickReplies, SafetyNote, TypingDots } from "./ChatMessages";
import type { UiMessage } from "./useChat";

export default function ChatWindow({
  messages,
  loading,
  onSend,
  onClose,
}: {
  messages: UiMessage[];
  loading: boolean;
  onSend: (text: string) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const hasUserMessage = messages.some((m) => m.role === "user");

  // Follow the conversation, but open at the top so the safety note is read first.
  useEffect(() => {
    if (hasUserMessage) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, hasUserMessage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey); //onKey handles the escape key to close the chat window
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function submit() {
    if (!draft.trim() || loading) return;
    onSend(draft);
    setDraft("");
  }

  return (
    <motion.div
      role="dialog"
      aria-label="Chat with us"
      initial={{ opacity: 0, scale: 0.95, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
      className="fixed bottom-4 right-4 z-[60] flex h-[min(600px,calc(100dvh-2rem))] w-[min(400px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-card bg-surface shadow-lift"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 text-ink">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
            <ChatCircleDotsIcon size={20} weight="light" aria-hidden />
          </span>
          <div className="leading-tight">
            <p className="text-[1.0625rem] font-semibold">How Can We Help You Today?</p>
            <p className="text-xs text-muted">HRLLEKHA CREATIONS</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink"
        >
          <XIcon size={18} aria-hidden />
        </button>
      </div>

      <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-surface px-4 py-5">
        <SafetyNote className="pb-1" />
        <MessageBubbles messages={messages} />

        {!hasUserMessage && (
          <div className="flex flex-col items-start gap-2 pt-1">
            <QuickReplies onSend={onSend} onNavigate={onClose} />
          </div>
        )}

        {loading && <TypingDots />}
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-2 border-t border-line bg-surface p-3">
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          maxLength={800}
          placeholder="Type your message…"
          aria-label="Your message"
          className="min-h-11 flex-1 rounded-full border border-line-strong bg-surface px-4 text-base text-ink outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-subtle focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary-soft/20"
        />
        <button
          type="button"
          onClick={submit}
          disabled={loading || !draft.trim()}
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition-[background-color,transform,opacity] duration-300 ease-calm hover:bg-ink/85 active:scale-95 disabled:cursor-default disabled:opacity-40"
        >
          <ArrowUpIcon size={20} weight="bold" aria-hidden />
        </button>
      </div>
    </motion.div>
  );
}
