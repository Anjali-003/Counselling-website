import { body, eyebrow as eyebrowCls, h2 } from "./styles";

/** Section title, centred by default, with its eyebrow directly above. */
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
    <div className={`max-w-[672px] ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && <p className={`${eyebrowCls} mb-2`}>{eyebrow}</p>}
      <h2 id={id} className={`${h2} text-ink`}>
        {title}
      </h2>
      {intro && <p className={`${body} mt-4`}>{intro}</p>}
    </div>
  );
}
