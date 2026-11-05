"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRightIcon, CaretDownIcon, CheckCircleIcon, LockKeyIcon, SpinnerGapIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { btn, btnArrow, card, formError, formHint, formInput, formLabel, formSelect, formTextarea, h2, h4, lead, textLink } from "../components/ui/styles";

// Booking form options, exactly as supplied in the client's website.docx (Page 4 — Contact & Booking → Booking Form).
const serviceOptions = [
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
];
const professionalOptions = ["Aravind", "Jyoti Varma", "Lekha Sarojini Amma"];
const noPreferenceLabel = "No preference — please guide me";
const sessionTypes = ["Online", "In-person — when available"];
const messagePlaceholder = "Please briefly tell us what kind of support you are looking for.";

// Service cards and the chatbot pass more detailed service names in ?service=…. Map them onto the options above so
// those links pre-select a service. "Life Changes & Adjustment" has no matching option in the client's list, so it
// leaves the dropdown unselected.
const legacyServiceMap: Record<string, string> = {
  "Relationship & Marriage Counselling": "Relationship / Marriage Counselling",
  "Relationship & Marriage": "Relationship / Marriage Counselling",
  "Personal Growth & Self-Understanding": "Personal Growth",
  "Rehabilitation & Psychosocial Support": "Rehabilitation / Psychosocial Support",
  "Individual Yoga": "Yoga",
  "Breathing Techniques": "Yoga",
  "Stress Management (Yoga)": "Yoga",
  "General Wellbeing": "Yoga",
  "Beginners Yoga": "Yoga",
  "Yoga for Older Adults": "Yoga",
  Relaxation: "Meditation / Relaxation",
  "Meditation & Mindfulness": "Meditation / Relaxation",
};
const presetServiceFor = (raw: string | null) => {
  const v = raw ?? "";
  if (serviceOptions.includes(v)) return v;
  return legacyServiceMap[v] ?? "";
};

// Field keys in page order — used to move focus to the first invalid field.
const fieldOrder = ["name", "age", "phone", "email", "service"];

function Fieldset({ step, legend, hint, children }: { step: number; legend: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="flex items-center gap-3 p-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[0.9375rem] font-semibold text-white">{step}</span>
          <span className={`${h4} text-ink`}>{legend}</span>
        </legend>
        {hint && <p className="mt-2 text-[0.9375rem] text-muted sm:pl-11">{hint}</p>}
        <div className="mt-6 space-y-5">{children}</div>
      </fieldset>
    </div>
  );
}

function SelectWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <CaretDownIcon size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  );
}

function Form({ presetService, presetProfessional }: { presetService: string; presetProfessional: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  // The confirmation is much shorter than the form, so scroll to it only after it has replaced the form.
  useEffect(() => {
    if (submitted) rootRef.current?.scrollIntoView({ block: "center" });
  }, [submitted]);

  const value = (form: HTMLFormElement, key: string) =>
    (form.elements.namedItem(key) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value.trim();

  function validate(form: HTMLFormElement) {
    const errs: Record<string, string> = {};
    const name = value(form, "name");
    const age = value(form, "age");
    const phone = value(form, "phone");
    const email = value(form, "email");
    const service = value(form, "service");
    if (!name) errs.name = "Please enter your full name.";
    if (age && (!/^\d{1,3}$/.test(age) || Number(age) < 1 || Number(age) > 120)) errs.age = "Please enter a valid age, or leave this blank.";
    if (phone && (!/^[+\d][\d\s\-().]*$/.test(phone) || phone.replace(/\D/g, "").length < 7))
      errs.phone = "Please enter a valid phone or WhatsApp number, or leave this blank.";
    if (!email || !/\S+@\S+\.\S+/.test(email)) errs.email = "Please enter a valid email.";
    if (!service) errs.service = "Please select a service.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Move focus to the first invalid field
      const first = fieldOrder.find((k) => errs[k]);
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setServerError("");
    setSubmitting(true);

    const age = value(form, "age");
    const country = value(form, "country");
    const language = value(form, "language");
    const sessionType = (new FormData(form).get("sessionType") as string | null) ?? "";

    // The API stores every field in its own column, so the message is sent exactly as the visitor typed it.
    const data = {
      name: value(form, "name"),
      email: value(form, "email"),
      phone: value(form, "phone"),
      service: value(form, "service"),
      professional: value(form, "professional"),
      message: value(form, "message"),
      age,
      country,
      language,
      sessionType,
    };

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setServerError(j.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setServerError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Clear a field's error as soon as the visitor edits it.
  function handleChange(e: React.FormEvent<HTMLFormElement>) {
    const key = (e.target as HTMLInputElement).name;
    if (key && errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`book-${key}-error`} className={formError}>
        {errors[key]}
      </p>
    ) : null;
  const invalidProps = (key: string) =>
    errors[key] ? { "aria-invalid": true as const, "aria-describedby": `book-${key}-error` } : {};

  if (submitted) {
    return (
      <motion.div
        ref={rootRef}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        className={`${card} p-7 sm:p-12`}
        role="status"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white">
          <CheckCircleIcon size={36} weight="light" aria-hidden />
        </span>
        <h3 className={`${h2} mt-7 text-ink`}>Request received</h3>
        <p className={`${lead} mt-4 max-w-lg`}>
          Thank you for submitting your appointment request. A member of our team will be in touch to confirm availability and arrange your
          session.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={btn.primary}>
            Return to Home
          </Link>
          <Link href="/services#how-it-works" className={btn.outline}>
            What happens next
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div ref={rootRef} className={`${card} p-6 sm:p-10`}>
      <p className="mb-8 text-[0.9375rem] text-muted">
        Fields marked <span className="text-primary">*</span> are required.
      </p>
      <form onSubmit={handleSubmit} onChange={handleChange} className="space-y-8" noValidate>
        <Fieldset step={1} legend="Personal Information">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={formLabel} htmlFor="book-name">
                Full Name <span className="text-primary">*</span>
              </label>
              <input
                id="book-name"
                name="name"
                type="text"
                maxLength={120}
                autoComplete="name"
                required
                className={formInput}
                placeholder="Your full name"
                {...invalidProps("name")}
              />
              {fieldError("name")}
            </div>
            <div>
              <label className={formLabel} htmlFor="book-age">
                Age <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="book-age"
                name="age"
                type="text"
                inputMode="numeric"
                maxLength={3}
                autoComplete="off"
                className={formInput}
                {...invalidProps("age")}
              />
              {fieldError("age")}
            </div>
            <div>
              <label className={formLabel} htmlFor="book-country">
                Country
              </label>
              <input id="book-country" name="country" type="text" maxLength={80} autoComplete="country-name" className={formInput} />
            </div>
            <div>
              <label className={formLabel} htmlFor="book-phone">
                Phone / WhatsApp
              </label>
              <input
                id="book-phone"
                name="phone"
                type="tel"
                maxLength={30}
                autoComplete="tel"
                className={formInput}
                {...invalidProps("phone")}
              />
              {fieldError("phone")}
            </div>
            <div>
              <label className={formLabel} htmlFor="book-email">
                Email <span className="text-primary">*</span>
              </label>
              <input
                id="book-email"
                name="email"
                type="email"
                maxLength={200}
                autoComplete="email"
                required
                className={formInput}
                placeholder="you@example.com"
                {...invalidProps("email")}
              />
              {fieldError("email")}
            </div>
            <div>
              <label className={formLabel} htmlFor="book-language">
                Preferred Language
              </label>
              <input id="book-language" name="language" type="text" maxLength={60} autoComplete="language" className={formInput} />
            </div>
          </div>
        </Fieldset>

        <Fieldset step={2} legend="Service Required">
          <div>
            <label className={formLabel} htmlFor="book-service">
              Service Required <span className="text-primary">*</span>
            </label>
            <SelectWrap>
              <select id="book-service" name="service" required className={formSelect} defaultValue={presetService} {...invalidProps("service")}>
                <option value="" disabled>
                  Select a service…
                </option>
                {serviceOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </SelectWrap>
            {fieldError("service")}
          </div>

          <div>
            <label className={formLabel} htmlFor="book-professional">
              Preferred Professional
            </label>
            <SelectWrap>
              <select id="book-professional" name="professional" className={formSelect} defaultValue={presetProfessional}>
                {professionalOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
                {/* Empty value keeps "no preference" stored as blank, as before. */}
                <option value="">{noPreferenceLabel}</option>
              </select>
            </SelectWrap>
            <p className={formHint}>
              Not sure?{" "}
              <Link href="/about#aravind" className={textLink}>
                Meet our team
              </Link>{" "}
              — or leave it to us.
            </p>
          </div>
        </Fieldset>

        <Fieldset step={3} legend="Session Type">
          <div className="grid gap-3 sm:grid-cols-2">
            {sessionTypes.map((t) => (
              <label
                key={t}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line-strong bg-surface px-4 py-3 text-ink transition-[border-color,background-color,box-shadow] duration-200 hover:border-primary-soft has-[:checked]:border-primary has-[:checked]:bg-tint has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary-soft/20"
              >
                <input type="radio" name="sessionType" value={t} className="h-4.5 w-4.5 shrink-0 cursor-pointer accent-primary" />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </Fieldset>

        <Fieldset step={4} legend="Message">
          <div>
            <label className={formLabel} htmlFor="book-message">
              Message
            </label>
            <textarea id="book-message" name="message" className={formTextarea} rows={4} maxLength={1500} placeholder={messagePlaceholder} />
            <p className={formHint}>Only share what you feel comfortable with at this stage.</p>
          </div>
        </Fieldset>

        {serverError && (
          <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
            <WarningCircleIcon size={18} className="mt-px shrink-0" aria-hidden />
            {serverError}
          </div>
        )}

        <div className="border-t border-line pt-8">
          <button type="submit" disabled={submitting} className={`${btn.primary} w-full sm:w-auto sm:px-10`}>
            {submitting && <SpinnerGapIcon size={18} className="animate-spin motion-reduce:animate-none" aria-hidden />}
            {submitting ? "Sending…" : "Request an Appointment"}
            {!submitting && <ArrowRightIcon size={16} className={btnArrow} aria-hidden />}
          </button>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <LockKeyIcon size={16} aria-hidden className="shrink-0 text-primary" /> Your details are kept confidential.
          </p>
        </div>
      </form>
    </div>
  );
}

/** Reads ?service= and ?professional=. The key re-applies them when a link on this same page changes them. */
export default function BookingForm() {
  const params = useSearchParams();
  const presetService = presetServiceFor(params.get("service"));
  const professional = params.get("professional") ?? "";
  const presetProfessional = professionalOptions.includes(professional) ? professional : "";

  return <Form key={`${presetService}|${presetProfessional}`} presetService={presetService} presetProfessional={presetProfessional} />;
}
