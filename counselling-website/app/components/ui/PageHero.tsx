import Link from "next/link";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import Botanical from "./Botanical";
import { eyebrow as eyebrowCls, grain, wrap } from "./styles";

type Crumb = { label: string; href?: string };

/** Shared hero for inner pages: breadcrumb, eyebrow, serif title, intro, optional actions/aside. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  actions,
  aside,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs?: Crumb[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className={`${grain} relative overflow-hidden border-b border-border/70`}>
      <Botanical className="pointer-events-none absolute -right-16 -top-10 hidden h-[420px] w-[420px] text-brand-soft/25 md:block" />
      <div className={`${wrap} relative pb-16 pt-10 sm:pb-20 sm:pt-14`}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-brand">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <CaretRightIcon size={12} aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-brand">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-charcoal">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={aside ? "grid items-end gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16" : ""}>
          <div className="max-w-3xl">
            <p className={eyebrowCls}>{eyebrow}</p>
            <h1 className="mt-5 text-[2.5rem] font-medium leading-[1.08] text-charcoal sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted">{intro}</div>}
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
