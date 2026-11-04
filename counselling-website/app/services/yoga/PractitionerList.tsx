import Link from "next/link";
import { professionals } from "../lib/data";
import Monogram from "../components/ui/Monogram";
import SectionHeading from "../components/ui/SectionHeading";
import { card, cardHover, section, wrap } from "../components/ui/styles";

/** "Who you'll work with" strip: practitioners whose focus matches (or is "both"). Reads from app/lib/data.ts. */
export default function PractitionerList({
  focus,
  title,
  bg = "",
}: {
  focus: "counselling" | "yoga";
  title: string;
  bg?: string;
}) {
  const team = professionals.filter((p) => p.focus === focus || p.focus === "both");
  if (team.length === 0) return null;

  return (
    <section className={`${section} ${bg}`}>
      <div className={wrap}>
        <SectionHeading eyebrow="Who you’ll work with" title={title} />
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
  );
}
