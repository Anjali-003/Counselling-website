import LegalPage from "../components/ui/LegalPage";

export const metadata = { title: "Disclaimer – HRLLEKHA CREATIONS" };

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      href="/disclaimer"
      updated="[CONTENT NEEDED: date]"
      blocks={[
        { body: "[CONTENT NEEDED: professional disclaimer — clarifying that website content is for information purposes only, does not constitute medical or therapeutic advice, and that clients should seek appropriate professional help for emergencies]" },
        { heading: "Not a Crisis Service", body: "[CONTENT NEEDED: emergency contact information and clarity that this is not a crisis intervention service]" },
        { heading: "Professional Advice", body: "[CONTENT NEEDED]" },
      ]}
    />
  );
}
