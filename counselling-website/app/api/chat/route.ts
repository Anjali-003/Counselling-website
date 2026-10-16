import { NextResponse } from "next/server";
import { CHAT_CONFIG } from "../../lib/chatbot/config";
import { allowRequest } from "../../lib/chatbot/rateLimit";
import { parseChatRequest } from "../../lib/chatbot/validation";
import { CRISIS_REPLY, FALLBACK_REPLY, hasCrisisKeywords } from "../../lib/chatbot/safety";
import { classifySafety } from "../../lib/chatbot/classifier";
import { detectTopic } from "../../lib/chatbot/topics";
import { buildCta, decideRecommendation } from "../../lib/chatbot/recommendations";
import { buildSystemPrompt } from "../../lib/chatbot/prompt";
import { callLLM } from "../../lib/chatbot/llm";
import { passesOutputChecks } from "../../lib/chatbot/outputCheck";
import type { ChatResponse } from "../../lib/chatbot/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const crisis = (): ChatResponse => ({ reply: CRISIS_REPLY, type: "crisis", cta: null });
const fallback = (): ChatResponse => ({ reply: FALLBACK_REPLY, type: "fallback", cta: null });

export async function POST(req: Request) {
  // 1. rate limit
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowRequest(ip)) {
    return NextResponse.json(
      { error: "You have sent a lot of messages. Please wait a few minutes, or contact us directly." },
      { status: 429 },
    );
  }

  // 2. validate
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = parseChatRequest(body);
  if (!parsed.ok) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { messages } = parsed;
  const latest = messages[messages.length - 1].content;

  // 3. safety layer 1: deterministic keywords (no model involved)
  if (hasCrisisKeywords(latest)) return NextResponse.json(crisis());

  try {
    // 4. safety layer 2: model classifier for indirect distress
    const level = await classifySafety(messages);
    if (level === "urgent") return NextResponse.json(crisis());
    const concern = level === "concern";

    // 5. topic + recommendation decision (server-side, not the model)
    const recentUserText = messages
      .filter((m) => m.role === "user")
      .slice(-3)
      .map((m) => m.content)
      .join(" ");
    const topic = detectTopic(recentUserText);
    const recommendation = decideRecommendation({ topic, messages, concern });

    // 6. generate
    const reply = await callLLM({
      system: buildSystemPrompt({ recommendation, concern }),
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      maxTokens: CHAT_CONFIG.mainMaxTokens,
      model: CHAT_CONFIG.model,
    });

    // 7. safety layer 4: output validation
    if (!passesOutputChecks(reply)) return NextResponse.json(fallback());

    const response: ChatResponse = {
      reply,
      type: "normal",
      cta: recommendation ? buildCta(recommendation) : null,
    };
    return NextResponse.json(response);
  } catch (err) {
    console.error("[chat] error", err instanceof Error ? err.message : err);
    return NextResponse.json(fallback());
  }
}
