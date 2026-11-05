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
import { bookingHref, site } from "../lib/site";
import Logo from "./ui/Logo";
import Pending from "./ui/Pending";
import { btn, btnArrow, card, wrap } from "./ui/styles";

const linkCls = "text-[0.9375rem] text-muted transition-colors duration-200 hover:text-primary";
const headingCls = "mb-5 text-[0.9375rem] font-semibold text-ink";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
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
    <footer className="mt-auto pb-4 text-muted sm:pb-6">
      <div className={wrap}>
        <div className={`${card} px-6 sm:px-10`}>
        <div className="grid gap-12 py-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr] lg:gap-16 lg:py-12">
          {/* Brand */}
          <div className="max-w-sm md:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-6 text-[0.9375rem] leading-[1.7] text-muted">
              A supportive space for counselling, yoga and emotional wellbeing.
            </p>
            <Link href={bookingHref()} className={`${btn.primarySm} mt-7`}>
              Book a Session
              <ArrowRightIcon size={15} className={btnArrow} aria-hidden />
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
                  <li key={key} className="flex items-start gap-3 text-[0.9375rem]">
                    <I size={18} weight="light" className="mt-0.5 shrink-0 text-primary" aria-hidden />
                    {href && value ? (
                      <a
                        href={href}
                        className={linkCls}
                        {...(key === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {value}
                      </a>
                    ) : value ? (
                      <span className="text-muted">{value}</span>
                    ) : (
                      <span className="text-muted">
                        {label}: <Pending value={null} note={note} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[0.9375rem] leading-[1.7] text-muted">
                Send us a message through our{" "}
                <Link href="/contact" className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary">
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
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-primary hover:text-primary"
                    >
                      <I size={19} weight="light" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-6 flex items-start gap-2.5 text-sm leading-normal text-muted">
              <ShieldCheckIcon size={18} weight="light" className="mt-0.5 shrink-0 text-primary" aria-hidden />
              All enquiries and sessions are handled with strict confidentiality.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-line py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors duration-200 hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </footer>
  );
}
