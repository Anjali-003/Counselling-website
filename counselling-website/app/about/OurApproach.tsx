import { EyeIcon, HandHeartIcon, HeartIcon, PlantIcon } from "@phosphor-icons/react/dist/ssr";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { IconBadge } from "../components/ui/icons";
import { card, section, wrap } from "../components/ui/styles";

// Our Approach, as supplied in the client's website.docx (Page 3 — About Us → Our Approach). Wording kept exactly.
// Separate from app/approach/page.tsx (its own page, untouched).
const principles = [
  {
    icon: EyeIcon,
    title: "UNDERSTAND",
    desc: "Understanding the individual, their emotions, relationships and experiences.",
  },
  {
    icon: HandHeartIcon,
    title: "SUPPORT",
    desc: "Creating a respectful, compassionate and non-judgmental environment.",
  },
  {
    icon: HeartIcon,
    title: "HEAL",
    desc: "Supporting healthier coping, emotional wellbeing and positive change.",
  },
  {
    icon: PlantIcon,
    title: "GROW",
    desc: "Encouraging self-awareness, confidence, healthier relationships and personal growth.",
  },
];

export default function OurApproach() {
  return (
    <section id="our-approach" aria-labelledby="our-approach-title" className={`${section} scroll-mt-20`}>
      <div className={wrap}>
        <SectionHeading title={<span id="our-approach-title">Our Approach</span>} />

        <ol className="mt-14 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={(i % 4) * 80}
              className={`${card} relative flex flex-col p-7 sm:p-8`}
            >
              <span
                className="absolute right-6 top-5 font-serif text-5xl italic leading-none text-brand-mist"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <IconBadge size="lg">
                <p.icon size={26} weight="light" aria-hidden />
              </IconBadge>
              <h3 className="mt-6 text-[1.2rem] font-medium tracking-[0.1em] text-charcoal">
                {p.title}
              </h3>
              <span className="mt-4 block h-px w-10 bg-brand-soft" aria-hidden />
              <p className="mt-4 leading-relaxed text-text-muted">{p.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
