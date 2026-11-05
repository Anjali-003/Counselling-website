import Link from "next/link";
import { bookingHref } from "../lib/site";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { band, btn, h4, section, small, stepCard, stepNumber, wrap } from "../components/ui/styles";

// Steps from the client's website.docx (Page 2 — How It Works). Wording kept as supplied.
const steps = [
  { title: "Contact Us", desc: "Use the chatbot, WhatsApp, phone or booking form." },
  { title: "Initial Discussion", desc: "We understand what kind of support you are seeking." },
  { title: "Choose the Appropriate Service", desc: "We guide you towards counselling, psychosocial support or yoga according to your needs." },
  { title: "Book Your Session", desc: "The appointment is confirmed and session details are provided." },
];

/** Four-step process, one card per step. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className={`${section} ${band} scroll-mt-20`}>
      <div className={wrap}>
        <SectionHeading eyebrow="Getting started" title="How It Works" />

        <ol className="mt-12 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className={stepCard}>
              <span aria-hidden className={stepNumber}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={`${h4} mt-5 text-ink`}>
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className={`${small} mt-2.5`}>{s.desc}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <Link href={bookingHref()} className={btn.primary}>
            Book a Session
          </Link>
        </div>
      </div>
    </section>
  );
}
