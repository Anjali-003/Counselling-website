import { BriefcaseIcon, CertificateIcon } from "@phosphor-icons/react/dist/ssr";
import Monogram from "../components/ui/Monogram";
import Reveal from "../components/ui/Reveal";
import { card, section, wrap } from "../components/ui/styles";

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
    <section
      id="lekha-sarojini-amma"
      aria-labelledby="lekha-title"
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
          <h2 id="lekha-title" className="mt-8 text-[2.25rem] font-medium leading-[1.1] text-charcoal sm:text-5xl">
            {profile.name}
          </h2>
          <p className="mt-3 text-[0.95rem] font-medium leading-snug text-brand">{profile.role}</p>
        </Reveal>

        {/* Details */}
        <div className="grid gap-6">
          <Reveal delay={80}>
            <p className="border-l-2 border-brand-soft pl-6 font-serif text-[1.2rem] leading-relaxed text-charcoal sm:text-[1.35rem]">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={120} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <CertificateIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Qualifications</h3>
            </div>
            <ul className="mt-6 divide-y divide-border">
              {profile.qualifications.map((q) => (
                <li key={q.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-medium leading-snug text-charcoal">{q.title}</p>
                  {q.institution && <p className="mt-1 leading-relaxed text-text-muted">{q.institution}</p>}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className={`${card} p-7 sm:p-9`}>
            <div className="flex items-center gap-3">
              <BriefcaseIcon size={24} weight="light" className="text-brand" aria-hidden />
              <h3 className="text-2xl font-medium text-charcoal">Experience</h3>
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
