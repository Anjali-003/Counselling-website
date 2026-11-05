"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { ChatCircleDotsIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import ChatWindow from "./ChatWindow";
import { HOME_CHAT_INPUT_ID } from "./HomeChat";
import { useChatContext } from "./ChatProvider";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const { messages, loading, send, inlineVisible } = useChatContext();
  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

  // any "Chat With Us" button on the site can open the chat with:
  //   window.dispatchEvent(new Event("open-chat"))
  useEffect(() => {
    const handler = () => {
      if (inlineVisible) document.getElementById(HOME_CHAT_INPUT_ID)?.focus();
      else setOpen(true);
    };
    window.addEventListener("open-chat", handler);
    return () => window.removeEventListener("open-chat", handler);
  }, [inlineVisible]);

  return (
    <>
      <AnimatePresence>
        {open && <ChatWindow messages={messages} loading={loading} onSend={send} onClose={() => setOpen(false)} />}
      </AnimatePresence>

      {!open && (
        <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
          {wa && (
            <a
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${inlineVisible ? "max-sm:hidden" : ""} inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-surface text-[0.9375rem] font-medium text-ink shadow-lift transition-colors hover:bg-canvas sm:h-auto sm:w-auto sm:px-4 sm:py-2`}
            >
              <WhatsappLogoIcon size={20} aria-hidden />
              <span className="max-sm:sr-only">WhatsApp</span>
            </a>
          )}
          {/* the homepage has its own large chat; no need for this launcher while that is on screen */}
          {!inlineVisible && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-14 w-14 cursor-pointer items-center justify-center gap-2 rounded-full border border-ink bg-ink text-[0.9375rem] font-medium text-white shadow-lift transition-[background-color,transform] duration-300 ease-calm hover:-translate-y-0.5 hover:bg-ink/85 active:scale-[0.97] sm:h-auto sm:w-auto sm:py-3 sm:pl-4 sm:pr-5"
            >
              <ChatCircleDotsIcon size={24} aria-hidden />
              <span className="max-sm:sr-only">Chat With Us</span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
