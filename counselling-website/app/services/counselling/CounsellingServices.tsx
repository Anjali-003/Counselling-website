import SectionHeading from "../../components/ui/SectionHeading";
import { section, split, wrap } from "../../components/ui/styles";
import ServiceIndex from "../ServiceIndex";
import { counsellingServices } from "./counsellingContent";
import ServiceDetail from "./ServiceDetail";

const index = counsellingServices.map((s) => ({ id: s.slug, label: s.title }));

/** Section A of the Services page: the 8 service blocks, with a quick-jump list beside them. */
export default function CounsellingServices() {
  return (
    <section id="counselling" className={`${section} scroll-mt-20`}>
      <div className={wrap}>
        <SectionHeading
          eyebrow="Counselling"
          title="Counselling Services"
          intro="Professional and respectful support for emotional wellbeing, relationships, family concerns, stress, adjustment and personal growth."
        />

        <div className={`${split} mt-12`}>
          <ServiceIndex label="Counselling services" items={index} />
          <div className="grid min-w-0 gap-5">
            {counsellingServices.map((s) => (
              <ServiceDetail key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
