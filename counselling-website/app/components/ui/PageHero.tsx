import { display, heroTop, lead, rise, wrap } from "./styles";

/** Shared hero for inner pages: title, intro and optional actions, centred on the page colour. */
export default function PageHero({
  title,
  intro,
  actions,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <section className={`${wrap} ${heroTop} text-center`}>
      <h1 className={`${display} ${rise} mx-auto max-w-3xl text-ink`}>{title}</h1>
      {intro && <div className={`${lead} ${rise} mx-auto mt-5 max-w-2xl [animation-delay:160ms]`}>{intro}</div>}
      {actions && <div className={`${rise} mt-8 flex flex-wrap justify-center gap-3 [animation-delay:240ms]`}>{actions}</div>}
    </section>
  );
}
