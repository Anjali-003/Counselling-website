"use client";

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

const muted = "var(--text-muted, #6b6b6b)";
const sage = "var(--sage, #5b7f6a)";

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
    window.addEventListener("keydown", onKey);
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
      style={{
        position: "fixed",
        right: "1rem",
        bottom: "1rem",
        zIndex: 60,
        width: "min(400px, calc(100vw - 2rem))",
        height: "min(600px, calc(100vh - 2rem))",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        padding: "1.25rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.75rem" }}>
        <div className="serif" style={{ fontSize: "1.1rem" }}>How can we help you today?</div>
        <button type="button" onClick={onClose} aria-label="Close chat" style={{ background: "none", border: 0, cursor: "pointer", color: muted, fontSize: "0.9rem" }}>
          Close
        </button>
      </div>

      <div aria-live="polite" style={{ flex: 1, overflowY: "auto", paddingRight: "0.25rem" }}>
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              marginBottom: "1rem",
              textAlign: m.role === "user" ? "right" : "left",
              color: m.role === "user" ? muted : "inherit",
              fontSize: "0.95rem",
              lineHeight: 1.65,
              whiteSpace: "pre-wrap",
            }}
          >
            {m.content}
            {m.cta && <div style={{ textAlign: "left", whiteSpace: "normal" }}><ProfessionalCard cta={m.cta} /></div>}
          </div>
        ))}

        {!hasUserMessage && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", alignItems: "flex-start" }}>
            {QUICK_REPLIES.map((q) =>
              q.href ? (
                <Link key={q.label} href={q.href} onClick={onClose} style={{ color: sage, fontSize: "0.9rem", textAlign: "left" }}>
                  {q.label}
                </Link>
              ) : (
                <button key={q.label} type="button" onClick={() => onSend(q.text!)} style={{ background: "none", border: 0, padding: 0, cursor: "pointer", color: sage, fontSize: "0.9rem", textAlign: "left" }}>
                  {q.label}
                </button>
              ),
            )}
          </div>
        )}

        {loading && <div style={{ color: muted }}>…</div>}
        <div ref={endRef} />
      </div>

      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginTop: "0.75rem" }}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          maxLength={800}
          placeholder="Type your message…"
          aria-label="Your message"
          style={{ flex: 1, border: 0, borderBottom: `1px solid ${muted}`, outline: "none", padding: "0.5rem 0", fontSize: "0.95rem", background: "transparent" }}
        />
        <button type="button" onClick={submit} disabled={loading || !draft.trim()} style={{ background: "none", border: 0, cursor: "pointer", color: sage, fontWeight: 600, opacity: loading || !draft.trim() ? 0.4 : 1 }}>
          Send
        </button>
      </div>
    </div>
  );
}
