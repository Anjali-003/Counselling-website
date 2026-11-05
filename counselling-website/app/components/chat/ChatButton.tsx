"use client";

/** "Chat With Us" button: ChatWidget listens for this event and opens the chat. */
export default function ChatButton({ className }: { className: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-chat"))} className={className}>
      Chat With Us
    </button>
  );
}
