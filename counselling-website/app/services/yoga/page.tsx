import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { yogaServices } from "../../lib/data";
import CtaBand from "../../components/ui/CtaBand";
import PageHero from "../../components/ui/PageHero";
import { btn, btnArrow } from "../../components/ui/styles";
import ServiceCatalogue from "../ServiceCatalogue";

export const metadata = {
  title: "Yoga & Wellbeing – HRLLEKHA CREATIONS",
};

export default function YogaPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: "Yoga & Wellbeing" }]}
        eyebrow="Yoga & Wellbeing"
        title="Yoga & Wellbeing Services"
        intro="Gentle, therapeutic yoga and mindfulness practices to restore balance, ease stress and nurture your whole self. All levels welcome, including complete beginners."
        actions={
          <>
            <Link href="/booking" className={btn.primary}>
              Request an Appointment <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
            <Link href="/services/counselling" className={btn.outline}>
              Counselling
            </Link>
          </>
        }
      />
      <ServiceCatalogue
        services={yogaServices}
        focus="yoga"
        detailNote="[CONTENT NEEDED: further details about this yoga/wellbeing service]"
      />
      <CtaBand title="Start your wellbeing journey" text="Sessions are adapted to your body, goals and experience. Request an appointment and we will be in touch." />
    </>
  );
}
