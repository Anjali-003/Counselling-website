import Image from "next/image";
import type { SiteImage } from "../../lib/site";
import Botanical from "./Botanical";

const sageBg =
  "bg-[radial-gradient(120%_80%_at_20%_10%,#fff1a6_0%,transparent_60%),radial-gradient(90%_70%_at_90%_90%,#d9a58f_0%,transparent_65%),linear-gradient(160deg,#fbe9c6_0%,#e8c4a8_100%)]";
const sandBg =
  "bg-[radial-gradient(120%_80%_at_80%_10%,#fff1a6_0%,transparent_60%),radial-gradient(90%_70%_at_10%_90%,#e3b9a4_0%,transparent_65%),linear-gradient(200deg,#fdf0d2_0%,#e5c8a6_100%)]";

/**
 * Photograph slot. Renders the real image when provided; otherwise an
 * understated botanical composition so layouts still feel finished.
 */
export default function ImageFrame({
  image,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  tone = "sage",
  label,
}: {
  image: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "sage" | "sand";
  /** Small caption for the fallback, e.g. "Photograph coming soon" (dev only) */
  label?: string;
}) {
  if (image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${tone === "sage" ? sageBg : sandBg} ${className}`} aria-hidden>
      <div className="absolute left-[12%] top-[14%] h-[38%] w-[38%] rounded-full bg-white/35 blur-2xl" />
      <div className="absolute bottom-[10%] right-[8%] h-[30%] w-[30%] rounded-full bg-brand-soft/25 blur-2xl" />
      <Botanical className="absolute bottom-[-6%] left-1/2 h-[78%] w-[78%] -translate-x-1/2 text-brand/40" />
      <div className="absolute inset-0 rounded-[inherit] ring-1 ring-black/[0.04] ring-inset" />
      {label && process.env.NODE_ENV !== "production" && (
        <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs text-warm-brown">{label}</span>
      )}
    </div>
  );
}
