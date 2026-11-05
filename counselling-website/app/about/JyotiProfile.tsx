import { BriefcaseIcon, CertificateIcon, SealCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { ChipList, CredentialList, DotList, ProfilePanel, ProfileSection, ProfileText } from "./ProfileSection";

// Jyoti Varma's profile, as supplied in the client's website.docx (Page 3 — About Us → Jyoti Varma). Wording kept exactly.
// Mirrors AravindProfile.tsx. Self-contained on purpose: app/lib/data.ts and the chatbot knowledge base are shared
// with other pages and are not touched.
const profile = {
  name: "Jyoti Varma",
  role: "Counselling | M.A. Psychology | Yoga",
  image: null as string | null, // [CONTENT NEEDED: photo] — same placeholder as app/lib/data.ts
  education: [
    {
      title: "Master of Arts — Psychology",
      institution: "National Post Graduate College, Lucknow",
    },
    {
      title: "Bachelor of Arts — Psychology",
    },
    {
      title: "Diploma in Psychology and Counselling",
      institution: "The Career Academy",
    },
    {
      title: "Diploma in Special Education",
      institution: "Brindavan Education Trust, Bangalore",
    },
    {
      title: "500-Hour International Yoga Teacher Training",
    },
  ] as { title: string; institution?: string }[],
  onlineRole: {
    before: "Jyoti has worked as an ",
    emphasis: "Online Consultant Psychologist",
    after: " with Manochikitsa Online Platform, providing virtual counselling and psychological wellbeing support.",
  },
  rehabLead: "She also worked for several years as a Senior Rehabilitation Counsellor, including:",
  rehab: [
    "Individual counselling",
    "Group counselling",
    "Psychosocial rehabilitation",
    "Psychoeducation",
    "Independent-living support",
    "Mental-health support",
  ],
  developmentLead: "Her CV includes training in:",
  development: [
    "Trauma-informed care",
    "Childhood trauma and development",
    "Self-care in trauma-informed organisations",
    "Understanding traumatised children's behaviour",
  ],
};

export default function JyotiProfile() {
  return (
    <ProfileSection id="jyoti-varma" titleId="jyoti-title" name={profile.name} role={profile.role} image={profile.image}>
      <ProfilePanel icon={CertificateIcon} title="Education & Qualifications">
        <CredentialList items={profile.education} />
      </ProfilePanel>

      <ProfilePanel icon={BriefcaseIcon} title="Professional Experience">
        <ProfileText>
          {profile.onlineRole.before}
          <strong className="font-medium text-ink">{profile.onlineRole.emphasis}</strong>
          {profile.onlineRole.after}
        </ProfileText>
        <ProfileText className="mt-5">{profile.rehabLead}</ProfileText>
        <ChipList items={profile.rehab} className="mt-4" />
      </ProfilePanel>

      <ProfilePanel icon={SealCheckIcon} title="Additional Professional Development">
        <ProfileText>{profile.developmentLead}</ProfileText>
        <DotList items={profile.development} className="mt-4" />
      </ProfilePanel>
    </ProfileSection>
  );
}
