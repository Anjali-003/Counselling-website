import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { bookingHref } from "../../lib/site";
import Reveal from "../../components/ui/Reveal";
import { ServiceIcon } from "../../components/ui/icons";
import { btn, btnArrow, bullet, card, h3, iconTile, small } from "../../components/ui/styles";
import type { CounsellingService } from "./counsellingContent";

/** One service: title and Book a Session on one line, then the description, scannable bullets and experience notes. */
export default function ServiceDetail({ service }: { service: CounsellingService }) {
  const { slug, title, description, listLabel, points, experience } = service;

  return (
    <Reveal>
      <article id={slug} aria-labelledby={`${slug}-title`} className={`${card} scroll-mt-28 p-6 sm:p-8`}>
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-center gap-3.5">
            <span className={iconTile}>
              <ServiceIcon slug={slug} size={22} />
            </span>
            <h3 id={`${slug}-title`} className={`${h3} text-ink`}>
              {title}
            </h3>
          </div>
          <Link href={bookingHref({ service: title })} className={`${btn.outlineSm} shrink-0 self-start sm:self-center`}>
            Book a Session
            <ArrowRightIcon size={15} className={btnArrow} aria-hidden />
          </Link>
        </header>

        <p className="mt-5 max-w-2xl leading-[1.65] text-ink">{description}</p>

        {points && (
          <>
            {listLabel && <p className="mt-4 font-medium text-ink">{listLabel}</p>}
            <ul className={`${listLabel ? "mt-2.5" : "mt-4"} grid gap-x-8 gap-y-2 sm:grid-cols-2`}>
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.9375rem] leading-normal text-muted">
                  <span className={bullet} aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {experience && (
          <div className="mt-6 rounded-xl bg-canvas p-5">
            <p className="text-[0.9375rem] font-medium text-ink">Professional experience</p>
            <div className="mt-1.5 space-y-2.5">
              {experience.map((e) => (
                <p key={e} className={small}>
                  {e}
                </p>
              ))}
            </div>
          </div>
        )}
      </article>
    </Reveal>
  );
}
