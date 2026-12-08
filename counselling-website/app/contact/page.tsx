import Link from "next/link";
import { ArrowRightIcon, CalendarCheckIcon, ClockIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { site } from "../lib/site";
import ContactForm from "./ContactForm";
import PageHero from "../components/ui/PageHero";
import Pending from "../components/ui/Pending";
import { IconBadge } from "../components/ui/icons";
import { card, linkArrow, section, wrap } from "../components/ui/styles";

export const metadata = { title: "Contact – HRLLEKHA CREATIONS" };

export default function ContactPage() {
  const { contact } = site;
  const details = [
    { icon: MapPinIcon, label: "Address", value: contact.address, note: "practice address" },
    { icon: PhoneIcon, label: "Phone", value: contact.phone, note: "phone number", href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined },
    { icon: EnvelopeSimpleIcon, label: "Email", value: contact.email, note: "email address", href: contact.email ? `mailto:${contact.email}` : undefined },
    { icon: ClockIcon, label: "Hours", value: contact.hours, note: "opening hours" },
  ];
  const isDev = process.env.NODE_ENV !== "production";
  // In production, only show details that actually exist.
  const visible = isDev ? details : details.filter((d) => d.value);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Get in touch"
        title="Contact Us"
        intro="We welcome your enquiries. Send us a message and a member of our team will get back to you."
      />

      <section className={section}>
        <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14`}>
          <div className="space-y-5">
            {visible.length > 0 && (
              <div className={`${card} p-7 sm:p-8`}>
                <h2 className="text-2xl font-medium text-charcoal">How to reach us</h2>
                <ul className="mt-6 space-y-5">
                  {visible.map(({ icon: I, label, value, note, href }) => (
                    <li key={label} className="flex items-start gap-4">
                      <IconBadge size="sm">
                        <I size={19} weight="light" aria-hidden />
                      </IconBadge>
                      <div className="min-w-0 pt-0.5">
                        <p className="text-sm font-semibold text-charcoal">{label}</p>
                        <p className="mt-0.5 break-words text-text-muted">
                          {href && value ? (
                            <a href={href} className="transition-colors hover:text-brand-deep">
                              {value}
                            </a>
                          ) : (
                            <Pending value={value} note={note} />
                          )}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-[1.25rem] bg-brand-deep p-7 text-white sm:p-8">
              <CalendarCheckIcon size={30} weight="light" className="text-butter" aria-hidden />
              <h2 className="mt-4 text-2xl font-medium">Ready to book?</h2>
              <p className="mt-2 leading-relaxed text-white/75">Skip the back-and-forth and send an appointment request directly.</p>
              <Link
                href="/booking"
                className="mt-6 inline-flex items-center gap-1.5 font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                Request an appointment <ArrowRightIcon size={16} aria-hidden />
              </Link>
            </div>

            <div className="flex items-start gap-4 rounded-[1.25rem] border border-border bg-cream p-6">
              <ShieldCheckIcon size={24} weight="light" className="mt-0.5 shrink-0 text-brand" aria-hidden />
              <p className="text-[0.92rem] leading-relaxed text-text-muted">
                Everything you share is treated as confidential, in accordance with professional ethical guidelines.{" "}
                <Link href="/faq" className={`${linkArrow} text-[0.92rem]`}>
                  Read our FAQs
                </Link>
              </p>
            </div>
          </div>

          <div className={`${card} p-7 sm:p-10`}>
            <h2 className="text-[1.75rem] font-medium text-charcoal">Send a message</h2>
            <p className="mt-2 text-text-muted">Fields marked * are required.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
