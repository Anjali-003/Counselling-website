import type { Icon } from "@phosphor-icons/react";
import Monogram from "../components/ui/Monogram";
import Reveal from "../components/ui/Reveal";
import { body, bullet, card, chip, h2, h3, iconTile, section, split, stickyColumn, wrap } from "../components/ui/styles";

/** One professional on the About page: portrait and name stay in view while the details scroll beside them. */
export function ProfileSection({
  id,
  titleId,
  name,
  role,
  image,
  children,
}: {
  id: string;
  titleId: string;
  name: string;
  role: string;
  image: string | null;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={titleId} className={`${section} scroll-mt-20`}>
      <div className={`${wrap} ${split}`}>
        <Reveal className={stickyColumn}>
          <Monogram name={name} image={image} className="h-28 w-28 rounded-full" textClass="text-3xl" sizes="112px" />
          <h2 id={titleId} className={`${h2} mt-5 text-ink`}>
            {name}
          </h2>
          <p className="mt-2 font-medium leading-snug text-primary">{role}</p>
        </Reveal>

        <div className="grid min-w-0 gap-5">{children}</div>
      </div>
    </section>
  );
}

/** A titled block of a profile. */
export function ProfilePanel({ icon: I, title, children }: { icon: Icon; title: string; children: React.ReactNode }) {
  return (
    <Reveal className={`${card} p-6 sm:p-8`}>
      <div className="flex items-center gap-3.5">
        <span className={iconTile}>
          <I size={22} aria-hidden />
        </span>
        <h3 className={`${h3} text-ink`}>{title}</h3>
      </div>
      <div className="mt-5">{children}</div>
    </Reveal>
  );
}

/** A profile's opening statement. */
export function ProfileIntro({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className={`${card} p-6 sm:p-8`}>
      <p className="text-xl font-medium leading-normal text-ink">{children}</p>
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
          {e.institution && <p className="mt-1 text-[0.9375rem] leading-normal text-muted">{e.institution}</p>}
          {e.note && <p className="mt-0.5 text-[0.9375rem] leading-normal text-primary">{e.note}</p>}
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
