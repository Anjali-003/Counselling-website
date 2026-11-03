import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, BriefcaseIcon, CertificateIcon } from "@phosphor-icons/react/dist/ssr";
import { professionals } from "../../lib/data";
import CtaBand from "../../components/ui/CtaBand";
import Monogram from "../../components/ui/Monogram";
import { btn, btnArrow, card, cardHover, eyebrow, grain, section, wrap } from "../../components/ui/styles";

export async function generateStaticParams() {
  return professionals.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const professional = professionals.find((p) => p.slug === slug);
  if (!professional) return {};
  return { title: `${professional.name} – HRLLEKHA CREATIONS`, description: professional.bio };
}

export default async function ProfessionalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const professional = professionals.find((p) => p.slug === slug);
  if (!professional) notFound();
  const others = professionals.filter((p) => p.slug !== slug);
  const bookHref = `/booking?professional=${encodeURIComponent(professional.name)}`;

  return (
    <>
      <section className={`${grain} border-b border-border/70`}>
        <div className={`${wrap} pb-16 pt-10 sm:pb-20`}>
          <Link href="/professionals" className="inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-deep">
            <ArrowLeftIcon size={16} aria-hidden /> Back to team
          </Link>

          <div className="mt-10 grid items-center gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr] lg:gap-16">
            <Monogram
              name={professional.name}
              image={professional.image}
              className="aspect-[4/5] rounded-[2rem] shadow-lift max-md:max-w-xs"
              textClass="text-7xl"
              sizes="(min-width: 1024px) 360px, 300px"
            />
            <div>
              <p className={eyebrow}>{professional.role}</p>
              <h1 className="mt-5 text-[2.5rem] font-medium leading-[1.08] text-charcoal sm:text-5xl lg:text-[3.5rem]">{professional.name}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">{professional.bio}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {professional.specialisms.map((sp) => (
                  <li key={sp} className="rounded-full border border-brand-soft/30 bg-white/70 px-3.5 py-1.5 text-[0.82rem] font-medium text-brand-deep">
                    {sp}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <Link href={bookHref} className={btn.primary}>
                  Request an Appointment with {professional.name.split(" ")[0]}
                  <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={`${wrap} grid gap-6 lg:grid-cols-2`}>
          {[
            { title: "Qualifications", icon: CertificateIcon, items: professional.qualifications },
            { title: "Experience", icon: BriefcaseIcon, items: professional.experience },
          ].map((block) => (
            <div key={block.title} className={`${card} p-7 sm:p-9`}>
              <div className="flex items-center gap-3">
                <block.icon size={24} weight="light" className="text-brand" aria-hidden />
                <h2 className="text-2xl font-medium text-charcoal">{block.title}</h2>
              </div>
              <ul className="mt-6 divide-y divide-border">
                {block.items.map((it) => (
                  <li key={it} className="py-3.5 leading-relaxed text-text-muted first:pt-0 last:pb-0">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-butter-wash py-16">
          <div className={wrap}>
            <h2 className="text-2xl font-medium text-charcoal">Other members of our team</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {others.map((p) => (
                <Link key={p.slug} href={`/professionals/${p.slug}`} className={`${card} ${cardHover} flex items-center gap-5 p-5`}>
                  <Monogram name={p.name} image={p.image} className="h-16 w-16 shrink-0 rounded-full" textClass="text-xl" sizes="64px" />
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium text-charcoal">{p.name}</h3>
                    <p className="text-[0.82rem] text-brand">{p.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand primary={{ label: "Request an Appointment", href: bookHref }} />
    </>
  );
}
