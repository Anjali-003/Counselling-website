"use client";

import Link from "next/link";
import ProfessionalCard from "./ProfessionalCard";
import type { UiMessage } from "./useChat";

export const QUICK_REPLIES: { label: string; text?: string; href?: string }[] = [
  { label: "I am looking for individual counselling", text: "I am looking for individual counselling" },
  { label: "I need relationship or marriage counselling", text: "I need relationship or marriage counselling" },
  { label: "I need family or parenting support", text: "I need family or parenting support" },
  { label: "I am feeling stressed or emotionally overwhelmed", text: "I am feeling stressed or emotionally overwhelmed" },
  { label: "I want yoga or relaxation support", text: "I want yoga or relaxation support" },
  { label: "I would like to know about your professionals", href: "/professionals" },
  { label: "I want to book a session", href: "/booking" },
  { label: "I am not sure which service I need", text: "I am not sure which service I need" },
];

export const chip =
  "cursor-pointer rounded-full border border-brand-soft/40 bg-paper px-3.5 py-1.5 text-left text-[0.85rem] text-brand-deep transition-colors hover:bg-brand-mist";

export function MessageBubbles({ messages }: { messages: UiMessage[] }) {
  return (
    <>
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
    </>
  );
}

export function TypingDots() {
  return (
    <div className="flex justify-start" role="status" aria-label="Typing">
      <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border bg-paper px-4 py-3.5">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-soft" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-soft [animation-delay:150ms]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-soft [animation-delay:300ms]" />
      </div>
    </div>
  );
}

export function QuickReplies({ onSend, onNavigate }: { onSend: (text: string) => void; onNavigate?: () => void }) {
  return (
    <>
      {QUICK_REPLIES.map((q) =>
        q.href ? (
          <Link key={q.label} href={q.href} onClick={onNavigate} className={chip}>
            {q.label}
          </Link>
        ) : (
          <button key={q.label} type="button" onClick={() => onSend(q.text!)} className={chip}>
            {q.label}
          </button>
        ),
      )}
    </>
  );
}
