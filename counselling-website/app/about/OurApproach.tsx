import { EyeIcon, HandHeartIcon, HeartIcon, PlantIcon } from "@phosphor-icons/react/dist/ssr";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { card, h3, iconTile, section, small, wrap } from "../components/ui/styles";

// Our Approach, as supplied in the client's website.docx (Page 3 — About Us → Our Approach). Wording kept exactly.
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
        <SectionHeading id="our-approach-title" title="Our Approach" />

        <ol className="mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className={`${card} p-6`}>
              <span className={iconTile}>
                <p.icon size={22} aria-hidden />
              </span>
              <h3 className={`${h3} mt-5 lowercase text-ink first-letter:uppercase`}>{p.title}</h3>
              <p className={`${small} mt-2`}>{p.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
