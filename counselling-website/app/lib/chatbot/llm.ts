// import { CHAT_CONFIG } from "./config";

// // The ONLY file that knows which LLM provider is used (currently the Anthropic
// // Messages API via fetch). To switch provider, change this file only.

// type LlmMessage = { role: "user" | "assistant"; content: string };

// export async function callLLM(opts: {
//   system: string;
//   messages: LlmMessage[];
//   maxTokens: number;
//   model: string;
// }): Promise<string> {
//   const apiKey = process.env.LLM_API_KEY;
//   if (!apiKey) throw new Error("LLM_API_KEY is not set");

//   const controller = new AbortController();
//   const timer = setTimeout(() => controller.abort(), CHAT_CONFIG.llmTimeoutMs);

//   try {
//     const res = await fetch("https://api.anthropic.com/v1/messages", {
//       method: "POST",
//       headers: {
//         "content-type": "application/json",
//         "x-api-key": apiKey,
//         "anthropic-version": "2023-06-01",
//       },
//       body: JSON.stringify({
//         model: opts.model,
//         max_tokens: opts.maxTokens,
//         system: opts.system,
//         messages: opts.messages,
//       }),
//       signal: controller.signal,
//     });

//     if (!res.ok) throw new Error(`LLM error ${res.status}`);

//     const data = (await res.json()) as {
//       content?: { type: string; text?: string }[];
//     };
//     const text = (data.content ?? [])
//       .filter((b) => b.type === "text")
//       .map((b) => b.text ?? "")
//       .join("")
//       .trim();

//     if (!text) throw new Error("Empty LLM response");
//     return text;
//   } finally {
//     clearTimeout(timer);
//   }
// }







import { CHAT_CONFIG } from "./config";

// The ONLY file that knows which LLM provider is used (currently Google Gemini
// via the generateContent REST API). To switch provider, change this file only.

type LlmMessage = { role: "user" | "assistant"; content: string };

/** Thrown when Gemini refuses to answer or blocks the input for safety reasons. */
export class LlmBlockedError extends Error {}

const BLOCKED_FINISH = new Set(["SAFETY", "PROHIBITED_CONTENT", "BLOCKLIST", "SPII", "IMAGE_SAFETY"]);

// Keep Gemini's own filters from blocking normal wellbeing conversations.
// Real safety is handled by our own layers (keywords, classifier, output check).
const SAFETY_SETTINGS = [
  "HARM_CATEGORY_HARASSMENT",
  "HARM_CATEGORY_HATE_SPEECH",
  "HARM_CATEGORY_SEXUALLY_EXPLICIT",
  "HARM_CATEGORY_DANGEROUS_CONTENT",
].map((category) => ({ category, threshold: "BLOCK_ONLY_HIGH" }));

export async function callLLM(opts: {
  system: string;
  messages: LlmMessage[];
  maxTokens: number;
  model: string;
  temperature?: number;
}): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY ?? process.env.LLM_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

  // Gemini uses the role "model" instead of "assistant", and prefers alternating roles.
  const contents: { role: "user" | "model"; parts: { text: string }[] }[] = [];
  for (const m of opts.messages) {
    const role = m.role === "assistant" ? "model" : "user";
    const last = contents[contents.length - 1];
    if (last && last.role === role) last.parts[0].text += `\n${m.content}`;
    else contents.push({ role, parts: [{ text: m.content }] });
  }

  const generationConfig: Record<string, unknown> = {
    maxOutputTokens: opts.maxTokens,
    temperature: opts.temperature ?? 0.6,
  };
  // Optional: turn off "thinking" on models that allow it (e.g. 2.5 Flash) for faster, cheaper replies.
  if (process.env.LLM_DISABLE_THINKING === "true") {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CHAT_CONFIG.llmTimeoutMs);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(opts.model)}:generateContent`,
      {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: opts.system }] },
          contents,
          generationConfig,
          safetySettings: SAFETY_SETTINGS,
        }),
        signal: controller.signal,
      },
    );

    if (!res.ok) throw new Error(`Gemini error ${res.status}`);

    const data = (await res.json()) as {
      promptFeedback?: { blockReason?: string };
      candidates?: {
        finishReason?: string;
        content?: { parts?: { text?: string; thought?: boolean }[] };
      }[];
    };

    if (data.promptFeedback?.blockReason) throw new LlmBlockedError(data.promptFeedback.blockReason);

    const candidate = data.candidates?.[0];
    if (!candidate) throw new LlmBlockedError("no candidates");
    if (candidate.finishReason && BLOCKED_FINISH.has(candidate.finishReason)) {
      throw new LlmBlockedError(candidate.finishReason);
    }

    const text = (candidate.content?.parts ?? [])
      .filter((p) => !p.thought)
      .map((p) => p.text ?? "")
      .join("")
      .trim();

    if (!text) throw new Error("Empty Gemini response");
    return text;
  } finally {
    clearTimeout(timer);
  }
}
