import Link from "next/link";
import { ArrowRightIcon, ChatsCircleIcon, PersonSimpleTaiChiIcon } from "@phosphor-icons/react/dist/ssr";
import { counsellingServices, yogaServices } from "../lib/data";
import CtaBand from "../components/ui/CtaBand";
import HowItWorks from "./HowItWorks";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import { ServiceIcon } from "../components/ui/icons";
import { btn, btnArrow, section, wrap } from "../components/ui/styles";

export const metadata = {
  title: "Services – HRLLEKHA CREATIONS",
  description: "Explore our counselling and yoga & wellbeing services.",
};

const paths = [
  {
    key: "counselling",
    label: "Counselling",
    title: "Counselling Services",
    desc: "Professional, compassionate counselling for individuals, couples and families.",
    href: "/services/counselling",
    items: counsellingServices,
    icon: ChatsCircleIcon,
    dark: false,
  },
  {
    key: "yoga",
    label: "Yoga & Wellbeing",
    title: "Yoga & Wellbeing",
    desc: "Gentle, therapeutic yoga and mindfulness practices to restore balance and ease stress.",
    href: "/services/yoga",
    items: yogaServices,
    icon: PersonSimpleTaiChiIcon,
    dark: true,
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="What we offer"
        title="Our Services"
        intro="Professional counselling and therapeutic yoga — offered on their own or together, tailored to your circumstances."
      />

      <section className={section}>
        <div className={`${wrap} grid gap-6 lg:grid-cols-2`}>
          {paths.map((path, i) => (
            <Reveal
              key={path.key}
              delay={i * 100}
              className={`flex flex-col rounded-[1.75rem] border p-7 sm:p-10 ${
                path.dark ? "border-brand-deep bg-brand-deep text-white" : "border-border bg-paper shadow-soft"
              }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-full ${
                    path.dark ? "bg-white/10 text-butter" : "bg-brand-mist text-brand-deep"
                  }`}
                >
                  <path.icon size={26} weight="light" aria-hidden />
                </span>
                <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${path.dark ? "text-butter" : "text-brand"}`}>
                  {path.label}
                </p>
              </div>
              <h2 className={`mt-7 text-[1.75rem] font-medium sm:text-3xl ${path.dark ? "text-white" : "text-charcoal"}`}>{path.title}</h2>
              <p className={`mt-3 max-w-md leading-relaxed ${path.dark ? "text-white/70" : "text-text-muted"}`}>{path.desc}</p>

              <ul className={`mt-8 grid flex-1 gap-x-6 sm:grid-cols-2 ${path.dark ? "divide-white/10" : "divide-border"}`}>
                {path.items.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`${path.href}#${s.slug}`}
                      className={`group flex items-center gap-3 border-b py-3.5 text-[0.95rem] transition-colors ${
                        path.dark ? "border-white/10 text-white/85 hover:text-white" : "border-border text-charcoal hover:text-brand-deep"
                      }`}
                    >
                      <ServiceIcon slug={s.slug} size={20} className={path.dark ? "text-butter" : "text-brand"} />
                      <span className="flex-1">{s.title}</span>
                      <ArrowRightIcon
                        size={14}
                        className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Link href={path.href} className={path.dark ? btn.butter : btn.outline}>
                  Explore {path.label}
                  <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <HowItWorks />

      <CtaBand
        title="Not sure which service is right for you?"
        text="Get in touch — we are happy to discuss your needs and help you find the most suitable support."
        primary={{ label: "Book a Session", href: "/booking" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
