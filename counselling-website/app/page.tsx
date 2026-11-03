import Link from "next/link";
import {
  ArrowRightIcon,
  ChatsCircleIcon,
  HandHeartIcon,
  LockKeyIcon,
  PlantIcon,
  QuotesIcon,
  ShieldCheckIcon,
  PersonSimpleTaiChiIcon,
} from "@phosphor-icons/react/dist/ssr";
import { counsellingServices, yogaServices, professionals, faqs } from "./lib/data";
import { images } from "./lib/site";
import Accordion from "./components/ui/Accordion";
import CtaBand from "./components/ui/CtaBand";
import ImageFrame from "./components/ui/ImageFrame";
import Monogram from "./components/ui/Monogram";
import Reveal from "./components/ui/Reveal";
import SectionHeading from "./components/ui/SectionHeading";
import { IconBadge, ServiceIcon } from "./components/ui/icons";
import { btn, btnArrow, card, cardHover, eyebrow, grain, linkArrow, section, wrap } from "./components/ui/styles";

const steps = [
  { step: "01", title: "Request an Appointment", desc: "Submit your enquiry using our simple online form. We will be in touch promptly to confirm availability." },
  { step: "02", title: "Initial Consultation", desc: "We begin with a warm, unhurried conversation to understand your needs and answer any questions." },
  { step: "03", title: "Personalised Support", desc: "We create a tailored approach — sessions, practices and resources that fit your goals and circumstances." },
  { step: "04", title: "Ongoing Journey", desc: "We walk alongside you with consistent support, reviewing progress and adapting as you grow." },
];

const pillars = [
  { icon: HandHeartIcon, title: "Compassion", desc: "We approach every person with genuine warmth, empathy and care — meeting you exactly where you are." },
  { icon: LockKeyIcon, title: "Confidentiality", desc: "Your privacy is paramount. Everything shared within sessions is held with the utmost discretion." },
  { icon: PlantIcon, title: "Growth", desc: "We believe in each person's capacity to heal, change and flourish — at their own unique pace." },
];

export default function Home() {
  const totalServices = counsellingServices.length + yogaServices.length;

  return (
    <>
      {/* ─── HERO ─── */}
      <section className={`${grain} relative overflow-hidden`}>
        <div className={`${wrap} grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.08fr_1fr] lg:gap-20 lg:pb-28 lg:pt-20`}>
          <Reveal>
            <p className={eyebrow}>Counselling &amp; Wellbeing</p>
            <h1 className="mt-6 text-[2.75rem] font-medium leading-[1.05] text-charcoal sm:text-6xl lg:text-[4.25rem]">
              A compassionate space to <em className="font-normal text-brand">heal, grow</em> and thrive
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-text-muted">
              We offer professional counselling alongside yoga and wellbeing practices — supporting you as a whole person, at every step of your
              journey.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/booking" className={btn.primary}>
                Request an Appointment
                <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
              </Link>
              <Link href="/services" className={btn.outline}>
                Explore Services
              </Link>
            </div>

            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { num: String(professionals.length), label: "Dedicated professionals" },
                { num: String(totalServices), label: "Counselling & yoga services" },
                { num: "20+", label: "Years of yoga teaching" },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-3xl text-brand sm:text-[2.25rem]">{s.num}</dd>
                  <dd className="mt-1 text-[0.8rem] leading-snug text-text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <ImageFrame
              image={images.hero}
              priority
              label="Hero photograph"
              className="aspect-[4/5] rounded-[2rem] shadow-lift sm:aspect-[5/6]"
            />
            <div className="absolute -bottom-6 left-4 flex max-w-[240px] items-start gap-3 rounded-2xl border border-border/70 bg-white/95 p-4 shadow-lift backdrop-blur sm:-left-8 sm:bottom-10">
              <IconBadge size="sm">
                <ShieldCheckIcon size={20} weight="light" aria-hidden />
              </IconBadge>
              <div>
                <p className="text-[0.92rem] font-semibold text-charcoal">Safe &amp; Confidential</p>
                <p className="mt-0.5 text-[0.8rem] leading-snug text-text-muted">All sessions are strictly confidential</p>
              </div>
            </div>
            <div className="absolute -top-4 right-4 hidden items-center gap-2 rounded-full border border-border/70 bg-white/95 px-4 py-2 text-[0.8rem] font-medium text-brand-deep shadow-soft backdrop-blur sm:flex lg:-right-4">
              <ChatsCircleIcon size={16} aria-hidden /> Online or in person
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── QUOTE ─── */}
      <section className="relative overflow-hidden bg-brand-deep">
        <div className={`${wrap} py-16 md:py-20`}>
          <Reveal className="mx-auto max-w-3xl text-center">
            <QuotesIcon size={36} weight="fill" className="mx-auto text-butter" aria-hidden />
            <p className="mt-5 font-serif text-[1.45rem] italic leading-relaxed text-white sm:text-[1.75rem]">
              Whether you are carrying the weight of difficult emotions, seeking balance in relationships or looking to deepen your sense of
              self — you have found a place of understanding.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── TWO PATHWAYS ─── */}
      <section className={section}>
        <div className={wrap}>
          <SectionHeading
            eyebrow="What we offer"
            title="Two paths to wellbeing"
            intro="Professional counselling and therapeutic yoga — offered on their own or together, tailored to your circumstances."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {[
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
            ].map((path, i) => (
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
                <h3 className={`mt-7 text-[1.75rem] font-medium sm:text-3xl ${path.dark ? "text-white" : "text-charcoal"}`}>{path.title}</h3>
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
        </div>
      </section>

      {/* ─── WHOLE-PERSON APPROACH ─── */}
      <section className={`${section} bg-cream`}>
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20`}>
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Our approach"
              title={
                <>
                  Care for the <em className="font-normal text-brand">whole</em> person
                </>
              }
              intro="Mind and body are deeply connected. We bring counselling and wellbeing practices together so that your support reflects all of who you are."
            />
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/approach" className={linkArrow}>
                How we work <ArrowRightIcon size={16} aria-hidden />
              </Link>
              <Link href="/why-us" className={linkArrow}>
                Why choose us <ArrowRightIcon size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>

          <ul className="grid gap-5">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90} className={`${card} flex gap-5 p-7 sm:p-8`}>
                <IconBadge size="lg">
                  <p.icon size={26} weight="light" aria-hidden />
                </IconBadge>
                <div>
                  <h3 className="text-xl font-medium text-charcoal">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <section className={section}>
        <div className={wrap}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Our professionals"
              title="Meet the team"
              intro="Experienced, compassionate practitioners dedicated to supporting your wellbeing."
            />
            <Link href="/professionals" className={`${linkArrow} shrink-0`}>
              View the full team <ArrowRightIcon size={16} aria-hidden />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {professionals.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <Link href={`/professionals/${p.slug}`} className={`${card} ${cardHover} group flex h-full flex-col overflow-hidden`}>
                  <Monogram name={p.name} image={p.image} className="aspect-[4/3]" />
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-[1.4rem] font-medium text-charcoal">{p.name}</h3>
                    <p className="mt-1 text-[0.85rem] font-medium text-brand">{p.role}</p>
                    <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-text-muted">{p.bio}</p>
                    <span className={`${linkArrow} mt-6 text-[0.92rem]`}>
                      View profile <ArrowRightIcon size={15} aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className={`${section} bg-butter-wash`}>
        <div className={wrap}>
          <SectionHeading eyebrow="The process" title="How it works" intro="Beginning is simple. Here is what to expect when you reach out." />
          <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-brand-soft/40 lg:block" aria-hidden />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.step} delay={i * 90} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-brand-soft/40 bg-brand font-serif text-lg text-white ring-8 ring-butter-wash">
                  {s.step}
                </span>
                <h3 className="mt-6 text-[1.2rem] font-medium text-charcoal">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[0.95rem] leading-relaxed text-text-muted">{s.desc}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-14 text-center">
            <Link href="/how-it-works" className={linkArrow}>
              See the full process <ArrowRightIcon size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FAQ PREVIEW ─── */}
      <section className={`${section} bg-cream`}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQs"
              title="Common questions"
              intro="Answers to what people often ask before reaching out. If you don't see what you need, we are happy to help."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/faq" className={btn.outline}>
                See all FAQs
              </Link>
            </div>
          </div>
          <Accordion items={faqs.slice(0, 4)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
