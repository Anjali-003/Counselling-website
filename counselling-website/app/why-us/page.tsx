import { CertificateIcon, GlobeHemisphereEastIcon, HeartIcon, LockKeyIcon, PlantIcon, TargetIcon } from "@phosphor-icons/react/dist/ssr";
import CtaBand from "../components/ui/CtaBand";
import PageHero from "../components/ui/PageHero";
import Pending from "../components/ui/Pending";
import Reveal from "../components/ui/Reveal";
import { IconBadge } from "../components/ui/icons";
import { card, section, wrap } from "../components/ui/styles";

export const metadata = { title: "Why Choose Us – HRLLEKHA CREATIONS" };

// Descriptions for "Professional Excellence" and "Holistic Care" are drawn from
// the approved facts in app/lib/chatbot/knowledge.ts.
const reasons = [
  { icon: TargetIcon, title: "Tailored to You", desc: "[CONTENT NEEDED: description of personalised approach]" },
  {
    icon: CertificateIcon,
    title: "Professional Excellence",
    desc: "Our team's qualifications include a Master of Social Work, an M.A. in Psychology, a Postgraduate Diploma in Health Science (Violence and Trauma) and 500-Hour International Yoga Teacher Training.",
  },
  {
    icon: PlantIcon,
    title: "Holistic Care",
    desc: "Counselling alongside yoga, breathing, meditation and relaxation — so your support can reflect both mind and body.",
  },
  { icon: LockKeyIcon, title: "Strict Confidentiality", desc: "Your privacy is protected at all times, in accordance with professional ethical standards." },
  { icon: HeartIcon, title: "Compassionate Practice", desc: "We bring genuine empathy, respect and non-judgement to every session." },
  { icon: GlobeHemisphereEastIcon, title: "Inclusive & Accessible", desc: "[CONTENT NEEDED: information on accessibility, language support, fees etc.]" },
];

const facts = [
  { num: "20+", label: "Years of yoga teaching experience" },
  { num: "500+", label: "Yoga students taught" },
  { num: "16", label: "Counselling & wellbeing services" },
];

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }, { label: "Why Choose Us" }]}
        eyebrow="Why choose us"
        title={
          <>
            Why <span className="whitespace-nowrap">HRLLEKHA CREATIONS</span>?
          </>
        }
        intro={
          <p>
            <Pending
              value="[CONTENT NEEDED: concise value proposition summarising why clients choose this practice]"
              fallback="Professional counselling and therapeutic yoga, offered with warmth, confidentiality and care for the whole person."
            />
          </p>
        }
      />

      <section className="bg-brand-deep">
        <dl className={`${wrap} grid divide-y divide-white/15 py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-10`}>
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col items-center px-6 py-6 text-center sm:py-2">
              <dt className="order-last mt-1 text-sm text-white/75">{f.label}</dt>
              <dd className="font-serif text-4xl text-butter sm:text-5xl">{f.num}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={section}>
        <ul className={`${wrap} grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={(i % 3) * 80} className={`${card} p-7 sm:p-8`}>
              <IconBadge size="lg">
                <r.icon size={26} weight="light" aria-hidden />
              </IconBadge>
              <h2 className="mt-6 text-xl font-medium text-charcoal">{r.title}</h2>
              <p className="mt-2 leading-relaxed text-text-muted">
                <Pending value={r.desc} />
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      <CtaBand title="Take the first step with confidence" />
    </>
  );
}
