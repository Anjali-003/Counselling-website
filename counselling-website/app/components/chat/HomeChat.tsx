"use client";

import { ArrowUpIcon, ArrowCounterClockwiseIcon, ChatCircleDotsIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { MessageBubbles, QuickReplies, TypingDots } from "./ChatMessages";
import { useChatContext } from "./ChatProvider";

/**
 * Large inline chat that lives inside the homepage hero. Starts as a prompt box with quick replies and
 * grows into the full conversation once the visitor sends a message.
 */
export default function HomeChat() {
  const { messages, loading, send, reset, setInlineVisible } = useChatContext();
  const [draft, setDraft] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasUserMessage = messages.some((m) => m.role === "user");

  // Tell the floating launcher to step aside while this section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInlineVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => {
      io.disconnect();
      setInlineVisible(false);
    };
  }, [setInlineVisible]);

  // Keep the newest message in view by scrolling the thread itself (not the page).
  useEffect(() => {
    const el = scrollRef.current;
    if (el && hasUserMessage) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading, hasUserMessage]);

  function submit() {
    if (!draft.trim() || loading) return;
    send(draft);
    setDraft("");
  }

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-3xl">
    <div className="overflow-hidden rounded-[1.75rem] border border-border bg-paper shadow-lift transition-[border-color,box-shadow] duration-300 focus-within:border-brand-soft/60">
      {/* Conversation: collapsed until the first message, then grows open */}
      <div
        className={`grid transition-[grid-template-rows] duration-500 ease-calm motion-reduce:transition-none ${
          hasUserMessage ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            ref={scrollRef}
            aria-live="polite"
            className="max-h-[min(30rem,60dvh)] space-y-3 overflow-y-auto border-b border-border bg-ivory px-4 py-5 sm:px-6"
          >
            <MessageBubbles messages={messages} />
            {loading && <TypingDots />}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 p-2.5 pl-5 sm:p-3 sm:pl-6">
        <ChatCircleDotsIcon size={24} weight="light" className="hidden shrink-0 text-brand sm:block" aria-hidden />
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && submit()}
          maxLength={800}
          placeholder={hasUserMessage ? "Type your reply…" : "Tell us what you are going through…"}
          aria-label="Your message"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-base text-charcoal outline-none placeholder:text-[#a39c90] focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={submit}
          disabled={loading || !draft.trim()}
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-all duration-300 hover:bg-brand-deep active:scale-95 disabled:cursor-default disabled:opacity-40 sm:h-12 sm:w-12"
        >
          <ArrowUpIcon size={20} weight="bold" aria-hidden />
        </button>
      </div>
    </div>

    {hasUserMessage ? (
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => {
            reset();
            inputRef.current?.focus();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[0.88rem] font-medium text-brand transition-colors hover:bg-brand-mist"
        >
          <ArrowCounterClockwiseIcon size={16} aria-hidden />
          Start a new conversation
        </button>
      </div>
    ) : (
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        <QuickReplies onSend={send} />
      </div>
    )}

    <p className="mx-auto mt-7 flex max-w-xl items-start justify-center gap-2 text-center text-[0.8rem] leading-snug text-text-muted">
      <ShieldCheckIcon size={16} className="mt-px shrink-0 text-brand" aria-hidden />
      <span>
        This is an AI assistant, not a counsellor, and it cannot help in an emergency. If you are in danger, please call 112.
      </span>
    </p>
    </div>
  );
}
