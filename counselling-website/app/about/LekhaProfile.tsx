import { ChipList, CredentialList, ProfilePanel, ProfileSection, ProfileText } from "./ProfileSection";

// Lekha Sarojini Amma's profile, as supplied in the client's website.docx (Page 3 — About Us → Lekha Sarojini Amma).
// Wording kept exactly. Mirrors AravindProfile.tsx and JyotiProfile.tsx. Self-contained on purpose: app/lib/data.ts and
// the chatbot knowledge base are shared with other pages and are not touched.
const profile = {
  name: "Lekha Sarojini Amma",
  role: "Yoga & Naturopathy",
  image: null as string | null, // [CONTENT NEEDED: photo] — same placeholder as app/lib/data.ts
  intro:
    "Lekha has more than 20 years of yoga teaching experience and has worked with more than 500 students across different age groups.",
  qualifications: [
    { title: "500-Hour International Yoga Teacher Training" },
    { title: "Gold Medalist — Diploma in Naturopathy" },
    { title: "International Yoga Certificate", institution: "Jai Yoga Academy" },
    { title: "Yoga & Naturopathy Qualification", institution: "Mahatma Gandhi University" },
    {
      title: "Yoga Therapist (Medical & Nursing)",
      institution: "National Certificate in Modular Employable Skills",
    },
    { title: "Certificate in Yoga and Meditation", institution: "University of Kerala" },
    { title: "B.A. Sanskrit", institution: "University of Calicut" },
  ] as { title: string; institution?: string }[],
  experienceLead: "Her yoga experience includes:",
  experience: [
    "Hatha Yoga",
    "Ashtanga Yoga",
    "Kundalini Yoga",
    "Kriya Yoga",
    "Meditation",
    "Breathing practices",
    "Relaxation",
    "Beginner yoga",
    "Yoga for older adults",
    "General wellbeing practices",
  ],
};

export default function LekhaProfile() {
  return (
    <ProfileSection id="lekha-sarojini-amma" titleId="lekha-title" name={profile.name} role={profile.role} image={profile.image} isBand>
      <ProfilePanel title="Qualifications">
        <CredentialList items={profile.qualifications} />
      </ProfilePanel>

      <ProfilePanel title="Experience">
        <ProfileText>{profile.intro}</ProfileText>
        <ProfileText className="mt-5">{profile.experienceLead}</ProfileText>
        <ChipList items={profile.experience} className="mt-4" />
      </ProfilePanel>
    </ProfileSection>
  );
}
