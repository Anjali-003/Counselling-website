"use client";

import { useCallback, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChatCircleDotsIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import { focusHomeChat } from "./HomeChat";
import { useChatContext } from "./ChatProvider";

/** Floating Chat With Us and WhatsApp buttons. Chat always leads to the homepage chatbot. */
export default function ChatWidget() {
  const { inlineVisible } = useChatContext();
  const pathname = usePathname();
  const router = useRouter();
  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

  const openChat = useCallback(() => {
    if (pathname === "/") focusHomeChat();
    else router.push("/#chat");
  }, [pathname, router]);

  // Any "Chat With Us" button on the site uses this: window.dispatchEvent(new Event("open-chat"))
  useEffect(() => {
    window.addEventListener("open-chat", openChat);
    return () => window.removeEventListener("open-chat", openChat);
  }, [openChat]);

  return (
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
          onClick={openChat}
          className="inline-flex h-14 w-14 cursor-pointer items-center justify-center gap-2 rounded-full border border-terracotta bg-terracotta text-[0.9375rem] font-medium text-cream shadow-lift transition-[background-color,transform] duration-300 ease-calm hover:-translate-y-0.5 hover:bg-terracotta-deep active:scale-[0.97] sm:h-auto sm:w-auto sm:py-3 sm:pl-4 sm:pr-5"
        >
          <ChatCircleDotsIcon size={24} aria-hidden />
          <span className="max-sm:sr-only">Chat With Us</span>
        </button>
      )}
    </div>
  );
}
