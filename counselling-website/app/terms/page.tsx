import LegalPage from "../components/ui/LegalPage";

export const metadata = { title: "Terms & Conditions – HRLLEKHA CREATIONS" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      href="/terms"
      updated="[CONTENT NEEDED: date]"
      blocks={[
        { body: "[CONTENT NEEDED: full terms of use for the website and services — including acceptable use, intellectual property, limitations of liability and governing law]" },
        { heading: "Use of This Website", body: "[CONTENT NEEDED]" },
        { heading: "Service Terms", body: "[CONTENT NEEDED]" },
        { heading: "Intellectual Property", body: "[CONTENT NEEDED]" },
      ]}
    />
  );
}
