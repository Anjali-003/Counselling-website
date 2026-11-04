import { BriefcaseIcon, CertificateIcon, SealCheckIcon } from "@phosphor-icons/react/dist/ssr";
import Monogram from "../components/ui/Monogram";
import Reveal from "../components/ui/Reveal";
import { card, section, wrap } from "../components/ui/styles";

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
    <section
      id="aravind"
      aria-labelledby="aravind-title"
      className={`${section} scroll-mt-20 bg-butter-wash`}
    >
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20`}>
        {/* Identity */}
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Monogram
            name={profile.name}
            image={profile.image}
            className="aspect-[4/5] w-full max-w-xs rounded-[2rem] shadow-lift"
            textClass="text-7xl"
            sizes="(min-width: 1024px) 320px, 320px"
          />
          <h2 id="aravind-title" className="mt-8 text-[2.25rem] font-medium leading-[1.1] text-charcoal sm:text-5xl">
            {profile.name}
          </h2>
          <p className="mt-3 text-[0.95rem] font-medium leading-snug text-brand">{profile.role}</p>
        </Reveal>

        {/* Details */}
        <div className="grid gap-6">
          <Reveal delay={80} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <CertificateIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Education</h3>
            </div>
            <ul className="mt-6 divide-y divide-border">
              {profile.education.map((e) => (
                <li key={e.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-medium leading-snug text-charcoal">{e.title}</p>
                  <p className="mt-1 leading-relaxed text-text-muted">{e.institution}</p>
                  {e.note && <p className="text-[0.95rem] leading-relaxed text-brand">{e.note}</p>}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l-2 border-brand-soft pl-5 leading-relaxed text-text-muted">
              {profile.educationNote}
            </p>
          </Reveal>

          <Reveal delay={120} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <BriefcaseIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Professional Experience</h3>
            </div>
            <p className="mt-6 leading-relaxed text-text-muted">{profile.experienceLead}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.experience.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-brand-soft/30 bg-brand-mist/50 px-3.5 py-1.5 text-[0.88rem] font-medium text-brand-deep"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-text-muted">{profile.experienceNote}</p>
          </Reveal>

          <Reveal delay={160} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <SealCheckIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Relevant Training</h3>
            </div>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {profile.training.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 border-b border-border py-3 leading-relaxed text-text-muted last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0"
                >
                  <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-soft" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
