import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { bookingHref } from "../../lib/site";
import Reveal from "../../components/ui/Reveal";
import { ServiceIcon } from "../../components/ui/icons";
import { h4, iconTile, linkArrow, small } from "../../components/ui/styles";
import type { YogaService } from "./yogaContent";

/** One yoga service: a row with its icon, title and description, and a soft "Book a Session" link. */
export default function YogaServiceCard({ service }: { service: YogaService }) {
  const { slug, title, description, bookingService, aliases } = service;

  return (
    <Reveal>
      <article
        id={slug}
        aria-labelledby={`${slug}-title`}
        className="relative grid scroll-mt-28 gap-x-4 gap-y-3 py-6 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center"
      >
        {aliases?.map((a) => (
          <span key={a} id={a} aria-hidden className="pointer-events-none absolute -top-28 left-0 h-0 w-0" />
        ))}

        <span className={iconTile}>
          <ServiceIcon slug={slug} size={22} />
        </span>
        <div>
          <h3 id={`${slug}-title`} className={`${h4} text-ink`}>
            {title}
          </h3>
          <p className={`${small} mt-0.5 max-w-xl`}>{description}</p>
        </div>
        <Link href={bookingHref({ service: bookingService })} className={`${linkArrow} whitespace-nowrap text-[0.9375rem]`}>
          Book a Session <ArrowRightIcon size={15} aria-hidden />
        </Link>
      </article>
    </Reveal>
  );
}
