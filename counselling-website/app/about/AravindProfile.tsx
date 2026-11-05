import { BriefcaseIcon, CertificateIcon, SealCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { ChipList, CredentialList, DotList, ProfilePanel, ProfileSection, ProfileText } from "./ProfileSection";

// Aravind's profile, as supplied in the client's website.docx (Page 3 — About Us → Aravind). Wording kept exactly.
// Self-contained on purpose: app/lib/data.ts and the chatbot knowledge base are shared with other pages and are not touched.
const profile = {
  name: "Aravind",
  role: "Counselling | Medical & Psychiatric Social Work",
  image: null as string | null, // [CONTENT NEEDED: photo] — same placeholder as app/lib/data.ts
  education: [
    {
      title: "Postgraduate Diploma in Health Science — Violence and Trauma",
      institution: "Auckland University of Technology, New Zealand",
      note: "Pass with Merit",
    },
    {
      title: "Master of Social Work — MSW",
      institution: "School of Social Work, Roshni Nilaya, Mangalore",
    },
    {
      title: "Bachelor of Social Work — BSW",
      institution: "School of Social Work, Roshni Nilaya, Mangalore",
    },
  ],
  educationNote:
    "His MSW field experience included placement in a hospital setting as a student of Medical and Psychiatric Social Work.",
  experienceLead: "Areas of experience include:",
  experience: [
    "Rehabilitation counselling",
    "Therapeutic care",
    "Child and family support",
    "Trauma-informed support",
    "Psychoeducation",
    "Mental-health rehabilitation",
    "Individual support",
    "Family-related support",
  ],
  experienceNote: "His CV also lists freelance/counselling work in Auckland.",
  training: [
    "Residential Child & Youth Care",
    "Child development",
    "Relationship building",
    "Child protection",
    "Understanding traumatised children's behaviour",
    "Lego-Based Therapy",
    "Crisis Prevention/Safety Intervention",
  ],
};

export default function AravindProfile() {
  return (
    <ProfileSection id="aravind" titleId="aravind-title" name={profile.name} role={profile.role} image={profile.image}>
      <ProfilePanel icon={CertificateIcon} title="Education">
        <CredentialList items={profile.education} />
        <ProfileText className="mt-6">{profile.educationNote}</ProfileText>
      </ProfilePanel>

      <ProfilePanel icon={BriefcaseIcon} title="Professional Experience">
        <ProfileText>{profile.experienceLead}</ProfileText>
        <ChipList items={profile.experience} className="mt-4" />
        <ProfileText className="mt-6">{profile.experienceNote}</ProfileText>
      </ProfilePanel>

      <ProfilePanel icon={SealCheckIcon} title="Relevant Training">
        <DotList items={profile.training} />
      </ProfilePanel>
    </ProfileSection>
  );
}
