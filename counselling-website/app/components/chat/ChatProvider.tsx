"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { useChat } from "./useChat";

type ChatContextValue = ReturnType<typeof useChat> & {
  /** true while the inline homepage chat is on screen (the floating launcher hides itself) */
  inlineVisible: boolean;
  setInlineVisible: (v: boolean) => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

/** One conversation shared by the floating widget and the inline homepage chat. */
export function ChatProvider({ children }: { children: React.ReactNode }) {
  const chat = useChat();
  const [inlineVisible, setInlineVisible] = useState(false);
  const { messages, loading, send, reset } = chat;
  const value = useMemo(
    () => ({ messages, loading, send, reset, inlineVisible, setInlineVisible }),
    [messages, loading, send, reset, inlineVisible],
  );
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChatContext must be used inside <ChatProvider>");
  return ctx;
}
