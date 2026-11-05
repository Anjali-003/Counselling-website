import CtaBand from "../components/ui/CtaBand";
import AravindProfile from "./AravindProfile";
import JyotiProfile from "./JyotiProfile";
import LekhaProfile from "./LekhaProfile";
import OurApproach from "./OurApproach";
import OurStory from "./OurStory";

export const metadata = {
  title: "About Us – HRLLEKHA CREATIONS",
  description: "Our story, our professionals Aravind, Jyoti Varma and Lekha Sarojini Amma, and our approach to counselling and yoga.",
};

// Page 3 of the client's website.docx: Our Story → Aravind → Jyoti → Lekha → Our Approach.
export default function AboutPage() {
  return (
    <>
      <h1 className="sr-only">About Us</h1>
      <OurStory />
      <AravindProfile />
      <JyotiProfile />
      <LekhaProfile />
      <OurApproach />
      <CtaBand />
    </>
  );
}
