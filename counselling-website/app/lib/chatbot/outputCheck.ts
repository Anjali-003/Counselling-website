// LAYER 4: scan the model's reply before it reaches the visitor.
// Returns false if the reply must be replaced by the safe fallback.

const DIAGNOSIS = new RegExp(
  "\\byou (?:have|are suffering from|probably have|might have|may have|likely have|seem to have|are experiencing)\\s+(?:an? )?(?:clinical )?(?:depression|anxiety disorder|bipolar|ptsd|ocd|adhd|schizophrenia|panic disorder|insomnia|a disorder)",
  "i",
);
const YOU_ARE_LABEL = /\byou(?:'re| are)\s+(?:clinically\s+)?(?:depressed|bipolar|mentally ill|suffering from)/i;
const MEDICATION = /\b(?:take|taking|start|stop|increase|reduce|skip)\b[^.]{0,40}\b(?:mg|tablets?|pills?|medication|medicine|antidepressants?|sertraline|fluoxetine|escitalopram|alprazolam|clonazepam|lorazepam)\b/i;
const GUARANTEE = /\b(?:guarantee[sd]?|100%|will (?:definitely )?cure|completely cure|permanently cure)\b/i;
const PRICE = /(?:₹|rs\.?|inr)\s?\d|\b\d[\d,]*\s?(?:rupees|rs\b|inr\b)/i;
const URL_OR_PHONE = /https?:\/\/|www\.|\+?\d[\d\s-]{8,}\d/;
const CLAIMS_HUMAN_PRO = /\bi(?:'m| am) (?:a |your )?(?:licensed |qualified )?(?:counsellor|counselor|therapist|psychologist|doctor|human)\b/i;

export function passesOutputChecks(reply: string): boolean {
  if (reply.length > 2500) return false;
  return !(
    DIAGNOSIS.test(reply) ||
    YOU_ARE_LABEL.test(reply) ||
    MEDICATION.test(reply) ||
    GUARANTEE.test(reply) ||
    PRICE.test(reply) ||
    URL_OR_PHONE.test(reply) ||
    CLAIMS_HUMAN_PRO.test(reply)
  );
}
