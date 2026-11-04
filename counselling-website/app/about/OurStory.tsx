import Reveal from "../components/ui/Reveal";
import { section, wrap } from "../components/ui/styles";

// Our Story, as supplied in the client's website.docx (Page 3 — About Us). Wording kept exactly.
// The first paragraph is split only so its opening sentence can be set larger; read together it is unchanged.
const story = {
  title: "Our Story",
  lead: "We believe wellbeing begins with understanding.",
  paragraphs: [
    "Emotional difficulties, relationship challenges and life changes can affect the way we think, feel and connect with others.",
    "Our aim is to create a respectful and supportive space where people can talk openly, understand their experiences and develop healthier ways of coping and living.",
    "By bringing together counselling, psychology-related knowledge, psychosocial support, yoga and wellbeing practices, we aim to support the person as a whole.",
  ],
};

export default function OurStory() {
  const [rest, aim, whole] = story.paragraphs;

  return (
    <section id="our-story" aria-labelledby="our-story-title" className={`${section} scroll-mt-20`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20`}>
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <span className="mb-6 block h-px w-14 bg-brand-soft" aria-hidden />
          <h2 id="our-story-title" className="text-[2.25rem] font-medium leading-[1.1] text-charcoal sm:text-5xl">
            {story.title}
          </h2>
        </Reveal>

        <Reveal delay={100} className="max-w-2xl">
          <p>
            <span className="block font-serif text-[1.65rem] leading-snug text-brand-deep sm:text-[2.1rem]">{story.lead}</span>{" "}
            <span className="mt-5 block text-[1.0625rem] leading-[1.8] text-text-muted">{rest}</span>
          </p>
          <p className="mt-6 text-[1.0625rem] leading-[1.8] text-text-muted">{aim}</p>
          <p className="mt-10 border-l-2 border-brand-soft pl-6 font-serif text-[1.2rem] leading-relaxed text-charcoal sm:text-[1.35rem]">
            {whole}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
