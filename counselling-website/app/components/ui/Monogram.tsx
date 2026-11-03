import Image from "next/image";

/** Portrait for a team member — photo when available, otherwise an elegant monogram. */
export default function Monogram({
  name,
  image,
  className = "",
  textClass = "text-5xl",
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: {
  name: string;
  image: string | null;
  className?: string;
  textClass?: string;
  sizes?: string;
}) {
  if (image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={image} alt={`Portrait of ${name}`} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[radial-gradient(90%_70%_at_30%_20%,#fff1a6_0%,transparent_70%),linear-gradient(160deg,#fcebc9_0%,#e6c3a6_100%)] ${className}`}
      role="img"
      aria-label={`${name} — photograph coming soon`}
    >
      <span className="absolute aspect-square h-[62%] rounded-full border border-brand/20" aria-hidden />
      <span className="absolute aspect-square h-[46%] rounded-full bg-paper/70" aria-hidden />
      <span className={`relative font-serif italic text-brand-deep ${textClass}`} aria-hidden>
        {initials}
      </span>
    </div>
  );
}
