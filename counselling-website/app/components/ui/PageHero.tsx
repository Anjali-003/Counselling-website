import Link from "next/link";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { display, lead, rise, wrap } from "./styles";

type Crumb = { label: string; href?: string };

/** Shared hero for inner pages: breadcrumb, label, title, intro and optional actions, centred on the page colour. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  actions,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs?: Crumb[];
  actions?: React.ReactNode;
}) {
  return (
    <section className={`${wrap} pb-4 pt-12 text-center sm:pt-16`}>
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <ol className="flex flex-wrap items-center justify-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <CaretRightIcon size={12} aria-hidden />
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <p className={`${rise} inline-block rounded-full bg-primary px-3.5 py-1 text-sm font-medium text-white`}>{eyebrow}</p>
      <h1 className={`${display} ${rise} mx-auto mt-5 max-w-3xl text-ink [animation-delay:80ms]`}>{title}</h1>
      {intro && <div className={`${lead} ${rise} mx-auto mt-5 max-w-2xl [animation-delay:160ms]`}>{intro}</div>}
      {actions && <div className={`${rise} mt-8 flex flex-wrap justify-center gap-3 [animation-delay:240ms]`}>{actions}</div>}
    </section>
  );
}
