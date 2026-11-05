import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { bookingHref } from "../../lib/site";
import { ServiceIcon } from "../../components/ui/icons";
import { card, cardHover, cardPad, h4, iconTile, linkArrow, small } from "../../components/ui/styles";
import type { YogaService } from "./yogaContent";

/** One yoga service as a card. */
export default function YogaServiceCard({ service }: { service: YogaService }) {
  const { slug, title, description, bookingService, aliases } = service;

  return (
    <article id={slug} aria-labelledby={`${slug}-title`} className={`${card} ${cardHover} ${cardPad} relative row-span-4 grid scroll-mt-28 grid-rows-subgrid gap-y-0`}>
      {aliases?.map((a) => (
        <span key={a} id={a} aria-hidden className="pointer-events-none absolute -top-28 left-0 h-0 w-0" />
      ))}

      <span className={iconTile}>
        <ServiceIcon slug={slug} size={22} />
      </span>
      <h3 id={`${slug}-title`} className={`${h4} mt-5 text-ink`}>
        {title}
      </h3>
      <p className={`${small} mt-2.5`}>{description}</p>
      <div className="mt-5 self-end">
        <Link href={bookingHref({ service: bookingService })} className={`${linkArrow} text-base`}>
          Book a Session <ArrowRightIcon size={15} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
