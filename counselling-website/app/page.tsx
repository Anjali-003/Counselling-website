import Link from "next/link";
import { ArrowRightIcon, ChatsCircleIcon, PersonSimpleTaiChiIcon, SealCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { professionals } from "./lib/data";
import { bookingHref } from "./lib/site";
import ChatButton from "./components/chat/ChatButton";
import HomeChat from "./components/chat/HomeChat";
import CtaBand from "./components/ui/CtaBand";
import Monogram from "./components/ui/Monogram";
import Reveal from "./components/ui/Reveal";
import SectionHeading from "./components/ui/SectionHeading";
import { btn, btnArrow, bullet, card, cardHover, display, h3, h4, iconTile, lead, linkArrow, rise, section, small, wrap } from "./components/ui/styles";

// Copy on this page is from the client's website.docx (Page 1 — Home). Wording kept as supplied.
const offers = [
  {
    title: "Counselling",
    desc: "Professional and respectful support for emotional wellbeing, relationships, family concerns, stress, adjustment and personal growth.",
    cta: "Explore Counselling",
    href: "/services#counselling",
    icon: ChatsCircleIcon,
  },
  {
    title: "Yoga & Wellbeing",
    desc: "Yoga, breathing, relaxation and mindfulness-based wellbeing support designed to promote balance, flexibility and general wellbeing.",
    cta: "Explore Yoga",
    href: "/services#yoga",
    icon: PersonSimpleTaiChiIcon,
  },
];

const reasons = [
  "Respectful and non-judgmental support",
  "Confidential counselling",
  "Individual-centred approach",
  "Experience in mental health and rehabilitation",
  "Relationship and family-focused support",
  "Online counselling options",
  "Psychology, psychosocial support and yoga within one wellbeing platform",
  "Understanding of Indian family and cultural contexts",
  "Experienced yoga and wellbeing support",
];

export default function Home() {
  return (
    <>
      {/* Hero + chatbot. Its entrance is CSS only: the hero and chatbot must be visible before any JavaScript loads. */}
      <section className={`${wrap} pb-6 pt-14 sm:pt-20`}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className={`${display} ${rise} text-ink`}>
            Counselling &amp; Yoga for{" "}
            <span className="rounded-2xl bg-primary box-decoration-clone px-3 text-white">Emotional Wellbeing</span> and a Healthier Life
          </h1>
          <p className={`${lead} ${rise} mx-auto mt-6 max-w-2xl [animation-delay:100ms]`}>
            A supportive space to understand yourself, work through life’s challenges and move towards emotional wellbeing, healthier
            relationships and personal growth.
          </p>
        </div>

        <div className={`${rise} mt-12 [animation-delay:200ms]`}>
          <HomeChat />
        </div>

        <div className={`${rise} mx-auto mt-10 flex max-w-3xl flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap [animation-delay:300ms]`}>
          <Link href={bookingHref()} className={btn.primary}>
            Book a Session
            <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
          </Link>
          <ChatButton className={btn.outline} />
          <Link href="/services" className={btn.outline}>
            Explore Our Services
          </Link>
        </div>
      </section>

      {/* What we offer */}
      <section className={section}>
        <div className={wrap}>
          <SectionHeading title="What We Offer" />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {offers.map((o, i) => (
              <Reveal key={o.title} delay={i * 90} className={`${card} ${cardHover} grid items-center gap-6 p-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:p-8`}>
                <span className="flex aspect-square w-32 items-center justify-center rounded-2xl bg-primary text-white sm:w-full">
                  <o.icon size={72} weight="duotone" aria-hidden />
                </span>
                <div>
                  <h3 className={`${h3} text-ink`}>{o.title}</h3>
                  <p className={`${small} mt-2`}>{o.desc}</p>
                  <Link href={o.href} className={`${linkArrow} mt-4 text-[0.9375rem]`}>
                    {o.cta}
                    <ArrowRightIcon size={15} aria-hidden />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className={`${section} scroll-mt-20`}>
        <div className={wrap}>
          <SectionHeading title="Meet Our Team" />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {professionals.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link href={`/about#${p.slug}`} className={`${card} ${cardHover} flex h-full flex-col p-6 sm:p-7`}>
                  <div className="flex items-center gap-4">
                    <Monogram name={p.name} image={p.image} className="h-14 w-14 shrink-0 rounded-full" textClass="text-lg" sizes="56px" />
                    <div className="min-w-0">
                      <h3 className={`${h4} text-ink`}>{p.name}</h3>
                      <p className="mt-0.5 text-sm leading-snug text-primary">{p.role}</p>
                    </div>
                  </div>
                  <div className={`${small} mt-5 flex-1 space-y-3`}>
                    {p.bio.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                    {p.highlights && (
                      <div>
                        <p className="font-medium text-ink">{p.highlightsLead}</p>
                        <ul className="mt-2 space-y-1.5">
                          {p.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2.5">
                              <span className={bullet} aria-hidden />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  <span className={`${linkArrow} mt-5 text-[0.9375rem]`}>
                    View profile <ArrowRightIcon size={15} aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/about" className={btn.outline}>
              Learn More About Us
              <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section id="why-choose-us" className={`${section} scroll-mt-20`}>
        <div className={wrap}>
          <SectionHeading title="Why Choose Us" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r} delay={(i % 3) * 70} className={`${card} flex items-center gap-4 p-5`}>
                <span className={iconTile}>
                  <SealCheckIcon size={22} aria-hidden />
                </span>
                <span className="text-[0.9375rem] font-medium leading-snug text-ink">{r}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
