// import { CHAT_CONFIG } from "./config";
// import { getProfessional } from "./knowledge";
// import type { TopicId } from "./topics";
// import type { ChatTurn, Cta, CtaProfessional } from "./types";

// // Service titles MUST match the option values in app/booking/page.tsx.
// type Target = { slugs: string[]; service: string };

// function targetFor(topic: TopicId, text: string): Target {
//   const t = text.toLowerCase();
//   switch (topic) {
//     case "yoga": {
//       let service = "Individual Yoga";
//       if (/older|elderly|senior|aged|grandparent/.test(t)) service = "Yoga for Older Adults";
//       else if (/beginner|never done|first time/.test(t)) service = "Beginners Yoga";
//       else if (/breath|pranayama/.test(t)) service = "Breathing Techniques";
//       else if (/meditat|mindful/.test(t)) service = "Meditation & Mindfulness";
//       else if (/relax/.test(t)) service = "Relaxation";
//       return { slugs: ["lekha-sarojini-amma"], service };
//     }
//     case "parenting":
//       return { slugs: ["aravind"], service: "Parenting Support" };
//     case "family":
//       return { slugs: ["aravind"], service: "Family Counselling" };
//     case "relationship":
//       return { slugs: ["aravind", "jyoti-varma"], service: "Relationship & Marriage Counselling" };
//     case "rehab":
//       return { slugs: ["aravind", "jyoti-varma"], service: "Rehabilitation & Psychosocial Support" };
//     case "life-change":
//       return { slugs: ["jyoti-varma"], service: "Life Changes & Adjustment" };
//     case "personal-growth":
//       return { slugs: ["jyoti-varma"], service: "Personal Growth & Self-Understanding" };
//     case "stress-emotional":
//       return { slugs: ["jyoti-varma"], service: "Stress & Emotional Wellbeing" };
//     case "individual":
//       return { slugs: ["jyoti-varma", "aravind"], service: "Individual Counselling" };
//     default:
//       // unknown topic but the visitor needs a human: show the counselling team, no preset service
//       return { slugs: ["jyoti-varma", "aravind"], service: "" };
//   }
// }

// const ASK_RE =
//   /\b(book|booking|appointment|consult|talk to (?:someone|a|your)|speak to|who (?:should|can)|which (?:professional|counsellor|counselor)|fees?|price|cost|how much)\b/i;
// const HIGH_RISK_RE =
//   /\b(abus\w*|trauma\w*|violen\w*|harass\w*|assault\w*|hopeless|worthless|panic attacks?|for (?:months|years)|for a long time|since childhood|can't cope|cant cope)\b/i;

// export type Recommendation = { mode: "soft" | "direct"; topic: TopicId; target: Target };

// export function decideRecommendation(input: {
//   topic: TopicId;
//   messages: ChatTurn[]; // includes the latest visitor message as the last item
//   concern: boolean;
// }): Recommendation | null {
//   const { topic, messages, concern } = input;
//   const latest = messages[messages.length - 1].content;
//   const recentUserText = messages
//     .filter((m) => m.role === "user")
//     .slice(-4)
//     .map((m) => m.content)
//     .join(" ");

//   const assistantIdx = messages
//     .map((m, i) => (m.role === "assistant" ? i : -1))
//     .filter((i) => i >= 0);
//   const assistantTurns = assistantIdx.length;

//   // how many assistant replies since the last one that showed a card
//   let lastSuggestedPos = -1;
//   assistantIdx.forEach((msgIdx, pos) => {
//     if (messages[msgIdx].suggested) lastSuggestedPos = pos;
//   });
//   const turnsSince = lastSuggestedPos === -1 ? Infinity : assistantTurns - 1 - lastSuggestedPos;

//   const explicitAsk = ASK_RE.test(latest);
//   const needsHuman = concern || HIGH_RISK_RE.test(recentUserText);

//   const make = (mode: "soft" | "direct"): Recommendation => ({
//     mode,
//     topic,
//     target: targetFor(topic, recentUserText),
//   });

//   if (explicitAsk) return make("direct");
//   if (needsHuman) return turnsSince >= 2 ? make("direct") : null;

//   if (
//     topic !== "unknown" &&
//     assistantTurns >= CHAT_CONFIG.minAssistantTurnsBeforeSuggest &&
//     turnsSince >= CHAT_CONFIG.suggestionCooldownTurns
//   ) {
//     return make("soft");
//   }
//   return null;
// }

// export function buildCta(rec: Recommendation): Cta {
//   const professionals: CtaProfessional[] = rec.target.slugs
//     .map((slug) => getProfessional(slug))
//     .filter((p): p is NonNullable<typeof p> => Boolean(p))
//     .map((p) => ({ slug: p.slug, name: p.name, title: p.title, line: p.line }));

//   const params = new URLSearchParams();
//   if (rec.target.service) params.set("service", rec.target.service);
//   if (professionals.length === 1) params.set("professional", professionals[0].name);
//   const qs = params.toString();

//   const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
//   const waText = `Hello, I'd like to know more about ${rec.target.service || "your services"}${
//     professionals.length === 1 ? ` with ${professionals[0].name}` : ""
//   }.`;

//   return {
//     mode: rec.mode,
//     professionals,
//     bookingHref: qs ? `/booking?${qs}` : "/booking",
//     whatsappHref: wa ? `https://wa.me/${wa}?text=${encodeURIComponent(waText)}` : null,
//   };
// }











import { CHAT_CONFIG } from "./config";
import { getProfessional } from "./knowledge";
import type { TopicId } from "./topics";
import type { ChatState } from "./state";
import type { ChatTurn, Cta, CtaProfessional } from "./types";

// Service titles MUST match the option values in app/booking/page.tsx.
type Target = { slugs: string[]; service: string };

function targetFor(topic: TopicId, text: string): Target {
  const t = text.toLowerCase();
  switch (topic) {
    case "yoga": {
      let service = "Individual Yoga";
      if (/older|elderly|senior|aged|grandparent/.test(t)) service = "Yoga for Older Adults";
      else if (/beginner|never done|first time/.test(t)) service = "Beginners Yoga";
      else if (/breath|pranayama/.test(t)) service = "Breathing Techniques";
      else if (/meditat|mindful/.test(t)) service = "Meditation & Mindfulness";
      else if (/relax/.test(t)) service = "Relaxation";
      return { slugs: ["lekha-sarojini-amma"], service };
    }
    case "parenting":
      return { slugs: ["aravind"], service: "Parenting Support" };
    case "family":
      return { slugs: ["aravind"], service: "Family Counselling" };
    case "relationship":
      return { slugs: ["aravind", "jyoti-varma"], service: "Relationship & Marriage Counselling" };
    case "rehab":
      return { slugs: ["aravind", "jyoti-varma"], service: "Rehabilitation & Psychosocial Support" };
    case "life-change":
      return { slugs: ["jyoti-varma"], service: "Life Changes & Adjustment" };
    case "personal-growth":
      return { slugs: ["jyoti-varma"], service: "Personal Growth & Self-Understanding" };
    case "stress-emotional":
      return { slugs: ["jyoti-varma"], service: "Stress & Emotional Wellbeing" };
    case "individual":
      return { slugs: ["jyoti-varma", "aravind"], service: "Individual Counselling" };
    default:
      // unknown topic but the visitor needs a human: show the counselling team, no preset service
      return { slugs: ["jyoti-varma", "aravind"], service: "" };
  }
}

const ASK_RE =
  /\b(book|booking|appointment|consult|talk to (?:someone|a|your)|speak to|who (?:should|can)|which (?:professional|counsellor|counselor)|fees?|price|cost|how much)\b/i;
const HIGH_RISK_RE =
  /\b(abus\w*|trauma\w*|violen\w*|harass\w*|assault\w*|hopeless|worthless|panic attacks?|for (?:months|years)|for a long time|since childhood|can't cope|cant cope)\b/i;

export type Recommendation = { mode: "soft" | "direct"; topic: TopicId; target: Target };

export function decideRecommendation(input: {
  topic: TopicId;
  messages: ChatTurn[]; // includes the latest visitor message as the last item
  concern: boolean;
  state: ChatState; // trusted (signed) state: how many AI replies so far, and when a card last appeared
}): Recommendation | null {
  const { topic, messages, concern, state } = input;
  const latest = messages[messages.length - 1].content;
  const recentUserText = messages
    .filter((m) => m.role === "user")
    .slice(-4)
    .map((m) => m.content)
    .join(" ");

  const assistantTurns = state.n;
  const turnsSince = state.last === 0 ? Infinity : state.n - state.last;

  const explicitAsk = ASK_RE.test(latest);
  const needsHuman = concern || HIGH_RISK_RE.test(recentUserText);

  const make = (mode: "soft" | "direct"): Recommendation => ({
    mode,
    topic,
    target: targetFor(topic, recentUserText),
  });

  if (explicitAsk) return make("direct");
  if (needsHuman) return turnsSince >= 2 ? make("direct") : null;

  if (
    topic !== "unknown" &&
    assistantTurns >= CHAT_CONFIG.minAssistantTurnsBeforeSuggest &&
    turnsSince >= CHAT_CONFIG.suggestionCooldownTurns
  ) {
    return make("soft");
  }
  return null;
}

export function buildCta(rec: Recommendation): Cta {
  const professionals: CtaProfessional[] = rec.target.slugs
    .map((slug) => getProfessional(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({ slug: p.slug, name: p.name, title: p.title, line: p.line }));

  const params = new URLSearchParams();
  if (rec.target.service) params.set("service", rec.target.service);
  if (professionals.length === 1) params.set("professional", professionals[0].name);
  const qs = params.toString();

  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const waText = `Hello, I'd like to know more about ${rec.target.service || "your services"}${
    professionals.length === 1 ? ` with ${professionals[0].name}` : ""
  }.`;

  return {
    mode: rec.mode,
    professionals,
    bookingHref: qs ? `/booking?${qs}` : "/booking",
    whatsappHref: wa ? `https://wa.me/${wa}?text=${encodeURIComponent(waText)}` : null,
  };
}
