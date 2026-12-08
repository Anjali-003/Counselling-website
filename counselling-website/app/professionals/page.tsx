import Link from "next/link";
import { ArrowRightIcon, CertificateIcon } from "@phosphor-icons/react/dist/ssr";
import { professionals } from "../lib/data";
import CtaBand from "../components/ui/CtaBand";
import Monogram from "../components/ui/Monogram";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import { btn, btnArrow, card, linkArrow, section, wrap } from "../components/ui/styles";

export const metadata = {
  title: "Our Team – HRLLEKHA CREATIONS",
};

export default function ProfessionalsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Team" }]}
        eyebrow="Our team"
        title="Meet the Professionals"
        intro="Our team brings experience, warmth and dedication to every session. We are committed to providing the highest standard of care."
      />

      <section className={section}>
        <div className={`${wrap} space-y-8`}>
          {professionals.map((p, i) => (
            <Reveal key={p.slug}>
              {/* <article id={p.slug} className={`${card} grid overflow-hidden md:grid-cols-[minmax(260px,340px)_1fr]`}> */}
              <article
  id={p.slug}
  className={`${card} grid overflow-hidden ${
    i % 2 === 1
      ? "md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)]"
      : "md:grid-cols-[minmax(260px,340px)_minmax(0,1fr)]"
  }`}
>
                <Monogram
                  name={p.name}
                  image={p.image}
                  className={`aspect-[4/3] md:aspect-auto md:min-h-full ${i % 2 === 1 ? "md:order-last" : ""}`}
                  textClass="text-6xl"
                  sizes="(min-width: 768px) 340px, 100vw"
                />
                
                {/* <div className="p-7 sm:p-10"> */}
                <div className="min-w-0 p-7 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{p.role}</p>
                  <h2 className="mt-3 text-[2rem] font-medium leading-tight text-charcoal">{p.name}</h2>
                  <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-text-muted">{p.bio}</p>

                  <div className="mt-7 grid gap-6 lg:grid-cols-2">
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-charcoal">Qualifications</h3>
                      <ul className="mt-3 space-y-2.5">
                        {p.qualifications.slice(0, 3).map((q) => (
                          <li key={q} className="flex gap-2.5 text-[0.9rem] leading-snug text-text-muted">
                            <CertificateIcon size={18} weight="light" className="mt-px shrink-0 text-brand" aria-hidden />
                            {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-charcoal">Areas of focus</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {p.specialisms.map((sp) => (
                          <li key={sp} className="rounded-full bg-brand-mist px-3 py-1 text-[0.8rem] font-medium text-brand-deep">
                            {sp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                    <Link href={`/booking?professional=${encodeURIComponent(p.name)}`} className={btn.primary}>
                      Book with {p.name.split(" ")[0]}
                      <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
                    </Link>
                    <Link href={`/professionals/${p.slug}`} className={linkArrow}>
                      Full profile <ArrowRightIcon size={16} aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure who to choose?"
        text="Tell us a little about what you are looking for and we will help match you with the right practitioner."
      />
    </>
  );
}
