import { body, h2 } from "./styles";

/** Sets the last word of a plain-text title in the accent colour. */
function Title({ children }: { children: React.ReactNode }) {
  if (typeof children !== "string") return children;
  const cut = children.lastIndexOf(" ");
  if (cut < 0) return children;
  return (
    <>
      {children.slice(0, cut + 1)}
      <span className="text-primary">{children.slice(cut + 1)}</span>
    </>
  );
}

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
  const centred = align === "center";
  return (
    <div className={`${centred ? "mx-auto max-w-2xl text-center" : ""} ${className}`}>
      {eyebrow && <p className="mb-2 text-[0.9375rem] font-medium text-primary">{eyebrow}</p>}
      <h2 id={id} className={`${h2} text-ink`}>
        <Title>{title}</Title>
      </h2>
      {intro && <p className={`${body} mt-3`}>{intro}</p>}
    </div>
  );
}
