// import { NextResponse } from "next/server";
// import { CHAT_CONFIG } from "../../lib/chatbot/config";
// import { allowRequest } from "../../lib/chatbot/rateLimit";
// import { parseChatRequest } from "../../lib/chatbot/validation";
// import { CRISIS_REPLY, FALLBACK_REPLY, hasCrisisKeywords } from "../../lib/chatbot/safety";
// import { classifySafety } from "../../lib/chatbot/classifier";
// import { detectTopic } from "../../lib/chatbot/topics";
// import { buildCta, decideRecommendation } from "../../lib/chatbot/recommendations";
// import { buildSystemPrompt } from "../../lib/chatbot/prompt";
// import { callLLM } from "../../lib/chatbot/llm";
// import { passesOutputChecks } from "../../lib/chatbot/outputCheck";
// import type { ChatResponse } from "../../lib/chatbot/types";

// export const runtime = "nodejs";
// export const dynamic = "force-dynamic";

// const crisis = (): ChatResponse => ({ reply: CRISIS_REPLY, type: "crisis", cta: null });
// const fallback = (): ChatResponse => ({ reply: FALLBACK_REPLY, type: "fallback", cta: null });

// export async function POST(req: Request) {
//   // 1. rate limit
//   const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
//   if (!allowRequest(ip)) {
//     return NextResponse.json(
//       { error: "You have sent a lot of messages. Please wait a few minutes, or contact us directly." },
//       { status: 429 },
//     );
//   }

//   // 2. validate
//   let body: unknown;
//   try {
//     body = await req.json();
//   } catch {
//     return NextResponse.json({ error: "Invalid request." }, { status: 400 });
//   }
//   const parsed = parseChatRequest(body);
//   if (!parsed.ok) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
//   const { messages } = parsed;
//   const latest = messages[messages.length - 1].content;

//   // 3. safety layer 1: deterministic keywords (no model involved)
//   if (hasCrisisKeywords(latest)) return NextResponse.json(crisis());

//   try {
//     // 4. safety layer 2: model classifier for indirect distress
//     const level = await classifySafety(messages);
//     if (level === "urgent") return NextResponse.json(crisis());
//     const concern = level === "concern";

//     // 5. topic + recommendation decision (server-side, not the model)
//     const recentUserText = messages
//       .filter((m) => m.role === "user")
//       .slice(-3)
//       .map((m) => m.content)
//       .join(" ");
//     const topic = detectTopic(recentUserText);
//     const recommendation = decideRecommendation({ topic, messages, concern });

//     // 6. generate
//     const reply = await callLLM({
//       system: buildSystemPrompt({ recommendation, concern }),
//       messages: messages.map((m) => ({ role: m.role, content: m.content })),
//       maxTokens: CHAT_CONFIG.mainMaxTokens,
//       model: CHAT_CONFIG.model,
//     });

//     // 7. safety layer 4: output validation
//     if (!passesOutputChecks(reply)) return NextResponse.json(fallback());

//     const response: ChatResponse = {
//       reply,
//       type: "normal",
//       cta: recommendation ? buildCta(recommendation) : null,
//     };
//     return NextResponse.json(response);
//   } catch (err) {
//     console.error("[chat] error", err instanceof Error ? err.message : err);
//     return NextResponse.json(fallback());
//   }
// }









import { NextResponse } from "next/server";
import { CHAT_CONFIG } from "../../lib/chatbot/config";
import { allowRequest } from "../../lib/chatbot/rateLimit";
import { parseChatRequest } from "../../lib/chatbot/validation";
import { assessKeywords, buildFallbackReply, crisisReplyFor } from "../../lib/chatbot/safety";
import { classifySafety } from "../../lib/chatbot/classifier";
import { detectTopic } from "../../lib/chatbot/topics";
import { buildCta, decideRecommendation } from "../../lib/chatbot/recommendations";
import { buildSystemPrompt } from "../../lib/chatbot/prompt";
import { callLLM } from "../../lib/chatbot/llm";
import { passesOutputChecks } from "../../lib/chatbot/outputCheck";
import { signState, verifyState, type ChatState } from "../../lib/chatbot/state";
import type { ChatResponse } from "../../lib/chatbot/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  // 1. rate limit (shared across instances if Upstash is configured)
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!(await allowRequest(ip))) {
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
  const state = verifyState(parsed.stateToken); // trusted: signed by the server
  const latest = messages[messages.length - 1].content;

  const respond = (r: Omit<ChatResponse, "state">, next: ChatState = state) =>
    NextResponse.json({ ...r, state: signState(next) } satisfies ChatResponse);
  const fallback = () => respond({ reply: buildFallbackReply(latest), type: "fallback", cta: null });

  // 3. safety layer 1: deterministic keywords (no model involved)
  const keywordLevel = assessKeywords(latest);
  if (keywordLevel) {
    return respond({ reply: crisisReplyFor(keywordLevel), type: "crisis", cta: null });
  }

  // 4. safety layer 2: model classifier.
  //    OUTAGE STRATEGY (fail closed): if the classifier cannot run, we do NOT send the message
  //    to the main model. The visitor gets the safe fallback, which includes human contact
  //    options and emergency numbers.
  let safety;
  try {
    safety = await classifySafety(messages);
  } catch (err) {
    console.error("[chat] safety classifier unavailable, failing closed:", err instanceof Error ? err.message : err);
    return fallback();
  }
  if (safety === "urgent") {
    return respond({ reply: crisisReplyFor("imminent"), type: "crisis", cta: null });
  }
  const concern = safety === "concern";

  try {
    // 5. topic (latest message weighted most) + recommendation decision, made on the server
    const visitorTexts = messages.filter((m) => m.role === "user").map((m) => m.content);
    const topic = detectTopic(visitorTexts.slice(-3));
    const recommendation = decideRecommendation({ topic, messages, concern, state });

    // 6. generate
    const reply = await callLLM({
      system: buildSystemPrompt({ recommendation, concern }),
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      maxTokens: CHAT_CONFIG.mainMaxTokens,
      model: CHAT_CONFIG.model,
    });

    // 7. safety layer 4: output validation
    if (!passesOutputChecks(reply)) return fallback();

    // 8. update trusted state (only successful AI replies count)
    const cta = recommendation ? buildCta(recommendation) : null;
    const next: ChatState = { n: state.n + 1, last: cta ? state.n + 1 : state.last };
    return respond({ reply, type: "normal", cta }, next);
  } catch (err) {
    console.error("[chat] error", err instanceof Error ? err.message : err);
    return fallback();
  }
}
