import Monogram from "../components/ui/Monogram";
import Reveal from "../components/ui/Reveal";
import { band, body, bullet, card, cardPad, chip, h2, h3, section, split, stickyColumn, wrap } from "../components/ui/styles";

/** One professional on the About page: portrait and name stay in view while the details scroll beside them. */
export function ProfileSection({
  id,
  titleId,
  name,
  role,
  image,
  isBand = false,
  children,
}: {
  id: string;
  titleId: string;
  name: string;
  role: string;
  image: string | null;
  isBand?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={titleId} className={`${section} ${isBand ? band : ""} scroll-mt-20`}>
      <div className={`${wrap} ${split}`}>
        <Reveal className={stickyColumn}>
          <Monogram name={name} image={image} className="h-24 w-24 rounded-full" textClass="text-3xl" sizes="96px" />
          <h2 id={titleId} className={`${h2} mt-5 text-ink`}>
            {name}
          </h2>
          <p className="mt-3 leading-snug text-muted">{role}</p>
        </Reveal>

        <div className="grid min-w-0 gap-5">{children}</div>
      </div>
    </section>
  );
}

/** A titled block of a profile. */
export function ProfilePanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className={`${card} ${cardPad}`}>
      <h3 className={`${h3} text-ink`}>{title}</h3>
      <div className="mt-5">{children}</div>
    </Reveal>
  );
}

export function ProfileText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`${body} ${className}`}>{children}</p>;
}

/** Qualifications: title with the awarding institution beneath. */
export function CredentialList({ items }: { items: { title: string; institution?: string; note?: string }[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {items.map((e) => (
        <li key={e.title}>
          <p className="font-medium leading-snug text-ink">{e.title}</p>
          {e.institution && <p className="mt-1 text-base leading-normal text-muted">{e.institution}</p>}
          {e.note && <p className="mt-0.5 text-base leading-normal text-brand">{e.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export function ChipList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className={chip}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function DotList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-2.5 sm:grid-cols-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 leading-normal text-muted">
          <span aria-hidden className={bullet} />
          {t}
        </li>
      ))}
    </ul>
  );
}
