import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Reveal from "../../components/ui/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import { card, linkArrow, section, wrap } from "../../components/ui/styles";
import PractitionerList from "../PractitionerList";
import YogaServiceCard from "./YogaServiceCard";
import { yogaServices, yogaStyles } from "./yogaContent";

/** The full Yoga & Wellbeing section: quick-jump list, the 7 services, yoga styles, practitioners and a pointer to Counselling. */
export default function YogaServices() {
  const last = yogaServices.length - 1;

  return (
    <>
      <section className={`${section} pb-0! md:pb-0!`}>
        <div className={wrap}>
          <nav aria-label="Yoga and wellbeing services">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-brand">Jump to a service</p>
            <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2.5">
              {[...yogaServices.map((s) => ({ id: s.slug, label: s.title })), { id: "yoga-styles", label: yogaStyles.title }].map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-block rounded-full border border-border bg-paper px-4 py-2 text-[0.85rem] font-medium text-charcoal transition-colors duration-200 hover:border-brand-soft/60 hover:bg-brand-mist hover:text-brand-deep"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className={`${section} mt-12 bg-butter-wash md:mt-14`}>
        <div className={wrap}>
          <SectionHeading eyebrow="Yoga & Wellbeing" title="Ways to practise with us" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {yogaServices.map((s, i) => (
              <YogaServiceCard key={s.slug} service={s} index={i} wide={i === last} />
            ))}
          </div>
        </div>
      </section>

      <section id="yoga-styles" className={`${section} scroll-mt-20`}>
        <div className={wrap}>
          <SectionHeading eyebrow="Lekha’s experience" title={yogaStyles.title} intro={yogaStyles.description} />
          <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {yogaStyles.styles.map((name, i) => (
              <Reveal as="li" key={name} delay={i * 70} className={`${card} flex items-center justify-center px-4 py-8 text-center`}>
                <span className="font-serif text-[1.25rem] leading-snug text-brand-deep sm:text-[1.4rem]">{name}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <PractitionerList focus="yoga" title="Our yoga & wellbeing practitioners" bg="bg-cream" />

      <section className="px-4 pt-14 sm:px-6 md:pt-18">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 rounded-[1.25rem] border border-border bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-medium text-charcoal">Looking for counselling support?</h2>
            <p className="mt-1.5 text-[0.95rem] text-text-muted">Our counselling services have their own page.</p>
          </div>
          <Link href="/services/counselling" className={`${linkArrow} shrink-0`}>
            View Counselling Services <ArrowRightIcon size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
