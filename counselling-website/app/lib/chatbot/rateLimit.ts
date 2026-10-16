import { CHAT_CONFIG } from "./config";

// Simple in-memory limiter. Fine for a single Node process (VPS + PM2).
// On serverless hosting (e.g. Vercel) use Upstash Redis instead.
const hits = new Map<string, { count: number; resetAt: number }>();

export function allowRequest(key: string): boolean {
  const now = Date.now();

  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + CHAT_CONFIG.rateWindowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= CHAT_CONFIG.rateMax;
}
