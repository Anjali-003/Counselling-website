import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { body, heroTop, wrap } from "../components/ui/styles";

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
    <section id="our-story" aria-labelledby="our-story-title" className={`${heroTop} scroll-mt-20 pb-20 lg:pb-24`}>
      <div className={wrap}>
        <SectionHeading id="our-story-title" title={story.title} />

        <Reveal className="mx-auto mt-12 max-w-2xl text-center">
          <p>
            <span className="block font-semibold text-[1.75rem] leading-[1.3] text-ink sm:text-[2rem]">{story.lead}</span>{" "}
            <span className={`${body} mt-4 block`}>{rest}</span>
          </p>
          <p className={`${body} mt-4`}>{aim}</p>
          <p className="mt-8 border-t border-line pt-8 font-semibold text-[1.375rem] leading-[1.45] text-ink">{whole}</p>
        </Reveal>
      </div>
    </section>
  );
}
