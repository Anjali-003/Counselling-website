"use client";
import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRightIcon, CaretDownIcon, CheckCircleIcon, LockKeyIcon, PhoneIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { site } from "../lib/site";
import PageHero from "../components/ui/PageHero";
import Pending from "../components/ui/Pending";
import {
  btn,
  btnArrow,
  card,
  formError,
  formHint,
  formInput,
  formLabel,
  formSelect,
  formTextarea,
  section,
  wrap,
  wrapNarrow,
} from "../components/ui/styles";

// Option values MUST stay in sync with app/lib/chatbot/recommendations.ts.
const counsellingServices = [
  "Individual Counselling",
  "Relationship & Marriage Counselling",
  "Family Counselling",
  "Parenting Support",
  "Stress & Emotional Wellbeing",
  "Life Changes & Adjustment",
  "Personal Growth & Self-Understanding",
  "Rehabilitation & Psychosocial Support",
];

const yogaServices = [
  "Individual Yoga",
  "Relaxation",
  "Breathing Techniques",
  "Stress Management (Yoga)",
  "Meditation & Mindfulness",
  "General Wellbeing",
  "Beginners Yoga",
  "Yoga for Older Adults",
];

const allServices = [...counsellingServices, ...yogaServices];
const professionalOptions = ["Aravind", "Jyoti Varma", "Lekha Sarojini Amma"];
const availabilityChips = ["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekends", "Online", "In person"];

function Fieldset({ step, legend, hint, children }: { step: number; legend: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border pt-8 first:border-t-0 first:pt-0">
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="flex items-center gap-3 p-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-mist font-serif text-sm text-brand-deep">{step}</span>
          <span className="font-serif text-xl text-charcoal">{legend}</span>
        </legend>
        {hint && <p className="mt-2 text-[0.9rem] text-text-muted sm:pl-11">{hint}</p>}
        <div className="mt-6 space-y-5">{children}</div>
      </fieldset>
    </div>
  );
}

function SelectWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <CaretDownIcon size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-muted" aria-hidden />
    </div>
  );
}

function BookingForm() {
  const params = useSearchParams();
  const presetService = allServices.includes(params.get("service") ?? "") ? params.get("service")! : "";
  const presetProfessional = professionalOptions.includes(params.get("professional") ?? "") ? params.get("professional")! : "";

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const availabilityRef = useRef<HTMLInputElement>(null);

  function validate(form: HTMLFormElement) {
    const errs: Record<string, string> = {};
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const service = (form.elements.namedItem("service") as HTMLSelectElement).value;
    if (!name) errs.name = "Please enter your name.";
    if (!email || !/\S+@\S+\.\S+/.test(email)) errs.email = "Please enter a valid email.";
    if (!service) errs.service = "Please select a service.";
    return errs;
  }

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Move focus to the first invalid field
      const first = ["name", "email", "service"].find((k) => errs[k]);
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setServerError("");
    setSubmitting(true);
    const data = Object.fromEntries(new FormData(form).entries());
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
        window.scrollTo({ top: 0 });
      }
    } catch {
      setServerError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function addAvailability(chip: string) {
    const el = availabilityRef.current;
    if (!el) return;
    const parts = el.value.split(",").map((p) => p.trim()).filter(Boolean);
    if (!parts.includes(chip)) parts.push(chip);
    el.value = parts.join(", ");
    el.focus();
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
      <section className={`${section} bg-cream`}>
        <div className={wrapNarrow}>
          <div className={`${card} px-6 py-14 text-center sm:px-14`} role="status">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-mist text-brand-deep">
              <CheckCircleIcon size={44} weight="light" aria-hidden />
            </span>
            <h1 className="mt-8 text-[2.25rem] font-medium text-charcoal">Request received</h1>
            <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-text-muted">
              Thank you for submitting your appointment request. A member of our team will be in touch to confirm availability and arrange
              your session.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className={btn.primary}>
                Return to Home
              </Link>
              <Link href="/how-it-works" className={btn.outline}>
                What happens next
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const nextSteps: React.ReactNode[] = [
    "We review your request",
    site.contact.responseTime ? (
      `We contact you ${site.contact.responseTime}`
    ) : (
      <>
        We contact you to confirm <Pending note="response timeframe" />
      </>
    ),
    "Confirm your appointment time",
    "Your first session",
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Book an Appointment" }]}
        eyebrow="Appointments"
        title="Request an Appointment"
        intro={
          <p>
            Fill in the form below and we will get back to you to confirm availability. This is a{" "}
            <strong className="font-semibold text-charcoal">request</strong>, not a confirmed booking.
          </p>
        }
      />

      <section className={section}>
        <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1.75fr_1fr] lg:gap-12`}>
          {/* Form */}
          <div className={`${card} p-6 sm:p-10`}>
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              <Fieldset step={1} legend="About you">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={formLabel} htmlFor="book-name">
                      Full name <span className="text-brand">*</span>
                    </label>
                    <input id="book-name" name="name" type="text" autoComplete="name" className={formInput} placeholder="Your name" {...invalidProps("name")} />
                    {fieldError("name")}
                  </div>
                  <div>
                    <label className={formLabel} htmlFor="book-phone">
                      Phone number <span className="font-normal text-text-muted">(optional)</span>
                    </label>
                    <input id="book-phone" name="phone" type="tel" autoComplete="tel" className={formInput} placeholder="Optional" />
                  </div>
                </div>
                <div>
                  <label className={formLabel} htmlFor="book-email">
                    Email address <span className="text-brand">*</span>
                  </label>
                  <input id="book-email" name="email" type="email" autoComplete="email" className={formInput} placeholder="you@example.com" {...invalidProps("email")} />
                  {fieldError("email")}
                </div>
              </Fieldset>

              <Fieldset step={2} legend="Your session" hint="Choose what you are interested in — you can change this later.">
                <div>
                  <label className={formLabel} htmlFor="book-service">
                    Service of interest <span className="text-brand">*</span>
                  </label>
                  <SelectWrap>
                    <select id="book-service" name="service" className={formSelect} defaultValue={presetService} {...invalidProps("service")}>
                      <option value="" disabled>
                        Select a service…
                      </option>
                      <optgroup label="Counselling">
                        {counsellingServices.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Yoga & Wellbeing">
                        {yogaServices.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </SelectWrap>
                  {fieldError("service")}
                </div>

                <div>
                  <label className={formLabel} htmlFor="book-professional">
                    Preferred professional
                  </label>
                  <SelectWrap>
                    <select id="book-professional" name="professional" className={formSelect} defaultValue={presetProfessional}>
                      <option value="">No preference</option>
                      {professionalOptions.map((name) => (
                        <option key={name}>{name}</option>
                      ))}
                    </select>
                  </SelectWrap>
                  <p className={formHint}>
                    Not sure?{" "}
                    <Link href="/professionals" className="text-brand underline underline-offset-2 hover:text-brand-deep">
                      Meet our team
                    </Link>{" "}
                    — or leave it to us.
                  </p>
                </div>

                <div>
                  <label className={formLabel} htmlFor="book-availability">
                    Preferred availability
                  </label>
                  <input
                    ref={availabilityRef}
                    id="book-availability"
                    name="availability"
                    type="text"
                    className={formInput}
                    placeholder="e.g. Weekday mornings, Saturday afternoons…"
                  />
                  <div className="mt-3 flex flex-wrap gap-2" aria-label="Quick add availability">
                    {availabilityChips.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => addAvailability(c)}
                        className="cursor-pointer rounded-full border border-border bg-ivory px-3 py-1.5 text-[0.8rem] text-text-muted transition-colors hover:border-brand-soft hover:bg-brand-mist hover:text-brand-deep"
                      >
                        + {c}
                      </button>
                    ))}
                  </div>
                </div>
              </Fieldset>

              <Fieldset step={3} legend="Anything else">
                <div>
                  <label className={formLabel} htmlFor="book-message">
                    Additional notes
                  </label>
                  <textarea
                    id="book-message"
                    name="message"
                    className={formTextarea}
                    rows={4}
                    placeholder="Anything you would like us to know before we get in touch…"
                  />
                  <p className={formHint}>Only share what you feel comfortable with at this stage.</p>
                </div>
              </Fieldset>

              {serverError && (
                <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
                  <WarningCircleIcon size={18} className="mt-px shrink-0" aria-hidden />
                  {serverError}
                </div>
              )}

              <div className="border-t border-border pt-8">
                <button type="submit" disabled={submitting} className={`${btn.primary} w-full sm:w-auto sm:px-10`}>
                  {submitting ? "Sending…" : "Submit Appointment Request"}
                  {!submitting && <ArrowRightIcon size={16} className={btnArrow} aria-hidden />}
                </button>
                <p className="mt-4 flex items-center gap-2 text-[0.85rem] text-text-muted">
                  <LockKeyIcon size={16} aria-hidden className="shrink-0 text-brand" /> Your details are kept confidential.
                </p>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className={`${card} bg-cream p-7`}>
              <h2 className="text-xl font-medium text-charcoal">What happens next?</h2>
              <ol className="mt-6 space-y-4">
                {nextSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 text-[0.92rem] text-text-muted">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {(site.contact.phone || process.env.NODE_ENV !== "production") && (
              <div className="rounded-[1.25rem] bg-brand-deep p-7 text-white">
                <PhoneIcon size={26} weight="light" className="text-butter" aria-hidden />
                <h2 className="mt-4 text-xl font-medium">Prefer to call?</h2>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-white/75">
                  {site.contact.phone ? (
                    <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="font-medium text-white underline underline-offset-4">
                      {site.contact.phone}
                    </a>
                  ) : (
                    <Pending note="phone number and best times to call" />
                  )}
                  {site.contact.callTimes && <span className="mt-1 block">{site.contact.callTimes}</span>}
                </p>
              </div>
            )}

            <div className={`${card} p-7`}>
              <LockKeyIcon size={26} weight="light" className="text-brand" aria-hidden />
              <h2 className="mt-4 font-sans text-base font-semibold text-charcoal">Confidential</h2>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-text-muted">
                All enquiries and sessions are completely confidential, in accordance with professional ethical guidelines.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={null}>
      <BookingForm />
    </Suspense>
  );
}
