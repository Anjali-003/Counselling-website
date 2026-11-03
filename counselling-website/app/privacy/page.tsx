import LegalPage from "../components/ui/LegalPage";

export const metadata = { title: "Privacy Policy – HRLLEKHA CREATIONS" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      href="/privacy"
      updated="[CONTENT NEEDED: date]"
      blocks={[
        { body: "[CONTENT NEEDED: full privacy policy — including data collection, processing, storage, retention and client rights in accordance with applicable law]" },
        { heading: "Information We Collect", body: "[CONTENT NEEDED]" },
        { heading: "How We Use Your Information", body: "[CONTENT NEEDED]" },
        { heading: "Confidentiality", body: "[CONTENT NEEDED]" },
        { heading: "Contact", body: "[CONTENT NEEDED: contact details for data enquiries]" },
      ]}
    />
  );
}
