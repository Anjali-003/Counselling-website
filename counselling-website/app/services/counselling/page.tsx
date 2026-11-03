import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { counsellingServices } from "../../lib/data";
import CtaBand from "../../components/ui/CtaBand";
import PageHero from "../../components/ui/PageHero";
import { btn, btnArrow } from "../../components/ui/styles";
import ServiceCatalogue from "../ServiceCatalogue";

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
        intro="Professional, compassionate counselling for individuals, couples and families — tailored to your unique circumstances."
        actions={
          <>
            <Link href="/booking" className={btn.primary}>
              Request an Appointment <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
            <Link href="/services/yoga" className={btn.outline}>
              Yoga &amp; Wellbeing
            </Link>
          </>
        }
      />
      <ServiceCatalogue
        services={counsellingServices}
        focus="counselling"
        detailNote="[CONTENT NEEDED: further details about this counselling service]"
      />
      <CtaBand title="Ready to begin?" text="Request an appointment and we will be in touch to confirm availability and arrange your first session." />
    </>
  );
}
