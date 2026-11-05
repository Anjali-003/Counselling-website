"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ShieldCheckIcon } from "@phosphor-icons/react";
import { CHAT_OPTIONS } from "../../lib/chatbot/options";
import ProfessionalCard from "./ProfessionalCard";
import type { UiMessage } from "./useChat";

export const chip =
  "cursor-pointer rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-left text-sm leading-snug text-ink transition-[background-color,border-color,transform] duration-200 hover:border-ink active:scale-[0.97]";

export function MessageBubbles({ messages }: { messages: UiMessage[] }) {
  return (
    <>
      {messages.map((m) => (
        <motion.div
          key={m.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-[1.6] ${
              m.role === "user" ? "rounded-br-md bg-ink text-white" : "rounded-bl-md border border-line bg-surface text-ink"
            }`}
          >
            {m.content}
            {m.cta && (
              <div className="whitespace-normal text-left">
                <ProfessionalCard cta={m.cta} />
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </>
  );
}

export function TypingDots() {
  return (
    <div className="flex justify-start" role="status" aria-label="Typing">
      <div className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3.5">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-soft motion-reduce:animate-none" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-soft [animation-delay:150ms] motion-reduce:animate-none" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-soft [animation-delay:300ms] motion-reduce:animate-none" />
      </div>
    </div>
  );
}

export function QuickReplies({ onSend, onNavigate }: { onSend: (text: string) => void; onNavigate?: () => void }) {
  return (
    <>
      {CHAT_OPTIONS.map((q) =>
        q.href ? (
          <Link key={q.label} href={q.href} onClick={onNavigate} className={chip}>
            {q.label}
          </Link>
        ) : (
          <button key={q.label} type="button" onClick={() => onSend(q.label)} className={chip}>
            {q.label}
          </button>
        ),
      )}
    </>
  );
}

/** Safety note from the client's website.docx, plus the AI disclosure and emergency line the assistant must always show. */
export function SafetyNote({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-[0.8125rem] leading-snug text-muted ${className}`}>
      <ShieldCheckIcon size={16} className="mt-px shrink-0 text-primary" aria-hidden />
      <span>
        The chatbot provides general information and helps visitors navigate the services. It is not a substitute for professional
        assessment, diagnosis, medical advice or emergency mental-health support. This is an AI assistant: if you are in danger, please
        call 112.
      </span>
    </p>
  );
}
