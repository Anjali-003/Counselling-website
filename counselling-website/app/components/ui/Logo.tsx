import Link from "next/link";
import { site } from "../../lib/site";

/** Two overlapping circles, counselling and yoga, on a black tile. Same drawing as app/icon.svg. */
export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-3 leading-none" aria-label={`${site.name} — home`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink">
        <svg viewBox="0 0 40 28" className="h-4 w-6" aria-hidden>
          <circle cx="14" cy="14" r="13" className="fill-white" />
          <circle cx="26" cy="14" r="13" className="fill-primary-soft" />
          <path d="M20 2.47a13 13 0 0 1 0 23.06 13 13 0 0 1 0-23.06Z" className="fill-primary" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span className="text-[0.9375rem] font-semibold text-ink sm:text-base">{site.name}</span>
        <span className="mt-1 text-xs text-muted">{site.tagline}</span>
      </span>
    </Link>
  );
}
