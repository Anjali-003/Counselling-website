import { wrap } from "../../components/ui/styles";
import { counsellingServices } from "./counsellingContent";
import ServiceDetail from "./ServiceDetail";

/** Section A of the Services page: the 8 services as a grid of cards. */
export default function CounsellingServices() {
  return (
    <section id="counselling" className="scroll-mt-28 pt-5">
      <div className={`${wrap} grid gap-5 sm:grid-cols-2 xl:grid-cols-4`}>
        {counsellingServices.map((s) => (
          <ServiceDetail key={s.slug} service={s} />
        ))}
      </div>
    </section>
  );
}
