"use client";
import { useState } from "react";
import { ArrowRightIcon, CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { btn, btnArrow, formHint, formInput, formLabel, formTextarea } from "../components/ui/styles";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error || "Something went wrong. Please try again.");
        setStatus("idle");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Network error. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-mist text-brand-deep">
          <CheckCircleIcon size={34} weight="light" aria-hidden />
        </span>
        <h3 className="mt-6 text-2xl font-medium text-charcoal">Message sent</h3>
        <p className="mt-2 text-text-muted">Thank you. We will get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className={`${btn.outline} mt-8`}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={formLabel} htmlFor="contact-name">
            Full name <span className="text-brand">*</span>
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" className={formInput} placeholder="Your name" required />
        </div>
        <div>
          <label className={formLabel} htmlFor="contact-email">
            Email address <span className="text-brand">*</span>
          </label>
          <input id="contact-email" name="email" type="email" autoComplete="email" className={formInput} placeholder="you@example.com" required />
        </div>
      </div>
      <div>
        <label className={formLabel} htmlFor="contact-subject">
          Subject
        </label>
        <input id="contact-subject" name="subject" type="text" className={formInput} placeholder="What is this about?" />
      </div>
      <div>
        <label className={formLabel} htmlFor="contact-message">
          Message <span className="text-brand">*</span>
        </label>
        <textarea id="contact-message" name="message" className={formTextarea} rows={5} placeholder="How can we help you?" required />
        <p className={formHint}>Share only what you feel comfortable with — we can talk through the rest later.</p>
      </div>
      {error && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
          <WarningCircleIcon size={18} className="mt-px shrink-0" aria-hidden />
          {error}
        </div>
      )}
      <button type="submit" disabled={status === "sending"} className={`${btn.primary} w-full`}>
        {status === "sending" ? "Sending…" : "Send Message"}
        {status !== "sending" && <ArrowRightIcon size={16} className={btnArrow} aria-hidden />}
      </button>
    </form>
  );
}
