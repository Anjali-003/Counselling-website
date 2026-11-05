// Run with: npm test   (uses tsx, already a devDependency)
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAT_OPTIONS } from "./options";
import { buildCta, decideRecommendation } from "./recommendations";
import { FRESH_STATE } from "./state";
import { detectTopic } from "./topics";

const firstMessage = (content: string) =>
  decideRecommendation({ topic: detectTopic([content]), messages: [{ role: "user", content }], concern: false, state: FRESH_STATE });

test("each guided option leads straight to a professional and the booking form", () => {
  const guided = CHAT_OPTIONS.filter((o) => o.guide);
  assert.equal(guided.length, 5);
  for (const { label } of guided) {
    const rec = firstMessage(label);
    assert.ok(rec, label);
    assert.equal(rec.mode, "direct", label);
    assert.ok(rec.target.slugs.length > 0, label);
    assert.ok(rec.target.service, label);
  }
});

test("'not sure' gets a conversation first, not a card", () => {
  assert.equal(firstMessage("I am not sure which service I need"), null);
});

test("ordinary first messages still get help before any suggestion", () => {
  assert.equal(firstMessage("I have been feeling a bit low lately"), null);
});

test("the card's booking link lands on the form on the Contact & Booking page", () => {
  const rec = firstMessage("I need family or parenting support");
  assert.ok(rec);
  const href = buildCta(rec).bookingHref;
  assert.ok(href.startsWith("/contact?"), href);
  assert.ok(href.endsWith("#booking"), href);
});
