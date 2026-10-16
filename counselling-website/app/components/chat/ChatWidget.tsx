"use client";

import { useEffect, useState } from "react";
import ChatWindow from "./ChatWindow";
import { useChat } from "./useChat";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const { messages, loading, send } = useChat();
  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

  // any "Chat With Us" button on the site can open the chat with:
  //   window.dispatchEvent(new Event("open-chat"))
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-chat", handler);
    return () => window.removeEventListener("open-chat", handler);
  }, []);

  if (open) {
    return <ChatWindow messages={messages} loading={loading} onSend={send} onClose={() => setOpen(false)} />;
  }

  return (
    <div style={{ position: "fixed", right: "1rem", bottom: "1rem", zIndex: 60, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.6rem" }}>
      {wa && (
        <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--sage, #5b7f6a)", fontWeight: 600, fontSize: "0.9rem", background: "#fff", padding: "0.5rem 1rem", borderRadius: 999 }}>
          WhatsApp
        </a>
      )}
      <button type="button" onClick={() => setOpen(true)} style={{ background: "var(--sage, #5b7f6a)", color: "#fff", border: 0, borderRadius: 999, padding: "0.75rem 1.4rem", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer" }}>
        Chat with us
      </button>
    </div>
  );
}
