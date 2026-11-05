import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { body, card, section, wrap } from "../components/ui/styles";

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
      <div className={wrap}>
        <SectionHeading id="our-story-title" title={story.title} />

        <Reveal className={`${card} mx-auto mt-10 max-w-3xl p-6 sm:p-10`}>
          <p>
            <span className="block text-2xl font-semibold leading-snug tracking-[-0.01em] text-ink">{story.lead}</span>{" "}
            <span className={`${body} mt-4 block`}>{rest}</span>
          </p>
          <p className={`${body} mt-4`}>{aim}</p>
          <p className="mt-6 border-t border-line pt-6 font-medium leading-[1.6] text-ink">{whole}</p>
        </Reveal>
      </div>
    </section>
  );
}
