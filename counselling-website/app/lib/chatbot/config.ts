// export const CHAT_CONFIG = {
//   // input limits
//   maxMessageChars: 800,
//   maxHistory: 12,
//   maxMessagesPerRequest: 40,

//   // rate limit (per IP)
//   rateWindowMs: 10 * 60 * 1000,
//   rateMax: 30,

//   // professional suggestions
//   minAssistantTurnsBeforeSuggest: 2, // visitor gets at least 2 helpful replies first
//   suggestionCooldownTurns: 4, // assistant replies between two suggestions

//   // LLM
//   llmTimeoutMs: 20000,
//   mainMaxTokens: 400,
//   model: process.env.LLM_MODEL ?? "claude-haiku-4-5-20251001",
//   classifierModel:
//     process.env.LLM_CLASSIFIER_MODEL ??
//     process.env.LLM_MODEL ??
//     "claude-haiku-4-5-20251001",
// };

// // VERIFY these numbers before launch.
// export const EMERGENCY = {
//   nationalEmergency: "112",
//   teleManas: "14416",
// };











// export const CHAT_CONFIG = {
//   // input limits
//   maxMessageChars: 800,
//   maxHistory: 12,
//   maxMessagesPerRequest: 40,

//   // rate limit (per IP)
//   rateWindowMs: 10 * 60 * 1000,
//   rateMax: 30,

//   // professional suggestions
//   minAssistantTurnsBeforeSuggest: 2, // visitor gets at least 2 helpful replies first
//   suggestionCooldownTurns: 4, // assistant replies between two suggestions

//   // LLM
//   llmTimeoutMs: 20000,
//   mainMaxTokens: 1024, // generous: Gemini 'thinking' tokens count towards this limit
//   model: process.env.LLM_MODEL ?? "gemini-2.5-flash",
//   classifierModel:
//     process.env.LLM_CLASSIFIER_MODEL ??
//     process.env.LLM_MODEL ??
//     "gemini-2.5-flash",
// };

// // VERIFY these numbers before launch.
// export const EMERGENCY = {
//   nationalEmergency: "112",
//   teleManas: "14416",
// };






export const CHAT_CONFIG = {
  // input limits
  maxMessageChars: 800,
  maxHistory: 12,
  maxMessagesPerRequest: 40,

  // rate limit (per IP)
  rateWindowMs: 10 * 60 * 1000,
  rateMax: 30,

  // professional suggestions
  minAssistantTurnsBeforeSuggest: 2, // visitor gets at least 2 helpful replies first
  suggestionCooldownTurns: 4, // assistant replies between two suggestions

  // LLM
  llmTimeoutMs: 15000,
  mainMaxTokens: 2048, // generous: Gemini 'thinking' tokens count towards this limit
  model: process.env.LLM_MODEL ?? "gemini-3.5-flash",
  // faster, cheaper model for the safety classifier
  classifierModel: process.env.LLM_CLASSIFIER_MODEL ?? "gemini-3.1-flash-lite",
  // used automatically if the main model is overloaded (503) or rate-limited
  fallbackModel: process.env.LLM_FALLBACK_MODEL ?? "gemini-3.1-flash-lite",
  // optional: "low" makes Gemini 3 models answer faster (leave empty if you get API errors)
  thinkingLevel: process.env.LLM_THINKING_LEVEL ?? "",
};

// VERIFY these numbers before launch.
export const EMERGENCY = {
  nationalEmergency: "112",
  teleManas: "14416",
  womenHelpline: "181",
};
