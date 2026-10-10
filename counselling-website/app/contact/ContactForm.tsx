"use client";
import { useState } from "react";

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
      <div style={{ textAlign: "center", padding: "2rem 0" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
        <h3 className="serif" style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>Message sent</h3>
        <p style={{ color: "var(--text-muted)" }}>Thank you. We will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div>
        <label className="form-label" htmlFor="contact-name">Full Name *</label>
        <input id="contact-name" name="name" type="text" className="form-input" placeholder="Your name" required />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-email">Email Address *</label>
        <input id="contact-email" name="email" type="email" className="form-input" placeholder="Enter your Email Here" required />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" type="text" className="form-input" placeholder="What is this about?" />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-message">Message *</label>
        <textarea id="contact-message" name="message" className="form-input" rows={5} placeholder="How can we help you?" required style={{ resize: "vertical" }} />
      </div>
      {error && <div style={{ color: "red", fontSize: "0.85rem" }}>{error}</div>}
      <button type="submit" disabled={status === "sending"} className="btn-primary" style={{ justifyContent: "center" }}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
