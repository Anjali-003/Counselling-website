import Link from "next/link";
import PageHero from "./PageHero";
import Pending from "./Pending";
import { h3, section, split, stickyColumn, wrap } from "./styles";

type Block = { heading?: string; body: string };

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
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
        <div className={`${wrap} ${split}`}>
          <nav aria-label="Legal pages" className={stickyColumn}>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === href ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-[0.9375rem] transition-colors ${
                      l.href === href ? "bg-primary font-medium text-white" : "text-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="max-w-3xl rounded-card border border-line bg-surface p-6 leading-[1.75] text-muted shadow-card sm:p-10">
            {blocks.map((b, i) => (
              <div key={i} className={i > 0 ? "mt-10" : ""}>
                {b.heading && <h2 className={`${h3} mb-3 text-ink`}>{b.heading}</h2>}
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
