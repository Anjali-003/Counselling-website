"use client";

import { ChatCircleDotsIcon, PaperPlaneRightIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProfessionalCard from "./ProfessionalCard";
import type { UiMessage } from "./useChat";

const QUICK_REPLIES: { label: string; text?: string; href?: string }[] = [
  { label: "I am looking for individual counselling", text: "I am looking for individual counselling" },
  { label: "I need relationship or marriage counselling", text: "I need relationship or marriage counselling" },
  { label: "I need family or parenting support", text: "I need family or parenting support" },
  { label: "I am feeling stressed or emotionally overwhelmed", text: "I am feeling stressed or emotionally overwhelmed" },
  { label: "I want yoga or relaxation support", text: "I want yoga or relaxation support" },
  { label: "I would like to know about your professionals", href: "/professionals" },
  { label: "I want to book a session", href: "/booking" },
  { label: "I am not sure which service I need", text: "I am not sure which service I need" },
];

const chip =
  "cursor-pointer rounded-full border border-brand-soft/40 bg-paper px-3.5 py-1.5 text-left text-[0.85rem] text-brand-deep transition-colors hover:bg-brand-mist";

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

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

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
    <div
      role="dialog"
      aria-label="Chat with us"
      className="fixed bottom-4 right-4 z-[60] flex h-[min(600px,calc(100dvh-2rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border bg-paper shadow-lift"
    >
      <div className="flex items-center justify-between gap-4 bg-brand-deep px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-butter">
            <ChatCircleDotsIcon size={20} weight="light" aria-hidden />
          </span>
          <div className="leading-tight">
            <p className="font-serif text-[1.05rem]">How can we help you today?</p>
            <p className="text-xs text-white/65">HRLLEKHA CREATIONS</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <XIcon size={18} aria-hidden />
        </button>
      </div>

      <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-ivory px-4 py-5">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.93rem] leading-relaxed ${
                m.role === "user" ? "rounded-br-md bg-brand text-white" : "rounded-bl-md border border-border bg-paper text-charcoal"
              }`}
            >
              {m.content}
              {m.cta && (
                <div className="whitespace-normal text-left">
                  <ProfessionalCard cta={m.cta} />
                </div>
              )}
            </div>
          </div>
        ))}

        {!hasUserMessage && (
          <div className="flex flex-col items-start gap-2 pt-1">
            {QUICK_REPLIES.map((q) =>
              q.href ? (
                <Link key={q.label} href={q.href} onClick={onClose} className={chip}>
                  {q.label}
                </Link>
              ) : (
                <button key={q.label} type="button" onClick={() => onSend(q.text!)} className={chip}>
                  {q.label}
                </button>
              ),
            )}
          </div>
        )}

        {loading && (
          <div className="flex justify-start" role="status" aria-label="Typing">
            <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border bg-paper px-4 py-3.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-soft" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-soft [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-soft [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-2 border-t border-border bg-paper p-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          maxLength={800}
          placeholder="Type your message…"
          aria-label="Your message"
          className="min-h-11 flex-1 rounded-full border border-border bg-ivory px-4 text-base text-charcoal outline-none transition-colors placeholder:text-[#a39c90] focus:border-brand focus:bg-paper"
        />
        <button
          type="button"
          onClick={submit}
          disabled={loading || !draft.trim()}
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-all hover:bg-brand-deep disabled:cursor-default disabled:opacity-40"
        >
          <PaperPlaneRightIcon size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
