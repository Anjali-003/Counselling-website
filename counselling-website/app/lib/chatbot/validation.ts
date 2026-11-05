// import { CHAT_CONFIG } from "./config";
// import type { ChatTurn } from "./types";

// export function parseChatRequest(
//   body: unknown,
// ): { ok: true; messages: ChatTurn[] } | { ok: false } {
//   if (!body || typeof body !== "object") return { ok: false };
//   const raw = (body as { messages?: unknown }).messages;
//   if (!Array.isArray(raw) || raw.length === 0 || raw.length > CHAT_CONFIG.maxMessagesPerRequest) {
//     return { ok: false };
//   }

//   const messages: ChatTurn[] = [];
//   for (const item of raw) {
//     if (!item || typeof item !== "object") return { ok: false };
//     const { role, content, suggested } = item as Record<string, unknown>;
//     if (role !== "user" && role !== "assistant") return { ok: false };
//     if (typeof content !== "string") return { ok: false };
//     const text = content.trim().slice(0, CHAT_CONFIG.maxMessageChars);
//     if (!text) return { ok: false };
//     messages.push({ role, content: text, suggested: suggested === true });
//   }

//   // keep only the most recent messages, and make sure we start with a visitor message
//   let recent = messages.slice(-CHAT_CONFIG.maxHistory);
//   while (recent.length && recent[0].role !== "user") recent = recent.slice(1);

//   if (recent.length === 0 || recent[recent.length - 1].role !== "user") return { ok: false };
//   return { ok: true, messages: recent };
// }










import { CHAT_CONFIG } from "./config";
import type { ChatTurn } from "./types";

export function parseChatRequest(
  body: unknown,
): { ok: true; messages: ChatTurn[]; stateToken?: string } | { ok: false } {
  if (!body || typeof body !== "object") return { ok: false };
  const { messages: raw, state } = body as { messages?: unknown; state?: unknown };
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > CHAT_CONFIG.maxMessagesPerRequest) {
    return { ok: false };
  }

  const messages: ChatTurn[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return { ok: false };
    const { role, content } = item as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return { ok: false };
    if (typeof content !== "string") return { ok: false };
    const text = content.trim().slice(0, CHAT_CONFIG.maxMessageChars);
    if (!text) return { ok: false };
    messages.push({ role, content: text });
  }

  // keep only the most recent messages, and make sure we start with a visitor message
  let recent = messages.slice(-CHAT_CONFIG.maxHistory);
  while (recent.length && recent[0].role !== "user") recent = recent.slice(1);
  if (recent.length === 0 || recent[recent.length - 1].role !== "user") return { ok: false };

  const stateToken = typeof state === "string" && state.length <= 400 ? state : undefined;
  return { ok: true, messages: recent, stateToken };
}
