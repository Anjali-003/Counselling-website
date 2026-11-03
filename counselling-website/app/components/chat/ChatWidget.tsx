"use client";

import { useEffect, useState } from "react";
import { ChatCircleDotsIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import ChatWindow from "./ChatWindow";
import { useChatContext } from "./ChatProvider";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const { messages, loading, send, inlineVisible } = useChatContext();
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

  // the homepage has its own large inline chat; no need for the launcher while it is on screen
  if (inlineVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {wa && (
        <a
          href={`https://wa.me/${wa}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-border bg-paper text-[0.88rem] sm:h-auto sm:w-auto sm:px-4 sm:py-2 font-medium text-brand-deep shadow-soft transition-colors hover:bg-brand-mist"
        >
          <WhatsappLogoIcon size={20} aria-hidden /> 
          <span className="max-sm:sr-only">WhatsApp</span>
        </a>
      )}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-14 w-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand sm:h-auto sm:w-auto sm:py-3 sm:pl-4 sm:pr-5 text-[0.93rem] font-medium text-white shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep"
      >
        <ChatCircleDotsIcon size={24} weight="light" aria-hidden />
        <span className="max-sm:sr-only">Chat with us</span>
      </button>
    </div>
  );
}
