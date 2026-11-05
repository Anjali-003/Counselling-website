import Link from "next/link";
import { site } from "../../lib/site";

/** The practice's name, set in type. */
export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex flex-col leading-none" aria-label={`${site.name} — home`}>
      <span className="text-base font-bold tracking-[-0.01em] text-ink">{site.name}</span>
      <span className="mt-1 text-xs text-muted">{site.tagline}</span>
    </Link>
  );
}
