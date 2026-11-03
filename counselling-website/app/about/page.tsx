import Link from "next/link";
import {
  ArrowRightIcon,
  ChatsCircleIcon,
  CheckCircleIcon,
  CompassIcon,
  FingerprintIcon,
  GlobeHemisphereEastIcon,
  HandHeartIcon,
  LockKeyIcon,
  PathIcon,
  PlantIcon,
  ScalesIcon,
  SealCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { professionals } from "../lib/data";
import { images, site } from "../lib/site";
import CtaBand from "../components/ui/CtaBand";
import ImageFrame from "../components/ui/ImageFrame";
import Monogram from "../components/ui/Monogram";
import PageHero from "../components/ui/PageHero";
import Pending from "../components/ui/Pending";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { IconBadge } from "../components/ui/icons";
import {
  card,
  cardHover,
  eyebrow,
  linkArrow,
  section,
  wrap,
} from "../components/ui/styles";

export const metadata = {
  title: "About Us – HRLLEKHA CREATIONS",
  description:
    "Learn about HRLLEKHA CREATIONS – our mission, values and the compassionate approach we bring to counselling and wellbeing.",
};

const values = [
  {
    icon: HandHeartIcon,
    title: "Compassion",
    desc: "We approach every person with genuine warmth, empathy and care — meeting you exactly where you are.",
  },
  {
    icon: LockKeyIcon,
    title: "Confidentiality",
    desc: "Your privacy is paramount. Everything shared within sessions is held with the utmost discretion.",
  },
  {
    icon: PlantIcon,
    title: "Growth",
    desc: "We believe in each person's capacity to heal, change and flourish — at their own unique pace.",
  },
  {
    icon: ScalesIcon,
    title: "Integrity",
    desc: "We are committed to honest, ethical practice and transparent communication at all times.",
  },
  {
    icon: FingerprintIcon,
    title: "Personalisation",
    desc: "Every journey is different. We tailor our approach to what matters most to you.",
  },
  {
    icon: GlobeHemisphereEastIcon,
    title: "Inclusivity",
    desc: "We welcome people of all backgrounds, identities and circumstances without judgment.",
  },
];

const offerings = [
  "Counselling for individuals, couples and families",
  "Yoga, breathing, meditation and relaxation",
  "Sessions online, or in person when available",
  "Confidential support at a pace that suits you",
];

const explore = [
  {
    icon: CompassIcon,
    title: "Our Approach",
    desc: "The principles that guide every session.",
    href: "/approach",
  },
  {
    icon: SealCheckIcon,
    title: "Why Choose Us",
    desc: "What makes our care distinctive.",
    href: "/why-us",
  },
  {
    icon: PathIcon,
    title: "How It Works",
    desc: "What to expect from first contact onward.",
    href: "/how-it-works",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        eyebrow="About us"
        title={
          <>
            Who we <em className="font-normal text-brand">are</em>
          </>
        }
        intro={
          <p>
            <Pending
              value="[CONTENT NEEDED: a warm, authentic introduction to the practice — its origins, ethos and the people behind it]"
              fallback={site.description}
            />
          </p>
        }
      />

      {/* Mission */}
      <section className={section}>
        <div
          className={`${wrap} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}
        >
          <Reveal className="relative order-last lg:order-first">
            <ImageFrame
              image={images.about}
              label="About image"
              tone="sand"
              className="aspect-[4/5] rounded-[2rem] shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl border border-border/70 bg-white/95 px-5 py-4 shadow-lift sm:-right-6">
              <IconBadge size="sm">
                <ChatsCircleIcon size={20} weight="light" aria-hidden />
              </IconBadge>
              <p className="text-[0.9rem] font-medium text-charcoal">
                Counselling · Yoga · Mindfulness
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className={eyebrow}>Our mission</p>
            <h2 className="mt-4 text-[2rem] font-medium leading-[1.15] text-charcoal sm:text-[2.5rem]">
              A space built on trust and compassion
            </h2>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-text-muted">
              <p>
                <Pending
                  value="[CONTENT NEEDED: mission statement and core values of the practice]"
                  fallback="We offer professional counselling alongside yoga and wellbeing practices — supporting you as a whole person, at every step of your journey."
                />
              </p>
              <p>
                <Pending value="[CONTENT NEEDED: what distinguishes this practice and what clients can expect]" />
              </p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {offerings.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-2.5 text-[0.95rem] text-charcoal"
                >
                  <CheckCircleIcon
                    size={20}
                    weight="light"
                    className="mt-0.5 shrink-0 text-brand"
                    aria-hidden
                  />
                  {o}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className={`${section} bg-cream`}>
        <div className={wrap}>
          <SectionHeading
            eyebrow="Our values"
            title="What we stand for"
            intro="Six commitments that shape every conversation, session and practice."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={(i % 3) * 80}
                className={`${card} p-7 sm:p-8`}
              >
                <IconBadge size="lg">
                  <v.icon size={26} weight="light" aria-hidden />
                </IconBadge>
                <h3 className="mt-6 text-xl font-medium text-charcoal">
                  {v.title}
                </h3>
                <p className="mt-2 leading-relaxed text-text-muted">{v.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className={`${section} bg-butter-wash`}>
        <div className={wrap}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Our team"
              title="The people behind our care"
            />
            <Link href="/professionals" className={`${linkArrow} shrink-0`}>
              Meet the team <ArrowRightIcon size={16} aria-hidden />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {professionals.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link
                  href={`/professionals/${p.slug}`}
                  className={`${card} ${cardHover} flex items-center gap-5 p-5`}
                >
                  <Monogram
                    name={p.name}
                    image={p.image}
                    className="h-20 w-20 shrink-0 rounded-full"
                    textClass="text-2xl"
                    sizes="80px"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium text-charcoal">
                      {p.name}
                    </h3>
                    <p className="mt-0.5 text-[0.82rem] leading-snug text-brand">
                      {p.role}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="py-20 md:py-24">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          {explore.map((e, i) => (
            <Reveal key={e.href} delay={i * 80}>
              <Link
                href={e.href}
                className={`${card} ${cardHover} group flex h-full flex-col bg-cream p-7`}
              >
                <e.icon
                  size={28}
                  weight="light"
                  className="text-brand"
                  aria-hidden
                />
                <h3 className="mt-5 text-xl font-medium text-charcoal">
                  {e.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.95rem] text-text-muted">
                  {e.desc}
                </p>
                <span className={`${linkArrow} mt-5 text-[0.92rem]`}>
                  Learn more <ArrowRightIcon size={15} aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Ready to get started?"
        text="We would be glad to hear from you. Reach out whenever you feel ready."
      />
    </>
  );
}
