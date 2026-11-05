import { body, h2 } from "./styles";

/** Section title, centred by default. `eyebrow` is a small label above it. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  align = "center",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-2xl text-center" : ""} ${className}`}>
      {eyebrow && <p className="mb-3 text-sm text-muted">{eyebrow}</p>}
      <h2 id={id} className={`${h2} text-ink`}>
        {title}
      </h2>
      {intro && <p className={`${body} mt-4`}>{intro}</p>}
    </div>
  );
}
