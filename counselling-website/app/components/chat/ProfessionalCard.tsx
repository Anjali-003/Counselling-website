"use client";

import Link from "next/link";
import type { Cta } from "../../lib/chatbot/types";

// Rendered by the app from server data, never written by the model,
// so names and links can't be wrong.
export default function ProfessionalCard({ cta }: { cta: Cta }) {
  return (
    <div style={{ marginTop: "0.9rem" }}>
      {cta.professionals.map((p) => (
        <div key={p.slug} style={{ marginBottom: "0.75rem" }}>
          <div style={{ fontWeight: 600 }}>{p.name}</div>
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted, #6b6b6b)" }}>{p.title}</div>
          <div style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>{p.line}</div>
        </div>
      ))}
      <div style={{ display: "flex", gap: "1.25rem", fontSize: "0.9rem", fontWeight: 600 }}>
        <Link href={cta.bookingHref} style={{ color: "var(--sage, #5b7f6a)" }}>
          Request an appointment
        </Link>
        {cta.whatsappHref && (
          <a href={cta.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ color: "var(--sage, #5b7f6a)" }}>
            Message on WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
