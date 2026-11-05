// "use client";

// import { useCallback, useRef, useState } from "react";
// import type { ChatResponse, Cta } from "../../lib/chatbot/types";

// export type UiMessage = {
//   id: string;
//   role: "user" | "assistant";
//   content: string;
//   type?: "normal" | "crisis" | "fallback";
//   cta?: Cta | null;
//   suggested?: boolean;
//   /** local messages (greeting, errors) are never sent to the server */
//   local?: boolean;
// };

// const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

// const GREETING: UiMessage = {
//   id: "greeting",
//   role: "assistant",
//   local: true,
//   content:
//     "Hello and welcome. Please tell us what kind of support you are looking for. I'm an AI assistant who can share basic wellbeing information and help you find the right person. I'm not a counsellor, and I can't help in an emergency. If you are in danger, please call 112.",
// };

// export function useChat() {
//   const [messages, setMessages] = useState<UiMessage[]>([GREETING]);
//   const [loading, setLoading] = useState(false);
//   const ref = useRef<UiMessage[]>([GREETING]);
//   const busy = useRef(false);

//   const commit = (next: UiMessage[]) => {
//     ref.current = next;
//     setMessages(next);
//   };

//   const send = useCallback(async (text: string) => {
//     const content = text.trim();
//     if (!content || busy.current) return;
//     busy.current = true;
//     setLoading(true);

//     const next = [...ref.current, { id: uid(), role: "user", content } as UiMessage];
//     commit(next);

//     const payload = next
//       .filter((m) => !m.local)
//       .map((m) => ({ role: m.role, content: m.content, suggested: m.suggested === true }));

//     try {
//       const res = await fetch("/api/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ messages: payload }),
//       });

//       if (!res.ok) {
//         const j = (await res.json().catch(() => ({}))) as { error?: string };
//         throw new Error(j.error || "failed");
//       }

//       const data = (await res.json()) as ChatResponse;
//       commit([
//         ...ref.current,
//         {
//           id: uid(),
//           role: "assistant",
//           content: data.reply,
//           type: data.type,
//           cta: data.cta,
//           suggested: data.cta !== null,
//         },
//       ]);
//     } catch (e) {
//       commit([
//         ...ref.current,
//         {
//           id: uid(),
//           role: "assistant",
//           local: true,
//           type: "fallback",
//           content:
//             e instanceof Error && e.message !== "failed"
//               ? e.message
//               : "Sorry, something went wrong. You can send us an appointment request or message us on WhatsApp and we will get back to you.",
//         },
//       ]);
//     } finally {
//       busy.current = false;
//       setLoading(false);
//     }
//   }, []);

//   return { messages, loading, send };
// }




"use client";

import { useCallback, useRef, useState } from "react";
import type { ChatResponse, Cta } from "../../lib/chatbot/types";

export type UiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  type?: "normal" | "crisis" | "fallback";
  cta?: Cta | null;
  /** local messages (greeting, errors) are never sent to the server */
  local?: boolean;
};

const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

const GREETING: UiMessage = {
  id: "greeting",
  role: "assistant",
  local: true,
  content: "Hello and welcome. Please tell us what kind of support you are looking for.",
};

export function useChat() {
  const [messages, setMessages] = useState<UiMessage[]>([GREETING]);
  const [loading, setLoading] = useState(false);
  const ref = useRef<UiMessage[]>([GREETING]);
  const stateRef = useRef<string | undefined>(undefined); // signed token from the server
  const busy = useRef(false);
  const generation = useRef(0); // bumped on reset so a late reply from an old conversation is dropped

  const commit = (next: UiMessage[]) => {
    ref.current = next;
    setMessages(next);
  };

  //User jab message send karta hai, toh ye function message ko process karta hai, server ko bhejta hai aur AI ka response chat mein add karta hai.
  const send = useCallback(async (text: string) => {
    //1. Mesage processing logic
    const content = text.trim();
    if (!content || busy.current) return;
    const gen = generation.current;
    busy.current = true; //Internal control: Mark the request as busy to prevent duplicate API requests. (Doosra message bhejne se rokna.)
    setLoading(true); //UI control: Show loading indicator in the chat window. (User ko dikhana ki chatbot response prepare kar raha hai.)

    const next = [...ref.current, { id: uid(), role: "user", content } as UiMessage];
    commit(next);

    //2. API ke liye data prepare hota hai.
    const payload = next.filter((m) => !m.local).map((m) => ({ role: m.role, content: m.content }));

    try {
      //2. API calling
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload, state: stateRef.current }),
      });

      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(j.error || "failed");
      }
      
      //Server ka response receive hota hai
      const data = (await res.json()) as ChatResponse;
      if (gen !== generation.current) return;
      stateRef.current = data.state;

      //3. Response processing
      commit([
        ...ref.current,
        { id: uid(), role: "assistant", content: data.reply, type: data.type, cta: data.cta },
      ]);
    } catch (e) {
      if (gen !== generation.current) return;
      commit([
        ...ref.current,
        {
          id: uid(),
          role: "assistant",
          local: true,
          type: "fallback",
          content:
            e instanceof Error && e.message !== "failed"
              ? e.message
              : "Sorry, something went wrong. Please try again in a moment. You can also send us an appointment request or message us on WhatsApp and we will get back to you.",
        },
      ]);
    } finally {
      if (gen === generation.current) {
        busy.current = false;
        setLoading(false);
      }
    }
  }, []);

  /** Clear the conversation and go back to the greeting. */
  const reset = useCallback(() => {
    generation.current += 1;
    stateRef.current = undefined;
    busy.current = false;
    setLoading(false);
    commit([GREETING]);
  }, []);

  return { messages, loading, send, reset };
}
