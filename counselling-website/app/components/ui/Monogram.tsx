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
      className={`relative flex items-center justify-center overflow-hidden bg-brand-tint ${className}`}
      role="img"
      aria-label={`${name} — photograph coming soon`}
    >
      <span className={`relative font-semibold text-brand-dark ${textClass}`} aria-hidden>
        {initials}
      </span>
    </div>
  );
}
