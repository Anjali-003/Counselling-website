import Link from "next/link";
import { site } from "../../lib/site";

/** The practice's name, set in type. */
export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex flex-col leading-none" aria-label={`${site.name} — home`}>
      <span className="font-serif text-[1.25rem] tracking-[0.04em] text-ink">{site.name}</span>
      <span className="mt-1.5 text-xs text-muted">{site.tagline}</span>
    </Link>
  );
}
