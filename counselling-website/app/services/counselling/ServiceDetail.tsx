import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { bookingHref } from "../../lib/site";
import { ServiceIcon } from "../../components/ui/icons";
import { bullet, card, cardHover, cardPad, h4, iconTile, linkArrow, small } from "../../components/ui/styles";
import type { CounsellingService } from "./counsellingContent";

/** One counselling service as a card. The rows line up with its neighbours through the parent grid. */
export default function ServiceDetail({ service }: { service: CounsellingService }) {
  const { slug, title, description, points } = service;

  return (
    <article id={slug} aria-labelledby={`${slug}-title`} className={`${card} ${cardHover} ${cardPad} row-span-5 grid scroll-mt-28 grid-rows-subgrid gap-y-0`}>
      <span className={iconTile}>
        <ServiceIcon slug={slug} size={22} />
      </span>
      <h3 id={`${slug}-title`} className={`${h4} mt-5 text-ink`}>
        {title}
      </h3>
      <p className={`${small} mt-2.5`}>{description}</p>
      <ul className="mt-4 space-y-1.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-sm leading-normal text-body">
            <span className={bullet} aria-hidden />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 self-end">
        <Link href={bookingHref({ service: title })} className={`${linkArrow} text-base`}>
          Book a Session <ArrowRightIcon size={15} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
