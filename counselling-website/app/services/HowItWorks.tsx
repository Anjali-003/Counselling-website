import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { btn, btnArrow, section, wrap } from "../components/ui/styles";

// Steps from the client's website.docx (Page 2 — How It Works). Wording kept as supplied.
const steps = [
  { title: "Contact Us", desc: "Use the chatbot, WhatsApp, phone or booking form." },
  { title: "Initial Discussion", desc: "We understand what kind of support you are seeking." },
  { title: "Choose the Appropriate Service", desc: "We guide you towards counselling, psychosocial support or yoga according to your needs." },
  { title: "Book Your Session", desc: "The appointment is confirmed and session details are provided." },
];

/**
 * Four-step process. Vertical timeline on mobile, horizontal row with connecting lines from lg up.
 * Connector geometry: circles are 3.5rem (h-14); the desktop grid gap is 2rem (gap-x-8).
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className={`${section} scroll-mt-20 bg-cream`}>
      <div className={wrap}>
        <SectionHeading eyebrow="Getting started" title="How It Works" />

        <ol className="mt-14 grid list-none gap-y-10 p-0 lg:mt-16 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-0">
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 90}
              className="group relative min-h-14 pl-[4.75rem] lg:min-h-0 lg:pl-0 lg:text-center"
            >
              {/* connector to the next step: vertical on mobile, horizontal on desktop */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute bottom-[-2.5rem] left-7 top-[4.25rem] w-px -translate-x-1/2 bg-brand-soft/40 lg:bottom-auto lg:left-[calc(50%+2.25rem)] lg:top-7 lg:h-px lg:w-[calc(100%-2.5rem)] lg:translate-x-0"
                />
              )}

              <span
                aria-hidden
                className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border border-brand-soft/40 bg-brand font-serif text-lg text-white shadow-button lg:static lg:mx-auto"
              >
                {i + 1}
              </span>

              <h3 className="text-[1.2rem] font-medium leading-snug text-charcoal lg:mt-6">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 max-w-sm leading-relaxed text-text-muted lg:mx-auto lg:text-[0.95rem]">{s.desc}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 text-center">
          <Link href="/booking" className={btn.primary}>
            Book a Session
            <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
