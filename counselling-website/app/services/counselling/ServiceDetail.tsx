import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Reveal from "../../components/ui/Reveal";
import { IconBadge, ServiceIcon } from "../../components/ui/icons";
import { btn, btnArrow, card } from "../../components/ui/styles";
import type { CounsellingService } from "./counsellingContent";

/** One service: title + Book a Session on the left; description, scannable bullets and experience notes on the right. */
export default function ServiceDetail({ service, index }: { service: CounsellingService; index: number }) {
  const { slug, title, description, listLabel, points, experience } = service;
  const bookingHref = `/booking?service=${encodeURIComponent(title)}`;

  return (
    <Reveal delay={(index % 2) * 60}>
      <article
        id={slug}
        aria-labelledby={`${slug}-title`}
        className={`${card} grid scroll-mt-28 gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14`}
      >
        <header className="flex flex-col items-start">
          <div className="flex items-center gap-4">
            <IconBadge size="lg">
              <ServiceIcon slug={slug} size={26} />
            </IconBadge>
            <span className="font-serif text-2xl italic text-brand-soft" aria-hidden>
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h2 id={`${slug}-title`} className="mt-6 text-[1.6rem] font-medium leading-snug text-charcoal sm:text-[1.85rem]">
            {title}
          </h2>
          <Link href={bookingHref} className={`${btn.primary} mt-7 max-lg:w-full sm:max-lg:w-auto lg:mt-auto`}>
            Book a Session
            <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
          </Link>
        </header>

        <div className="min-w-0 border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
          <p className="text-[1.0625rem] leading-relaxed text-charcoal">{description}</p>

          {points && (
            <>
              {listLabel && <p className="mt-5 text-[0.95rem] font-medium text-brand-deep">{listLabel}</p>}
              <ul className={`${listLabel ? "mt-3" : "mt-5"} grid gap-x-8 gap-y-3 sm:grid-cols-2`}>
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[0.97rem] leading-snug text-text-muted">
                    <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-soft" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {experience && (
            <div className="mt-7 rounded-2xl border border-border bg-cream p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Professional experience</p>
              <div className="mt-3 space-y-3">
                {experience.map((e) => (
                  <p key={e} className="text-[0.95rem] leading-relaxed text-text-muted">
                    {e}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}
