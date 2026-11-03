import Link from "next/link";
import { ArrowRightIcon, BirdIcon, CalendarCheckIcon, ChatsCircleIcon, MapTrifoldIcon, NotePencilIcon, PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import { btn, btnArrow, card, section, wrapNarrow } from "../components/ui/styles";

export const metadata = { title: "How It Works – HRLLEKHA CREATIONS" };

const steps = [
  {
    title: "Submit Your Request",
    desc: "Complete our simple online appointment request form. Tell us a little about what has brought you here — only what you feel comfortable sharing at this stage.",
    icon: NotePencilIcon,
  },
  {
    title: "We Get in Touch",
    desc: "A member of our team will contact you to acknowledge your request, answer initial questions and arrange a convenient time for your first session.",
    icon: PhoneIcon,
  },
  {
    title: "Initial Consultation",
    desc: "Your first session is a gentle, unhurried conversation. We listen, explore what support might be helpful and explain how we work — with no obligation.",
    icon: ChatsCircleIcon,
  },
  {
    title: "Personalised Plan",
    desc: "Together we agree on a support approach — the type of sessions, frequency and any complementary practices such as yoga or mindfulness.",
    icon: MapTrifoldIcon,
  },
  {
    title: "Ongoing Sessions",
    desc: "Regular sessions provide a consistent, safe space for your work. We review progress with you and adapt our approach as your needs evolve.",
    icon: CalendarCheckIcon,
  },
  {
    title: "At Your Pace",
    desc: "There is no fixed timeline. You decide when you feel ready to conclude or take a break. We are here for as long as you find it beneficial.",
    icon: BirdIcon,
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "How It Works" }]}
        eyebrow="The process"
        title="How It Works"
        intro="We have made beginning as simple and comfortable as possible. Here is what to expect when you reach out to us."
        actions={
          <Link href="/booking" className={btn.primary}>
            Start with step one <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
          </Link>
        }
      />

      <section className={section}>
        <div className={wrapNarrow}>
          <ol className="relative">
            <span className="absolute bottom-8 left-7 top-8 w-px bg-gradient-to-b from-brand-soft/50 via-border to-transparent" aria-hidden />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={60} className="relative flex gap-6 pb-10 last:pb-0 sm:gap-8">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-brand-soft/40 bg-brand text-white ring-8 ring-ivory">
                  <s.icon size={24} weight="light" aria-hidden />
                </span>
                <div className={`${card} flex-1 p-6 sm:p-8`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Step {String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 text-[1.45rem] font-medium text-charcoal">{s.title}</h2>
                  <p className="mt-2 leading-relaxed text-text-muted">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <p className="mt-14 rounded-2xl border border-brand-soft/30 bg-butter-wash px-6 py-5 text-center text-[0.95rem] leading-relaxed text-text-muted">
            Sessions can be online or in person (in person when available). An appointment request is not an instant booking — our team
            will confirm with you.
          </p>
        </div>
      </section>

      <CtaBand title="Ready to take step one?" />
    </>
  );
}
