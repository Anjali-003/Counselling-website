import Reveal from "../../components/ui/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import { card, h3, section, split, wrap } from "../../components/ui/styles";
import ServiceIndex from "../ServiceIndex";
import YogaServiceCard from "./YogaServiceCard";
import { yogaServices, yogaStyles } from "./yogaContent";

const index = [...yogaServices.map((s) => ({ id: s.slug, label: s.title })), { id: "yoga-styles", label: yogaStyles.title }];

/** Section B of the Services page: the 7 services with a quick-jump list beside them, then yoga styles. */
export default function YogaServices() {
  return (
    <>
      <section id="yoga" className={`${section} scroll-mt-20`}>
        <div className={wrap}>
          <SectionHeading
            eyebrow="Yoga"
            title="Yoga & Wellbeing"
            intro="Yoga, breathing, relaxation and mindfulness-based wellbeing support designed to promote balance, flexibility and general wellbeing."
          />

          <div className={`${split} mt-12`}>
            <ServiceIndex label="Yoga and wellbeing services" items={index} />
            <div className={`${card} min-w-0 divide-y divide-line px-6 sm:px-8`}>
              {yogaServices.map((s) => (
                <YogaServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="yoga-styles" className={`${section} scroll-mt-20`}>
        <div className={wrap}>
          <SectionHeading eyebrow="Lekha’s experience" title={yogaStyles.title} intro={yogaStyles.description} />
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {yogaStyles.styles.map((name, i) => (
              <Reveal as="li" key={name} delay={i * 70} className={`${card} flex items-center justify-center px-4 py-9 text-center`}>
                <span className={`${h3} text-ink`}>{name}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
