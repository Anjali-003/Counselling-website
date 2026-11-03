import Link from "next/link";
import { ArrowRightIcon, ClockIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { site } from "../lib/site";
import { counsellingServices, yogaServices } from "../lib/data";
import Botanical from "./ui/Botanical";
import { btnArrow, wrap } from "./ui/styles";

const linkCls = "text-[0.92rem] text-white/65 transition-colors duration-200 hover:text-butter";
const headingCls = "mb-5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/90";

const exploreLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Approach", href: "/approach" },
  { label: "Why Choose Us", href: "/why-us" },
  { label: "Our Team", href: "/professionals" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const { contact } = site;
  const contactRows = [
    { icon: MapPinIcon, value: contact.address },
    { icon: PhoneIcon, value: contact.phone, href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined },
    { icon: EnvelopeSimpleIcon, value: contact.email, href: contact.email ? `mailto:${contact.email}` : undefined },
    { icon: ClockIcon, value: contact.hours },
  ].filter((r) => r.value);

  const featuredServices = [
    ...counsellingServices.slice(0, 4).map((s) => ({ ...s, href: `/services/counselling#${s.slug}` })),
    ...yogaServices.filter((s) => ["meditation", "breathing"].includes(s.slug)).map((s) => ({ ...s, href: `/services/yoga#${s.slug}` })),
  ];

  return (
    <footer className="relative mt-auto overflow-hidden bg-brand-ink text-white/70">
      <Botanical className="pointer-events-none absolute -right-20 -top-16 h-96 w-96 text-butter/[0.07]" />

      <div className={`${wrap} relative`}>
        {/* Top: brand + CTA */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="font-serif text-[1.65rem] font-semibold tracking-[0.02em] text-white">{site.name}</p>
            <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-butter">{site.tagline}</p>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-white/65">
              A compassionate space for counselling, yoga and wellbeing. Supporting you on your journey toward healing and growth.
            </p>
          </div>
          <Link
            href="/booking"
            className="group/btn inline-flex items-center gap-2 self-start rounded-full bg-butter px-6 py-3 text-[0.95rem] font-medium text-brand-deep transition-colors hover:bg-[#ffe97a] md:self-auto"
          >
            Request an Appointment
            <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
          </Link>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <h2 className={headingCls}>Services</h2>
            <ul className="space-y-3">
              {featuredServices.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-butter hover:text-white">
                  All services <ArrowRightIcon size={14} aria-hidden />
                </Link>
              </li>
            </ul>
          </div>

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

          <div>
            <h2 className={headingCls}>Get in touch</h2>
            {contactRows.length > 0 ? (
              <ul className="space-y-3.5">
                {contactRows.map(({ icon: I, value, href }) => (
                  <li key={value} className="flex items-start gap-3 text-[0.92rem]">
                    <I size={18} weight="light" className="mt-0.5 shrink-0 text-butter" aria-hidden />
                    {href ? (
                      <a href={href} className="transition-colors hover:text-butter">
                        {value}
                      </a>
                    ) : (
                      <span>{value}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[0.92rem] leading-relaxed text-white/65">
                Send us a message through our{" "}
                <Link href="/contact" className="text-butter underline decoration-butter/40 underline-offset-4 hover:text-white">
                  contact form
                </Link>{" "}
                and a member of our team will be in touch.
              </p>
            )}
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <ShieldCheckIcon size={20} weight="light" className="mt-0.5 shrink-0 text-butter" aria-hidden />
              <p className="text-[0.85rem] leading-relaxed text-white/65">All enquiries and sessions are handled with strict confidentiality.</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-[0.8rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="transition-colors hover:text-white">Terms of Use</Link></li>
            <li><Link href="/disclaimer" className="transition-colors hover:text-white">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
