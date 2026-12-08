"use client";

import Link from "next/link";
import type { Cta } from "../../lib/chatbot/types";

// Rendered by the app from server data, never written by the model,
// so names and links can't be wrong.
export default function ProfessionalCard({ cta }: { cta: Cta }) {
  return (
    <div className="mt-3.5 space-y-3">
      {cta.professionals.map((p) => (
        <div key={p.slug} className="rounded-xl bg-cream px-3.5 py-3">
          <div className="font-semibold text-charcoal">{p.name}</div>
          <div className="text-[0.8rem] text-brand">{p.title}</div>
          <div className="mt-1 text-[0.85rem] text-text-muted">{p.line}</div>
        </div>
      ))}
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.88rem] font-semibold">
        <Link href={cta.bookingHref} className="text-brand underline-offset-4 hover:underline">
          Request an appointment
        </Link>
        {cta.whatsappHref && (
          <a href={cta.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-brand underline-offset-4 hover:underline">
            Message on WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
