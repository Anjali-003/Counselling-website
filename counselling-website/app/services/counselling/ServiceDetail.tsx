import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { bookingHref } from "../../lib/site";
import { ServiceIcon } from "../../components/ui/icons";
import { btn, btnArrow, bullet, h2, iconTile, small } from "../../components/ui/styles";
import type { CounsellingService } from "./counsellingContent";

/** One service, shown when it is chosen: title and description, scannable bullets, experience notes and Book a Session. */
export default function ServiceDetail({ service, active }: { service: CounsellingService; active: boolean }) {
  const { slug, title, description, listLabel, points, experience } = service;

  return (
    <article id={slug} aria-labelledby={`${slug}-title`} hidden={!active} className="animate-rise scroll-mt-28 motion-reduce:animate-none">
      <span className={iconTile}>
        <ServiceIcon slug={slug} size={22} />
      </span>
      <h3 id={`${slug}-title`} className={`${h2} mt-5 text-ink`}>
        {title}
      </h3>

      <p className="mt-4 max-w-2xl text-lg leading-[1.6] text-ink">{description}</p>

      {points && (
        <>
          {listLabel && <p className="mt-6 font-medium text-ink">{listLabel}</p>}
          <ul className={`${listLabel ? "mt-3" : "mt-6"} grid gap-x-8 gap-y-2.5 sm:grid-cols-2`}>
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 leading-normal text-muted">
                <span className={bullet} aria-hidden />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {experience && (
        <div className="mt-7 border-t border-line pt-6">
          <p className="font-medium text-ink">Professional experience</p>
          <div className="mt-2 space-y-2.5">
            {experience.map((e) => (
              <p key={e} className={small}>
                {e}
              </p>
            ))}
          </div>
        </div>
      )}

      <Link href={bookingHref({ service: title })} className={`${btn.primary} mt-8`}>
        Book a Session
        <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
      </Link>
    </article>
  );
}
