// import { Suspense, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import Link from "next/link";

"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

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

// export default function BookingPage() {
function BookingForm() {

   const params = useSearchParams();
    const professionalOptions = ["Aravind", "Jyoti Varma", "Lekha Sarojini Amma"];
    const presetService = allServices.includes(params.get("service") ?? "") ? params.get("service")! : "";
    const presetProfessional = professionalOptions.includes(params.get("professional") ?? "") ? params.get("professional")! : "";


  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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
      }
    } catch {
      setServerError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section className="section" style={{ textAlign: "center" }}>
        <div className="container-sm">
          <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>✅</div>
          <h1 className="serif" style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>Request Received</h1>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "0.5rem" }}>
            Thank you for submitting your appointment request. A member of our team will be in touch to confirm availability and arrange your session.
          </p>
          <Link href="/" className="btn-primary">Return to Home</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">Appointments</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Request an Appointment
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            Fill in the form below and we will get back to you to confirm availability. This is a <strong>request</strong>, not a confirmed booking.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "4rem", alignItems: "start" }}>
          {/* Form */}
          <div style={{ background: "var(--cream)", borderRadius: "20px", padding: "2.5rem", border: "1px solid var(--border)" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }} noValidate>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label className="form-label" htmlFor="book-name">Full Name *</label>
                  <input id="book-name" name="name" type="text" className="form-input" placeholder="Your name" />
                  {errors.name && <div style={{ color: "red", fontSize: "0.8rem", marginTop: "0.25rem" }}>{errors.name}</div>}
                </div>
                <div>
                  <label className="form-label" htmlFor="book-phone">Phone Number</label>
                  <input id="book-phone" name="phone" type="tel" className="form-input" placeholder="Optional" />
                </div>
              </div>

              <div>
                <label className="form-label" htmlFor="book-email">Email Address *</label>
                <input id="book-email" name="email" type="email" className="form-input" placeholder="Enter Your Email Here" />
                {errors.email && <div style={{ color: "red", fontSize: "0.8rem", marginTop: "0.25rem" }}>{errors.email}</div>}
              </div>

              <div>
                <label className="form-label" htmlFor="book-service">Service of Interest *</label>
                <select id="book-service" name="service" className="form-input" defaultValue={presetService}>
                  <option value="" disabled>Select a service…</option>
                  <optgroup label="Counselling">
                    {counsellingServices.map((s) => <option key={s} value={s}>{s}</option>)}
                  </optgroup>
                  <optgroup label="Yoga & Wellbeing">
                    {yogaServices.map((s) => <option key={s} value={s}>{s}</option>)}
                  </optgroup>
                </select>
                {errors.service && <div style={{ color: "red", fontSize: "0.8rem", marginTop: "0.25rem" }}>{errors.service}</div>}
              </div>

              <div>
                <label className="form-label" htmlFor="book-professional">Preferred Professional</label>
                <select id="book-professional" name="professional" className="form-input" defaultValue={presetProfessional}>
                  <option value="">No preference</option>
                  <option>Aravind</option>
                  <option>Jyoti Varma</option>
                  <option>Lekha Sarojini Amma</option>
                </select>
              </div>

              <div>
                <label className="form-label" htmlFor="book-availability">Preferred Availability</label>
                <input id="book-availability" name="availability" type="text" className="form-input" placeholder="e.g. Weekday mornings, Saturday afternoons…" />
              </div>

              <div>
                <label className="form-label" htmlFor="book-message">Additional Notes</label>
                <textarea id="book-message" name="message" className="form-input" rows={4} placeholder="Anything you would like us to know before we get in touch…" style={{ resize: "vertical" }} />
              </div>
              {serverError && <div style={{ color: "red", fontSize: "0.85rem" }}>{serverError}</div>}

              <button type="submit" disabled={submitting} className="btn-primary" style={{ justifyContent: "center", padding: "0.9rem" }}>
                {submitting ? "Sending…" : "Submit Appointment Request"}
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ background: "var(--cream)", border: "1px solid var(--border)", borderRadius: "16px", padding: "1.75rem" }}>
              <h3 className="serif" style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>What happens next?</h3>
              {["We review your request", "Contact you within [CONTENT NEEDED: timeframe]", "Confirm your appointment time", "Your first session"].map((step, i) => (
                <div key={i} style={{ display: "flex", gap: "0.75rem", marginBottom: "0.75rem", alignItems: "flex-start" }}>
                  <div style={{ width: 24, height: 24, background: "var(--sage)", borderRadius: "50%", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ fontSize: "0.9rem", color: "var(--text-muted)", paddingTop: "0.1rem" }}>{step}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "var(--sage)", borderRadius: "16px", padding: "1.75rem" }}>
              <h3 className="serif" style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "white" }}>Prefer to call?</h3>
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1rem" }}>
                [CONTENT NEEDED: phone number and best times to call]
              </p>
            </div>

            <div style={{ background: "var(--cream)", border: "1px solid var(--border)", borderRadius: "16px", padding: "1.75rem" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🔒</div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.4rem" }}>Confidential</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.7 }}>All enquiries and sessions are completely confidential, in accordance with professional ethical guidelines.</p>
            </div>
          </div>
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