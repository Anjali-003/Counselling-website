import { eyebrow as eyebrowCls } from "./styles";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  className = "",
  as: H = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
}) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <p className={`${eyebrowCls} ${centered ? "justify-center" : ""}`}>{eyebrow}</p>}
      <H className="mt-4 text-[2rem] font-medium leading-[1.15] text-charcoal sm:text-[2.5rem]">{title}</H>
      {intro && <p className="mt-5 text-[1.0625rem] leading-relaxed text-text-muted">{intro}</p>}
    </div>
  );
}
