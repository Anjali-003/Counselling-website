import Link from "next/link";
import {
  ArrowRightIcon,
  ClockIcon,
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsappLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { site } from "../lib/site";
import Pending from "./ui/Pending";
import { btnArrow, wrap } from "./ui/styles";

const linkCls = "text-[0.92rem] text-white/70 transition-colors duration-200 hover:text-butter";
const headingCls = "mb-5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/90";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Counselling & Yoga Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact & Booking", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const socialIcons = {
  instagram: { label: "Instagram", icon: InstagramLogoIcon },
  facebook: { label: "Facebook", icon: FacebookLogoIcon },
  youtube: { label: "YouTube", icon: YoutubeLogoIcon },
  linkedin: { label: "LinkedIn", icon: LinkedinLogoIcon },
} as const;

type Row = { key: string; icon: typeof PhoneIcon; label: string; value: string | null; href?: string; note: string };

export default function Footer() {
  const { contact, social } = site;
  const isDev = process.env.NODE_ENV !== "production";

  // Same source the floating WhatsApp button uses (digits only).
  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

  const rows: Row[] = [
    {
      key: "phone",
      icon: PhoneIcon,
      label: "Phone",
      value: contact.phone,
      href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined,
      note: "phone number",
    },
    {
      key: "whatsapp",
      icon: WhatsappLogoIcon,
      label: "WhatsApp",
      value: wa ? "Message us on WhatsApp" : null,
      href: wa ? `https://wa.me/${wa}` : undefined,
      note: "WhatsApp number (NEXT_PUBLIC_WHATSAPP_NUMBER in .env)",
    },
    {
      key: "email",
      icon: EnvelopeSimpleIcon,
      label: "Email",
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : undefined,
      note: "email address",
    },
    { key: "address", icon: MapPinIcon, label: "Address", value: contact.address, note: "practice address" },
    { key: "hours", icon: ClockIcon, label: "Hours", value: contact.hours, note: "opening hours" },
  ];

  // Visitors only see details that exist; in development missing ones show a note.
  const visibleRows = isDev ? rows.filter((r) => ["phone", "whatsapp", "email"].includes(r.key) || r.value) : rows.filter((r) => r.value);

  const socialLinks = (Object.keys(socialIcons) as (keyof typeof socialIcons)[])
    .filter((k) => social[k])
    .map((k) => ({ ...socialIcons[k], href: social[k] as string }));

  return (
    <footer className="mt-auto bg-brand-ink text-white/70">
      <div className={wrap}>
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr] lg:gap-16 lg:py-16">
          {/* Brand */}
          <div className="max-w-sm md:col-span-2 lg:col-span-1">
            <p className="font-serif text-[1.65rem] font-semibold tracking-[0.02em] text-white">{site.name}</p>
            <p className="mt-1.5 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-butter">Counselling &amp; Yoga</p>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-white/70">
              A calm, respectful space for counselling, yoga and wellbeing — supporting you on your journey towards healing and growth.
            </p>
            <Link
              href="/booking"
              className="group/btn mt-7 inline-flex items-center gap-2 rounded-full bg-butter px-6 py-3 text-[0.95rem] font-medium text-brand-deep transition-colors hover:bg-[#ffe97a]"
            >
              Book a Session
              <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
          </div>

          {/* Explore */}
          <div>
            <h2 className={headingCls}>Explore</h2>
            <ul className="space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className={headingCls}>Get in touch</h2>
            {visibleRows.length > 0 ? (
              <ul className="space-y-3.5">
                {visibleRows.map(({ key, icon: I, label, value, href, note }) => (
                  <li key={key} className="flex items-start gap-3 text-[0.92rem]">
                    <I size={18} weight="light" className="mt-0.5 shrink-0 text-butter" aria-hidden />
                    {href && value ? (
                      <a
                        href={href}
                        className={linkCls}
                        {...(key === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {value}
                      </a>
                    ) : value ? (
                      <span className="text-white/70">{value}</span>
                    ) : (
                      <span className="text-white/50">
                        {label}: <Pending value={null} note={note} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[0.92rem] leading-relaxed text-white/70">
                Send us a message through our{" "}
                <Link href="/contact" className="text-butter underline decoration-butter/40 underline-offset-4 transition-colors hover:text-white">
                  contact page
                </Link>{" "}
                and a member of our team will be in touch.
              </p>
            )}

            {socialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social media">
                {socialLinks.map(({ label, icon: I, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-200 hover:border-butter hover:text-butter"
                    >
                      <I size={19} weight="light" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-6 flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-white/60">
              <ShieldCheckIcon size={18} weight="light" className="mt-0.5 shrink-0 text-butter" aria-hidden />
              All enquiries and sessions are handled with strict confidentiality.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-[0.8rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors duration-200 hover:text-butter">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
