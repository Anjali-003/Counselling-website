import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { bookingHrefFor, professionals } from "../lib/data";
import Monogram from "../components/ui/Monogram";
import Pending from "../components/ui/Pending";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { IconBadge, ServiceIcon } from "../components/ui/icons";
import { card, cardHover, linkArrow, section, wrap } from "../components/ui/styles";

type Service = { slug: string; title: string; summary: string };

/** Detailed service list + matching practitioners, shared by /services/counselling and /services/yoga. */
export default function ServiceCatalogue({
  services,
  focus,
  detailNote,
}: {
  services: Service[];
  focus: "counselling" | "yoga";
  detailNote: string;
}) {
  const team = professionals.filter((p) => p.focus === focus || p.focus === "both");

  return (
    <>
      <section className={section}>
        <div className={`${wrap} grid gap-5 md:grid-cols-2`}>
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 80}>
              <article id={s.slug} className={`${card} flex h-full flex-col p-7 sm:p-9`}>
                <div className="flex items-start gap-5">
                  <IconBadge size="lg">
                    <ServiceIcon slug={s.slug} size={26} />
                  </IconBadge>
                  <div className="min-w-0">
                    <h2 className="text-[1.4rem] font-medium leading-snug text-charcoal">{s.title}</h2>
                    <p className="mt-2 leading-relaxed text-text-muted">{s.summary}</p>
                  </div>
                </div>
                <div className="mt-5 flex-1 pl-0 text-[0.95rem] leading-relaxed text-text-muted sm:pl-19">
                  <Pending value={detailNote} />
                </div>
                <div className="mt-7 border-t border-border pt-5 sm:pl-19">
                  <Link href={bookingHrefFor(s)} className={`${linkArrow} text-[0.92rem]`}>
                    Request this service <ArrowRightIcon size={15} aria-hidden />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {team.length > 0 && (
        <section className={`${section} bg-butter-wash`}>
          <div className={wrap}>
            <SectionHeading
              eyebrow="Who you'll work with"
              title={focus === "yoga" ? "Our yoga & wellbeing practitioners" : "Our counselling practitioners"}
            />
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
