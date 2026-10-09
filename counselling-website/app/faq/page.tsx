"use client";
import { useState } from "react";
import { faqs } from "../lib/data";

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">FAQs</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Frequently Asked Questions
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            We have gathered answers to some common questions. If you don&apos;t see what you need, please get in touch.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container-sm">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="faq-question"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{faq.q}</span>
                <span
                  style={{
                    color: "var(--sage)",
                    fontSize: "1.25rem",
                    transition: "transform 0.2s",
                    display: "inline-block",
                    transform: open === i ? "rotate(45deg)" : "none",
                  }}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div className="faq-answer">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--cream)", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>Still have questions?</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
            We are happy to answer any questions before you decide to book. Reach out at any time.
          </p>
          <a href="/contact" className="btn-primary">Get in Touch</a>
        </div>
      </section>
    </>
  );
}
