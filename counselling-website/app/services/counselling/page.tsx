import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import CtaBand from "../../components/ui/CtaBand";
import PageHero from "../../components/ui/PageHero";
import { btn, btnArrow } from "../../components/ui/styles";
import CounsellingServices from "./CounsellingServices";

export const metadata = {
  title: "Counselling Services – HRLLEKHA CREATIONS",
};

export default function CounsellingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: "Counselling" }]}
        eyebrow="Counselling"
        title="Counselling Services"
        intro="Professional and respectful support for emotional wellbeing, relationships, family concerns, stress, adjustment and personal growth."
        actions={
          <>
            <Link href="/booking" className={btn.primary}>
              Book a Session <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
            <Link href="/services/yoga" className={btn.outline}>
              Yoga &amp; Wellbeing
            </Link>
          </>
        }
      />
      <CounsellingServices />
      <CtaBand
        title="Ready to begin?"
        text="Book a session and we will be in touch to confirm availability and arrange your first appointment."
        primary={{ label: "Book a Session", href: "/booking" }}
      />
    </>
  );
}
