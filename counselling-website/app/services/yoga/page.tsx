import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import CtaBand from "../../components/ui/CtaBand";
import PageHero from "../../components/ui/PageHero";
import { btn, btnArrow } from "../../components/ui/styles";
import YogaServices from "./YogaServices";

export const metadata = {
  title: "Yoga & Wellbeing – HRLLEKHA CREATIONS",
};

export default function YogaPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: "Yoga & Wellbeing" }]}
        eyebrow="Yoga & Wellbeing"
        title="Yoga & Wellbeing"
        intro="Yoga, breathing, relaxation and mindfulness-based wellbeing support designed to promote balance, flexibility and general wellbeing."
        actions={
          <>
            <Link href="/booking" className={btn.primary}>
              Book a Session <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
            <Link href="/services/counselling" className={btn.outline}>
              Counselling
            </Link>
          </>
        }
      />
      <YogaServices />
      <CtaBand
        title="Start your wellbeing journey"
        text="Book a session and we will be in touch to confirm availability and arrange your first appointment."
        primary={{ label: "Book a Session", href: "/booking" }}
      />
    </>
  );
}
