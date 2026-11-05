import { FlowerLotusIcon } from "@phosphor-icons/react/dist/ssr";
import { cardPad, h3, iconTile, wrap } from "../../components/ui/styles";
import YogaServiceCard from "./YogaServiceCard";
import { yogaServices, yogaStyles } from "./yogaContent";

/** Section B of the Services page: the 7 services as a grid of cards, then yoga styles. */
export default function YogaServices() {
  return (
    <section id="yoga" className="scroll-mt-28 pt-5">
      <div className={wrap}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {yogaServices.map((s) => (
            <YogaServiceCard key={s.slug} service={s} />
          ))}
        </div>

        <div id="yoga-styles" className={`${cardPad} mt-5 grid scroll-mt-28 items-center gap-5 rounded-card border border-brand-border bg-brand-soft md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]`}>
          <div className="flex items-center gap-4">
            <span className={iconTile}>
              <FlowerLotusIcon size={22} weight="light" aria-hidden />
            </span>
            <div>
              <p className="text-sm text-muted">Lekha’s experience</p>
              <h3 className={`${h3} text-ink`}>{yogaStyles.title}</h3>
            </div>
          </div>
          <div>
            <p className="text-base leading-[1.6] text-body">{yogaStyles.description}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {yogaStyles.styles.map((name) => (
                <li key={name} className="rounded-full border border-brand-border bg-surface px-3 py-1 text-sm text-ink">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
