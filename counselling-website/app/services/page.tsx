import Link from "next/link";
import { ArrowRightIcon, ChatsCircleIcon, PersonSimpleTaiChiIcon } from "@phosphor-icons/react/dist/ssr";
import { counsellingServices, yogaServices } from "../lib/data";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import { IconBadge, ServiceIcon } from "../components/ui/icons";
import { card, cardHover, eyebrow, linkArrow, section, wrap } from "../components/ui/styles";

export const metadata = {
  title: "Services – HRLLEKHA CREATIONS",
  description: "Explore our full range of counselling and yoga & wellbeing services.",
};

const groups = [
  {
    id: "counselling",
    label: "Counselling",
    title: "Counselling Services",
    intro: "Professional, compassionate counselling for individuals, couples and families.",
    href: "/services/counselling",
    icon: ChatsCircleIcon,
    items: counsellingServices,
    bg: "",
    cardBg: "bg-paper",
  },
  {
    id: "yoga",
    label: "Yoga & Wellbeing",
    title: "Yoga & Wellbeing Services",
    intro: "Gentle, therapeutic practices to restore balance, ease stress and nurture your whole self.",
    href: "/services/yoga",
    icon: PersonSimpleTaiChiIcon,
    items: yogaServices,
    bg: "bg-butter-wash",
    cardBg: "bg-paper",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="What we offer"
        title="Our Services"
        intro="A range of counselling and yoga & wellbeing services — designed to support your unique needs, circumstances and goals."
        aside={
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-white/80 p-4 backdrop-blur transition-colors hover:border-brand-soft/60 hover:bg-paper"
              >
                <IconBadge>
                  <g.icon size={22} weight="light" aria-hidden />
                </IconBadge>
                <span className="flex-1">
                  <span className="block font-medium text-charcoal">{g.label}</span>
                  <span className="block text-[0.82rem] text-text-muted">{g.items.length} services</span>
                </span>
                <ArrowRightIcon size={16} className="text-brand transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
            ))}
          </div>
        }
      />

      {groups.map((g) => (
        <section key={g.id} id={g.id} className={`${section} ${g.bg}`}>
          <div className={wrap}>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className={eyebrow}>{g.label}</p>
                <h2 className="mt-4 text-[2rem] font-medium leading-tight text-charcoal sm:text-[2.4rem]">{g.title}</h2>
                <p className="mt-3 text-[1.0625rem] text-text-muted">{g.intro}</p>
              </div>
              <Link href={g.href} className={`${linkArrow} shrink-0`}>
                View details <ArrowRightIcon size={16} aria-hidden />
              </Link>
            </div>

            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {g.items.map((s, i) => (
                <Reveal as="li" key={s.slug} delay={(i % 4) * 60}>
                  <Link
                    href={`${g.href}#${s.slug}`}
                    id={s.slug}
                    className={`${card} ${cardHover} ${g.cardBg} group flex h-full flex-col p-6`}
                  >
                    <IconBadge>
                      <ServiceIcon slug={s.slug} size={22} />
                    </IconBadge>
                    <h3 className="mt-5 text-[1.15rem] font-medium leading-snug text-charcoal">{s.title}</h3>
                    <p className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-text-muted">{s.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-brand">
                      Learn more
                      <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure which service is right for you?"
        text="Get in touch — we are happy to discuss your needs and help you find the most suitable support."
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
