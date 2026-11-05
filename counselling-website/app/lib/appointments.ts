// Server-side validation for the booking form (POST /api/appointments).
// Pure functions only (no database import) so this can be unit-tested without Prisma.
//
// The option lists mirror the client-approved booking form in app/contact/BookingForm.tsx.
// Note: these 10 services are dropdown OPTIONS, not main service categories. The site has two
// categories (Counselling, Yoga & Wellbeing); nothing here creates or stores a category.

export const SERVICE_OPTIONS = [
  "Individual Counselling",
  "Relationship / Marriage Counselling",
  "Family Counselling",
  "Parenting Support",
  "Stress & Emotional Wellbeing",
  "Personal Growth",
  "Rehabilitation / Psychosocial Support",
  "Yoga",
  "Meditation / Relaxation",
  "Not Sure — Please Guide Me",
] as const;

export const PROFESSIONAL_OPTIONS = ["Aravind", "Jyoti Varma", "Lekha Sarojini Amma"] as const;

export type SessionTypeValue = "ONLINE" | "IN_PERSON";

export const SESSION_TYPE_LABELS: Record<SessionTypeValue, string> = {
  ONLINE: "Online",
  IN_PERSON: "In-person (when available)",
};

export type ValidAppointment = {
  name: string;
  age: number | null;
  country: string | null;
  email: string;
  phone: string | null;
  language: string | null;
  service: string;
  professional: string | null;
  sessionType: SessionTypeValue | null;
  availability: string | null;
  message: string | null;
};

export type ValidationResult =
  | { ok: true; data: ValidAppointment }
  | { ok: false; errors: Record<string, string> };

/** Largest request body we will read, in characters. The form itself is well under 5 KB. */
export const MAX_BODY_CHARS = 20_000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s\-().]*$/;
// Control characters, except tab/newline/carriage return which are handled per field.
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

type Field = { value: string | null; error?: string };

/** Optional/required text: undefined, null and blank all mean "not provided". Non-strings are invalid. */
function text(raw: unknown, max: number, opts: { multiline?: boolean } = {}): Field {
  if (raw === undefined || raw === null) return { value: null };
  if (typeof raw !== "string") return { value: null, error: "Invalid value." };
  let s = raw.replace(CONTROL_RE, "");
  if (!opts.multiline) s = s.replace(/[\r\n\t]+/g, " ");
  else s = s.replace(/\r\n?/g, "\n");
  s = s.trim();
  if (!s) return { value: null };
  if (s.length > max) return { value: null, error: `Please keep this under ${max} characters.` };
  return { value: s };
}

export function validateAppointment(input: unknown): ValidationResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, errors: { _form: "Invalid request." } };
  }
  const body = input as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const fail = (key: string, msg: string) => {
    if (!errors[key]) errors[key] = msg;
  };

  // Full name (required)
  const name = text(body.name, 120);
  if (name.error) fail("name", name.error);
  else if (!name.value) fail("name", "Please enter your full name.");

  // Email (required)
  const emailField = text(body.email, 254);
  const email = emailField.value?.toLowerCase() ?? null;
  if (emailField.error || !email || !EMAIL_RE.test(email)) fail("email", "Please enter a valid email.");

  // Service (required, must be one of the 10 approved options)
  const service = text(body.service, 120);
  if (!service.value) fail("service", "Please select a service.");
  else if (!(SERVICE_OPTIONS as readonly string[]).includes(service.value)) fail("service", "Please select a service from the list.");

  // Age (optional, whole number 1-120; the form sends it as a string)
  let age: number | null = null;
  if (body.age !== undefined && body.age !== null && body.age !== "") {
    const raw = typeof body.age === "number" ? String(body.age) : typeof body.age === "string" ? body.age.trim() : null;
    if (raw === null) fail("age", "Please enter a valid age, or leave this blank.");
    else if (raw !== "") {
      if (!/^\d{1,3}$/.test(raw) || Number(raw) < 1 || Number(raw) > 120) fail("age", "Please enter a valid age, or leave this blank.");
      else age = Number(raw);
    }
  }

  // Country, preferred language (optional)
  const country = text(body.country, 80);
  if (country.error) fail("country", country.error);
  const language = text(body.language, 60);
  if (language.error) fail("language", language.error);

  // Phone / WhatsApp (optional)
  const phone = text(body.phone, 30);
  if (phone.error) fail("phone", "Please enter a valid phone or WhatsApp number, or leave this blank.");
  else if (phone.value) {
    const digits = phone.value.replace(/\D/g, "").length;
    if (!PHONE_RE.test(phone.value) || digits < 7 || digits > 20) {
      fail("phone", "Please enter a valid phone or WhatsApp number, or leave this blank.");
    }
  }

  // Preferred professional (optional; blank or the "no preference" label means no preference)
  let professional: string | null = null;
  const prof = text(body.professional, 120);
  if (prof.error) fail("professional", "Please choose a professional from the list.");
  else if (prof.value && !prof.value.toLowerCase().startsWith("no preference")) {
    if ((PROFESSIONAL_OPTIONS as readonly string[]).includes(prof.value)) professional = prof.value;
    else fail("professional", "Please choose a professional from the list.");
  }

  // Session type (optional): accepts the form labels or the stored enum values
  let sessionType: SessionTypeValue | null = null;
  const st = text(body.sessionType, 60);
  if (st.error) fail("sessionType", "Please choose Online or In-person.");
  else if (st.value) {
    const v = st.value.toLowerCase().replace(/[_\s]+/g, "-");
    if (v === "online") sessionType = "ONLINE";
    else if (v === "in-person" || v.startsWith("in-person")) sessionType = "IN_PERSON";
    else fail("sessionType", "Please choose Online or In-person.");
  }

  // Message (optional) and legacy availability (not on the form any more, still accepted if sent)
  const message = text(body.message, 2000, { multiline: true });
  if (message.error) fail("message", message.error);
  const availability = text(body.availability, 300);
  if (availability.error) fail("availability", availability.error);

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name: name.value!,
      age,
      country: country.value,
      email: email!,
      phone: phone.value,
      language: language.value,
      service: service.value!,
      professional,
      sessionType,
      availability: availability.value,
      message: message.value,
    },
  };
}

/** First error message in form order, for the single `error` string the booking page displays. */
export function firstError(errors: Record<string, string>): string {
  const order = ["_form", "name", "age", "country", "phone", "email", "language", "service", "professional", "sessionType", "message", "availability"];
  for (const k of order) if (errors[k]) return errors[k];
  return "Please check your details and try again.";
}

/** Window in which an identical resubmission (same name, email and service) is treated as a duplicate. */
export const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;