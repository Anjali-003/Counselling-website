import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import { btn, btnArrow } from "../components/ui/styles";
import CounsellingServices from "./counselling/CounsellingServices";
import HowItWorks from "./HowItWorks";
import ServicesSwitch from "./ServicesSwitch";
import YogaServices from "./yoga/YogaServices";

export const metadata = {
  title: "Counselling & Yoga Services – HRLLEKHA CREATIONS",
  description: "Counselling, relationship, family and parenting support, psychosocial support, and yoga and wellbeing services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="What we offer"
        title="Counselling & Yoga Services"
        actions={
          <>
            <a href="#counselling" className={btn.primary}>
              Explore Counselling
              <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </a>
            <a href="#yoga" className={btn.outline}>
              Explore Yoga
            </a>
            <Link href="#how-it-works" className={btn.outline}>
              How It Works
            </Link>
          </>
        }
      />
      <ServicesSwitch counselling={<CounsellingServices />} yoga={<YogaServices />} />
      <HowItWorks />
      <CtaBand />
    </>
  );
}
