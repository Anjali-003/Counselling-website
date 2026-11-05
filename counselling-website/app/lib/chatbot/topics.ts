// export type TopicId =
//   | "yoga"
//   | "parenting"
//   | "family"
//   | "relationship"
//   | "rehab"
//   | "life-change"
//   | "personal-growth"
//   | "stress-emotional"
//   | "individual"
//   | "unknown";

// // Order matters: on a tie, the earlier topic wins.
// const TOPIC_KEYWORDS: [Exclude<TopicId, "unknown">, string[]][] = [
//   ["yoga", ["yoga", "asana", "pose", "posture", "pranayama", "breathing", "breathe", "meditat", "mindful", "relax", "stretch", "flexib"]],
//   ["parenting", ["parent", "my child", "my son", "my daughter", "my kid", "children", "teenager", "toddler", "bachche", "bacche"]],
//   ["family", ["family", "in-laws", "in laws", "joint family", "my mother", "my father", "siblings"]],
//   ["relationship", ["marriage", "married", "husband", "wife", "spouse", "partner", "relationship", "boyfriend", "girlfriend", "divorce", "couple", "breakup", "break up"]],
//   ["rehab", ["rehabilitation", "psychosocial", "mental illness", "schizophren", "bipolar", "independent living"]],
//   ["life-change", ["relocat", "moving to", "new country", "abroad", "lost my job", "job change", "career change", "retire", "new baby", "transition"]],
//   ["personal-growth", ["confidence", "self-esteem", "self esteem", "self-worth", "motivation", "purpose", "understand myself", "my goals", "habits"]],
//   ["stress-emotional", ["stress", "anxious", "anxiety", "overwhelm", "can't sleep", "cant sleep", "sleep", "worry", "worried", "panic", "burnout", "burned out", "sad", "low mood", "lonely", "angry", "pressure", "tension", "overthink"]],
//   ["individual", ["individual counselling", "individual counseling", "counselling", "counseling", "counsellor", "counselor", "therapy", "therapist"]],
// ];

// export function detectTopic(recentUserText: string): TopicId {
//   const text = recentUserText.toLowerCase();
//   let best: TopicId = "unknown";
//   let bestScore = 0;
//   for (const [topic, words] of TOPIC_KEYWORDS) {
//     const score = words.reduce((n, w) => n + (text.includes(w) ? 1 : 0), 0);
//     if (score > bestScore) {
//       best = topic;
//       bestScore = score;
//     }
//   }
//   return best;
// }












export type TopicId =
  | "yoga"
  | "parenting"
  | "family"
  | "relationship"
  | "rehab"
  | "life-change"
  | "personal-growth"
  | "stress-emotional"
  | "individual"
  | "unknown";

// Order matters: on a tie, the earlier topic wins.
const TOPIC_KEYWORDS: [Exclude<TopicId, "unknown">, string[]][] = [
  ["yoga", ["yoga", "asana", "pose", "posture", "pranayama", "breathing", "breathe", "meditat", "mindful", "relax", "stretch", "flexib"]],
  ["parenting", ["parent", "my child", "my son", "my daughter", "my kid", "children", "teenager", "toddler", "bachche", "bacche"]],
  ["family", ["family", "in-laws", "in laws", "joint family", "my mother", "my father", "siblings"]],
  ["relationship", ["marriage", "married", "husband", "wife", "spouse", "partner", "relationship", "boyfriend", "girlfriend", "divorce", "couple", "breakup", "break up"]],
  ["rehab", ["rehabilitation", "psychosocial", "mental illness", "schizophren", "bipolar", "independent living"]],
  ["life-change", ["relocat", "moving to", "new country", "abroad", "lost my job", "job change", "career change", "retire", "new baby", "transition"]],
  ["personal-growth", ["confidence", "self-esteem", "self esteem", "self-worth", "motivation", "purpose", "understand myself", "my goals", "habits"]],
  ["stress-emotional", ["stress", "anxious", "anxiety", "overwhelm", "can't sleep", "cant sleep", "sleep", "worry", "worried", "panic", "burnout", "burned out", "sad", "depress", "hopeless", "worthless", "low mood", "lonely", "empty", "numb", "i cry", "crying", "grief", "exhausted", "angry", "pressure", "tension", "overthink", "not myself", "mood"]],
  ["individual", ["individual counselling", "individual counseling", "counselling", "counseling", "counsellor", "counselor", "therapy", "therapist"]],
];

// The latest visitor message counts three times as much as earlier ones,
// so the topic follows what the visitor is talking about NOW.
export function detectTopic(visitorTexts: string[]): TopicId {
  if (visitorTexts.length === 0) return "unknown";
  const latest = visitorTexts[visitorTexts.length - 1].toLowerCase();
  const earlier = visitorTexts.slice(0, -1).join(" ").toLowerCase();

  let best: TopicId = "unknown";
  let bestScore = 0;
  for (const [topic, words] of TOPIC_KEYWORDS) {
    const score = words.reduce(
      (n, w) => n + (latest.includes(w) ? 3 : 0) + (earlier.includes(w) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best;
}
