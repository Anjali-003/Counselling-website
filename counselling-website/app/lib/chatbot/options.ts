import { bookingHref } from "../site";

// The chatbot's opening options, exactly as supplied in the client's website.docx (Page 1 — Chatbot).
// `guide` options name a clear need, so the reply shows the matching professional and booking link straight away.
export const CHAT_OPTIONS: { label: string; href?: string; guide?: boolean }[] = [
  { label: "I am looking for individual counselling", guide: true },
  { label: "I need relationship or marriage counselling", guide: true },
  { label: "I need family or parenting support", guide: true },
  { label: "I am feeling stressed or emotionally overwhelmed", guide: true },
  { label: "I want yoga or relaxation support", guide: true },
  { label: "I would like to know about your professionals", href: "/about#aravind" },
  { label: "I want to book a session", href: bookingHref() },
  { label: "I am not sure which service I need" },
];

export const isGuidedOption = (text: string) => CHAT_OPTIONS.some((o) => o.guide && o.label === text.trim());
