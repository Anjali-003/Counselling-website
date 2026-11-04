import { BriefcaseIcon, CertificateIcon, SealCheckIcon } from "@phosphor-icons/react/dist/ssr";
import Monogram from "../components/ui/Monogram";
import Reveal from "../components/ui/Reveal";
import { card, section, wrap } from "../components/ui/styles";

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
    <section
      id="jyoti-varma"
      aria-labelledby="jyoti-title"
      className={`${section} scroll-mt-20`}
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
          <h2 id="jyoti-title" className="mt-8 text-[2.25rem] font-medium leading-[1.1] text-charcoal sm:text-5xl">
            {profile.name}
          </h2>
          <p className="mt-3 text-[0.95rem] font-medium leading-snug text-brand">{profile.role}</p>
        </Reveal>

        {/* Details */}
        <div className="grid gap-6">
          <Reveal delay={80} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <CertificateIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Education &amp; Qualifications</h3>
            </div>
            <ul className="mt-6 divide-y divide-border">
              {profile.education.map((e) => (
                <li key={e.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-medium leading-snug text-charcoal">{e.title}</p>
                  {e.institution && <p className="mt-1 leading-relaxed text-text-muted">{e.institution}</p>}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <BriefcaseIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Professional Experience</h3>
            </div>
            <p className="mt-6 leading-relaxed text-text-muted">
              {profile.onlineRole.before}
              <strong className="font-medium text-charcoal">{profile.onlineRole.emphasis}</strong>
              {profile.onlineRole.after}
            </p>
            <p className="mt-5 leading-relaxed text-text-muted">{profile.rehabLead}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.rehab.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-brand-soft/30 bg-brand-mist/50 px-3.5 py-1.5 text-[0.88rem] font-medium text-brand-deep"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <SealCheckIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Additional Professional Development</h3>
            </div>
            <p className="mt-6 leading-relaxed text-text-muted">{profile.developmentLead}</p>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {profile.development.map((t) => (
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
