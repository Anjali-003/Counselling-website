import Link from "next/link";
import { professionals } from "../../lib/data";
import Monogram from "../../components/ui/Monogram";
import SectionHeading from "../../components/ui/SectionHeading";
import { card, cardHover, section, wrap } from "../../components/ui/styles";
import { counsellingServices } from "./counsellingContent";
import ServiceDetail from "./ServiceDetail";

/** The full Counselling section: quick-jump list, the 8 service blocks, then the practitioners who offer them. */
export default function CounsellingServices() {
  const team = professionals.filter((p) => p.focus === "counselling" || p.focus === "both");

  return (
    <>
      <section className={`${section} pb-0! md:pb-0!`}>
        <div className={wrap}>
          <nav aria-label="Counselling services">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-brand">Jump to a service</p>
            <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2.5">
              {counsellingServices.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="inline-block rounded-full border border-border bg-paper px-4 py-2 text-[0.85rem] font-medium text-charcoal transition-colors duration-200 hover:border-brand-soft/60 hover:bg-brand-mist hover:text-brand-deep"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className={`${section} pt-12! md:pt-14!`}>
        <div className={`${wrap} space-y-6`}>
          {counsellingServices.map((s, i) => (
            <ServiceDetail key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>

      {team.length > 0 && (
        <section className={`${section} bg-butter-wash`}>
          <div className={wrap}>
            <SectionHeading eyebrow="Who you’ll work with" title="Our counselling practitioners" />
            <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
              {team.map((p) => (
                <Link key={p.slug} href={`/professionals/${p.slug}`} className={`${card} ${cardHover} flex items-center gap-5 p-5`}>
                  <Monogram name={p.name} image={p.image} className="h-20 w-20 shrink-0 rounded-full" textClass="text-2xl" sizes="80px" />
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium text-charcoal">{p.name}</h3>
                    <p className="mt-0.5 text-[0.82rem] leading-snug text-brand">{p.role}</p>
                    <p className="mt-2 text-[0.88rem] leading-snug text-text-muted">{p.bio}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
