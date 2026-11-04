import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Reveal from "../../components/ui/Reveal";
import { IconBadge, ServiceIcon } from "../../components/ui/icons";
import { card, cardHover, linkArrow } from "../../components/ui/styles";
import type { YogaService } from "./yogaContent";

/** One yoga service: a calm, compact card with a soft "Book a Session" text link. */
export default function YogaServiceCard({ service, index, wide = false }: { service: YogaService; index: number; wide?: boolean }) {
  const { slug, title, description, bookingService, aliases } = service;
  const bookingHref = `/booking?service=${encodeURIComponent(bookingService)}`;

  return (
    <Reveal delay={(index % 3) * 70} className={wide ? "sm:col-span-2 lg:col-span-3" : ""}>
      <article
        id={slug}
        aria-labelledby={`${slug}-title`}
        className={`${card} ${cardHover} relative flex h-full scroll-mt-28 flex-col p-7 sm:p-8 ${
          wide ? "gap-6 lg:flex-row lg:items-center lg:gap-10 lg:p-10" : ""
        }`}
      >
        {aliases?.map((a) => (
          <span key={a} id={a} aria-hidden className="pointer-events-none absolute -top-28 left-0 h-0 w-0" />
        ))}

        <div className={wide ? "flex items-center gap-5 lg:w-[38%] lg:shrink-0" : ""}>
          <IconBadge size="lg">
            <ServiceIcon slug={slug} size={26} />
          </IconBadge>
          {wide && (
            <h3 id={`${slug}-title`} className="text-[1.3rem] font-medium leading-snug text-charcoal">
              {title}
            </h3>
          )}
        </div>

        {!wide && (
          <h3 id={`${slug}-title`} className="mt-6 text-[1.3rem] font-medium leading-snug text-charcoal">
            {title}
          </h3>
        )}

        <div className={`flex flex-1 flex-col ${wide ? "lg:flex-row lg:items-center lg:justify-between lg:gap-10" : ""}`}>
          <p className={`${wide ? "" : "mt-3 flex-1"} leading-relaxed text-text-muted`}>{description}</p>
          <Link href={bookingHref} className={`${linkArrow} mt-6 text-[0.92rem] ${wide ? "lg:mt-0 lg:shrink-0" : "border-t border-border pt-5"}`}>
            Book a Session <ArrowRightIcon size={15} aria-hidden />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
