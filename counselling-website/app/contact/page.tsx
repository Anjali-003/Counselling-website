import { Suspense } from "react";
import {
  CalendarCheckIcon,
  ClockIcon,
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { faqs } from "../lib/data";
import { site } from "../lib/site";
import Accordion from "../components/ui/Accordion";
import Pending from "../components/ui/Pending";
import SectionHeading from "../components/ui/SectionHeading";
import { band, card, cardPad, h4, heroTop, iconTile, section, textLink, wrap } from "../components/ui/styles";
import BookingForm from "./BookingForm";

export const metadata = {
  title: "Contact & Booking – HRLLEKHA CREATIONS",
  description: "Request an appointment for counselling or yoga, contact us by WhatsApp, phone or email, and read our FAQs.",
};

// The form, contact options and FAQ share one width, so their edges line up down the page.
const column = "mx-auto w-full max-w-3xl";

type ContactOption = {
  icon: typeof PhoneIcon;
  label: string;
  value: string | null;
  href?: string;
  external?: boolean;
  note?: string;
};

export default function ContactPage() {
  const { contact } = site;
  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const isDev = process.env.NODE_ENV !== "production";

  const options: ContactOption[] = [
    {
      icon: WhatsappLogoIcon,
      label: "WhatsApp",
      value: wa ? "Message us on WhatsApp" : null,
      href: wa ? `https://wa.me/${wa}` : undefined,
      external: true,
      note: "WhatsApp number (NEXT_PUBLIC_WHATSAPP_NUMBER in .env)",
    },
    {
      icon: PhoneIcon,
      label: "Phone",
      value: contact.phone,
      href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined,
      note: "phone number",
    },
    {
      icon: EnvelopeSimpleIcon,
      label: "Email",
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : undefined,
      note: "email address",
    },
    { icon: CalendarCheckIcon, label: "Online Booking", value: "Use the booking form", href: "#booking", note: "" },
  ];
  // The address and hours appear once the physical centre in India is ready and they are set in app/lib/site.ts.
  const centre: ContactOption[] = [
    { icon: MapPinIcon, label: "Centre Address", value: contact.address },
    { icon: ClockIcon, label: "Opening Hours", value: contact.hours },
  ].filter((c) => c.value);
  // In production, only show details that actually exist.
  const visible = isDev ? options : options.filter((o) => o.value);

  return (
    <>
      <h1 className="sr-only">Talk to Us</h1>

      <section id="booking" className={`${heroTop} scroll-mt-32 pb-20 lg:pb-24`}>
        <div className={wrap}>
          <SectionHeading
            title="Booking Form"
            intro={
              <>
                Whether you are looking for counselling, relationship support, family support, emotional wellbeing guidance or yoga, contact us
                and we will help guide you towards the appropriate service.
                <span className="mt-3 block">This is a request, not a confirmed booking. We will get back to you to confirm availability.</span>
              </>
            }
          />
          <div className={`${column} mt-12`}>
            <Suspense fallback={null}>
              <BookingForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section id="contact-options" className={`${section} ${band} scroll-mt-20`}>
        <div className={wrap}>
          <SectionHeading title="Contact Options" />
          <ul className={`${column} mt-12 grid gap-5 sm:grid-cols-2`}>
            {[...visible, ...centre].map(({ icon: I, label, value, href, external, note }) => (
              <li key={label} className={`${card} ${cardPad}`}>
                <span className={iconTile}>
                  <I size={22} weight="light" aria-hidden />
                </span>
                <h3 className={`${h4} mt-5 text-ink`}>{label}</h3>
                <p className="mt-1 break-words text-base text-muted">
                  {href && value ? (
                    <a
                      href={href}
                      className={textLink}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {value}
                    </a>
                  ) : (
                    <Pending value={value} note={note} />
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className={`${section} scroll-mt-20`}>
        <div className={wrap}>
          <SectionHeading title="FAQ" />
          <div className={`${column} mt-12`}>
            <Accordion items={faqs} defaultOpen={0} />
          </div>
        </div>
      </section>
    </>
  );
}
