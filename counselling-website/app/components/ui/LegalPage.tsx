import Link from "next/link";
import PageHero from "./PageHero";
import Pending from "./Pending";
import { section, wrap } from "./styles";

type Block = { heading?: string; body: string };

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

/** Shared layout for Privacy / Terms / Disclaimer. */
export default function LegalPage({
  title,
  href,
  updated,
  blocks,
}: {
  title: string;
  href: string;
  updated: string;
  blocks: Block[];
}) {
  return (
    <>
      <PageHero
        crumbs={[{ label: title }]}
        eyebrow="Legal"
        title={title}
        intro={
          <p className="text-base">
            Last updated: <Pending value={updated} fallback="—" />
          </p>
        }
      />
      <section className={section}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16`}>
          <nav aria-label="Legal pages" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === href ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-[0.92rem] transition-colors lg:rounded-xl ${
                      l.href === href ? "bg-brand-mist font-medium text-brand-deep" : "text-text-muted hover:bg-cream hover:text-charcoal"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="max-w-2xl leading-[1.9] text-text-muted">
            {blocks.map((b, i) => (
              <div key={i} className={i > 0 ? "mt-10" : ""}>
                {b.heading && <h2 className="mb-3 text-[1.5rem] font-medium text-charcoal">{b.heading}</h2>}
                <p>
                  <Pending value={b.body} fallback="This section is being prepared. Please contact us with any questions." />
                </p>
              </div>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
