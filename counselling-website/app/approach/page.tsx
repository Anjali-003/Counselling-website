import Link from "next/link";
import { ArrowRightIcon, FlowerLotusIcon, HandshakeIcon, PlantIcon, ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr";
import { images } from "../lib/site";
import CtaBand from "../components/ui/CtaBand";
import ImageFrame from "../components/ui/ImageFrame";
import PageHero from "../components/ui/PageHero";
import Pending from "../components/ui/Pending";
import Reveal from "../components/ui/Reveal";
import { IconBadge } from "../components/ui/icons";
import { linkArrow, section, wrap } from "../components/ui/styles";

export const metadata = { title: "Our Approach – HRLLEKHA CREATIONS" };

const principles = [
  {
    icon: PlantIcon,
    title: "Person-Centred Foundation",
    body: "[CONTENT NEEDED: description of person-centred approach and how it informs practice]",
  },
  {
    icon: ShareNetworkIcon,
    title: "Integrative Methods",
    body: "[CONTENT NEEDED: description of the integrative or eclectic therapeutic approaches used]",
  },
  {
    icon: FlowerLotusIcon,
    title: "Mind–Body Connection",
    body: "[CONTENT NEEDED: description of how yoga and counselling complement each other in the practice]",
  },
  {
    icon: HandshakeIcon,
    title: "Collaborative Partnership",
    body: "[CONTENT NEEDED: description of the collaborative working relationship between practitioner and client]",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }, { label: "Our Approach" }]}
        eyebrow="Our approach"
        title="How we work"
        intro={
          <p>
            <Pending
              value="[CONTENT NEEDED: overview of the therapeutic and yoga approach]"
              fallback="We bring professional counselling and yoga & wellbeing practices together — supporting you as a whole person, at a pace that feels right for you."
            />
          </p>
        }
      />

      <section className={section}>
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <ImageFrame image={images.approach} label="Approach image" className="aspect-[4/5] rounded-[2rem] shadow-lift max-lg:aspect-[16/10]" />
          </Reveal>

          <ol className="space-y-5">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 60} className="relative rounded-[1.5rem] border border-border bg-paper p-7 shadow-soft sm:p-9">
                <span className="absolute right-7 top-6 font-serif text-5xl italic text-brand-mist sm:right-9" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <IconBadge size="lg">
                  <p.icon size={26} weight="light" aria-hidden />
                </IconBadge>
                <h2 className="mt-6 text-[1.6rem] font-medium leading-snug text-charcoal">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-text-muted">
                  <Pending value={p.body} />
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-6">
        <div className={`${wrap} flex flex-col items-center gap-3 text-center`}>
          <p className="text-text-muted">Curious what the first steps look like?</p>
          <Link href="/how-it-works" className={linkArrow}>
            See how it works <ArrowRightIcon size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <CtaBand title="Experience our approach first-hand" />
    </>
  );
}
