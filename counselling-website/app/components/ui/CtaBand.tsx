import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Botanical from "./Botanical";
import { btn, btnArrow } from "./styles";

export default function CtaBand({
  title = "Ready to take the first step?",
  text = "Reaching out is an act of courage. We are here to listen, without judgement, at a pace that feels right for you.",
  primary = { label: "Request an Appointment", href: "/booking" },
  secondary = { label: "Get in Touch", href: "/contact" },
}: {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="px-4 pb-20 pt-4 sm:px-6 md:pb-28">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[2rem] bg-brand-ink px-6 py-16 text-center sm:px-12 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_300px_at_15%_0%,rgb(255_241_166/0.22),transparent_70%),radial-gradient(500px_300px_at_100%_100%,rgb(185_138_94/0.18),transparent_70%)] opacity-70"
          aria-hidden
        />
        <Botanical className="pointer-events-none absolute -bottom-10 -left-10 h-64 w-64 text-butter/20" />
        <Botanical className="pointer-events-none absolute -right-8 -top-12 h-56 w-56 rotate-180 text-butter/15" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-medium leading-tight text-white sm:text-[2.6rem]">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/75">{text}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={primary.href} className={btn.butter}>
              {primary.label}
              <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
            {secondary && (
              <Link href={secondary.href} className={btn.ghostLight}>
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
