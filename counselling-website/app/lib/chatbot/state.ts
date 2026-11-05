import { createHmac, randomBytes, timingSafeEqual } from "crypto";

// Trusted conversation state. The browser carries it, but it is signed with a
// server-only secret, so the visitor cannot edit it (e.g. to reset the cooldown).
//   n    = number of normal AI replies served so far
//   last = reply number of the most recent reply that showed a professional card (0 = none yet)
export type ChatState = { n: number; last: number };
export const FRESH_STATE: ChatState = { n: 0, last: 0 };

let secret = process.env.CHAT_STATE_SECRET;
if (!secret) {
  secret = randomBytes(32).toString("hex");
  if (process.env.NODE_ENV === "production") {
    console.warn("[chat] CHAT_STATE_SECRET is not set: chat state resets whenever the server restarts.");
  }
}
const KEY = secret;

const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");
const mac = (payload: string) => createHmac("sha256", KEY).update(payload).digest();

export function signState(s: ChatState): string {
  const payload = b64(JSON.stringify(s));
  return `${payload}.${b64(mac(payload))}`;
}

export function verifyState(token?: string | null): ChatState {
  if (!token) return FRESH_STATE;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return FRESH_STATE;

  const expected = mac(payload);
  const given = Buffer.from(sig, "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return FRESH_STATE;

  try {
    const p = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Partial<ChatState>;
    if (
      Number.isInteger(p.n) && Number.isInteger(p.last) &&
      (p.n as number) >= 0 && (p.last as number) >= 0 && (p.last as number) <= (p.n as number)
    ) {
      return { n: p.n as number, last: p.last as number };
    }
  } catch {
    /* fall through */
  }
  return FRESH_STATE;
}
