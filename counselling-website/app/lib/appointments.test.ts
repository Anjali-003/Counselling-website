// Run with: npm test   (uses tsx, already a devDependency)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SERVICE_OPTIONS, PROFESSIONAL_OPTIONS, validateAppointment, firstError } from "./appointments";

const valid = {
  name: "Asha Rao",
  age: "34",
  country: "India",
  phone: "+91 98765 43210",
  email: "Asha@Example.com",
  language: "Hindi",
  service: "Individual Counselling",
  professional: "Jyoti Varma",
  sessionType: "In-person — when available",
  message: "Hello",
};

test("accepts a full submission and normalises it", () => {
  const r = validateAppointment(valid);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.data.email, "asha@example.com");
    assert.equal(r.data.age, 34);
    assert.equal(r.data.sessionType, "IN_PERSON");
    assert.equal(r.data.country, "India");
    assert.equal(r.data.language, "Hindi");
    assert.equal(r.data.professional, "Jyoti Varma");
  }
});

test("only name, email and service are required; blanks become null", () => {
  const r = validateAppointment({ name: "A", email: "a@b.co", service: "Yoga", age: "", country: "", phone: "", language: "", professional: "", sessionType: "", message: "" });
  assert.ok(r.ok);
  if (r.ok) assert.deepEqual([r.data.age, r.data.country, r.data.phone, r.data.language, r.data.professional, r.data.sessionType, r.data.message], Array(7).fill(null));
});

test("all 10 approved services are accepted, anything else is rejected", () => {
  assert.equal(SERVICE_OPTIONS.length, 10);
  for (const s of SERVICE_OPTIONS) assert.ok(validateAppointment({ ...valid, service: s }).ok, s);
  const bad = validateAppointment({ ...valid, service: "Life Changes & Adjustment" });
  assert.ok(!bad.ok);
});

test("every service and professional option is also on the booking page (drift guard)", () => {
  const page = readFileSync(new URL("../contact/BookingForm.tsx", import.meta.url), "utf8");
  for (const s of [...SERVICE_OPTIONS, ...PROFESSIONAL_OPTIONS]) assert.ok(page.includes(`"${s}"`), s);
});

test("session type: label, enum value and No-preference handling", () => {
  const t = (sessionType: unknown) => validateAppointment({ ...valid, sessionType });
  for (const [input, want] of [["Online", "ONLINE"], ["online", "ONLINE"], ["ONLINE", "ONLINE"], ["IN_PERSON", "IN_PERSON"], ["In-person — when available", "IN_PERSON"]] as const) {
    const r = t(input);
    assert.ok(r.ok && r.data.sessionType === want, String(input));
  }
  assert.ok(!t("Telepathy").ok);
  assert.ok(!t(5).ok);
});

test("professional: no-preference label means null; unknown names are rejected", () => {
  const r = validateAppointment({ ...valid, professional: "No preference — please guide me" });
  assert.ok(r.ok && r.data.professional === null);
  assert.ok(!validateAppointment({ ...valid, professional: "Someone Else" }).ok);
});

test("invalid values are rejected with per-field errors", () => {
  const cases: [string, unknown][] = [
    ["name", ""], ["name", "   "], ["name", 42], ["name", "x".repeat(121)],
    ["email", "nope"], ["email", "a@b"], ["email", "a b@c.de"], ["email", null], ["email", ["a@b.co"]],
    ["age", "0"], ["age", "121"], ["age", "abc"], ["age", "12.5"], ["age", "-3"], ["age", {}],
    ["phone", "abc"], ["phone", "123"], ["phone", "1".repeat(31)],
    ["country", "x".repeat(81)], ["language", "x".repeat(61)], ["message", "x".repeat(2001)],
    ["country", { a: 1 }], ["message", 5],
  ];
  for (const [k, v] of cases) {
    const r = validateAppointment({ ...valid, [k]: v });
    assert.ok(!r.ok, `${k}=${JSON.stringify(v)} should fail`);
    if (!r.ok) assert.ok(r.errors[k], `${k} error present`);
  }
});

test("non-object bodies are rejected", () => {
  for (const b of [null, undefined, "x", 5, [], [valid]]) assert.ok(!validateAppointment(b).ok);
});

test("numeric age is accepted; control characters are stripped; newlines kept in message only", () => {
  const r = validateAppointment({ ...valid, age: 40, name: "A\u0000sha\nRao", message: "line1\r\nline2\u0007" });
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.data.age, 40);
    assert.equal(r.data.name, "Asha Rao");
    assert.equal(r.data.message, "line1\nline2");
  }
});

test("firstError returns a readable single message", () => {
  const r = validateAppointment({ ...valid, email: "bad", age: "0" });
  assert.ok(!r.ok);
  if (!r.ok) assert.equal(firstError(r.errors), "Please enter a valid age, or leave this blank.");
});
