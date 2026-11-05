// Shared content from the client's website.docx.

// Team summaries for the home page, drawn from the client's website.docx. Each card lists four points so the three match.
// Full profiles live in app/about/*Profile.tsx; approved chatbot facts in app/lib/chatbot/knowledge.ts.
export type ProfessionalProfile = {
  slug: string; // also the anchor of the full profile on /about
  name: string;
  role: string;
  image: string | null;
  points: string[];
};

export const professionals: ProfessionalProfile[] = [
  {
    slug: "aravind",
    name: "Aravind",
    role: "Counselling | Medical & Psychiatric Social Work",
    image: null, // [CONTENT NEEDED: photo]
    points: [
      "MSW and Postgraduate Diploma in Health Science in Violence and Trauma",
      "Auckland University of Technology",
      "Rehabilitation counselling and therapeutic care",
      "Child and family support and mental-health-related work",
    ],
  },
  {
    slug: "jyoti-varma",
    name: "Jyoti Varma",
    role: "Counselling | M.A. Psychology | Yoga",
    image: null, // [CONTENT NEEDED: photo]
    points: [
      "M.A. in Psychology",
      "Rehabilitation counselling and online psychological and counselling support",
      "Diploma in Psychology and Counselling — The Career Academy",
      "500-Hour International Yoga Teacher Training",
    ],
  },
  {
    slug: "lekha-sarojini-amma",
    name: "Lekha Sarojini Amma",
    role: "Yoga & Naturopathy",
    image: null, // [CONTENT NEEDED: photo]
    points: [
      "More than 20 years of yoga teaching experience",
      "More than 500 students, including younger and older adults",
      "500-Hour International Yoga Teacher Training",
      "Gold Medalist — Diploma in Naturopathy",
    ],
  },
];

// The 12 questions are the client's (Page 4 — FAQ); the document gives no answers. Answers below use only facts stated
// elsewhere in the document. "[CONTENT NEEDED]" answers must come from the client: visitors see a "please get in touch" line.
export const faqs = [
  {
    q: "Do you provide online counselling?",
    a: "Yes. Online counselling is available. Choose “Online” as your session type when you request an appointment.",
  },
  {
    q: "Is counselling confidential?",
    a: "Yes. Counselling is confidential, with limited exceptions required by professional ethics and the law. These are explained at the start.",
  },
  { q: "How long is one counselling session?", a: "[CONTENT NEEDED: length of one counselling session]" },
  {
    q: "Which professional should I choose?",
    a: "Aravind and Jyoti Varma provide counselling, and Lekha Sarojini Amma provides yoga and wellbeing support. If you are not sure, use our chat or choose “No preference — please guide me” on the booking form and we will guide you.",
  },
  {
    q: "Do you provide relationship and marriage counselling?",
    a: "Yes. We support couples and individuals with communication problems, conflicts, emotional distance, adjustment within marriage and family or cultural pressures.",
  },
  {
    q: "Do you provide family and parenting support?",
    a: "Yes. We offer family counselling and parenting support, including family communication, family conflicts, parent-child communication and parenting stress.",
  },
  {
    q: "Can I book yoga separately?",
    a: "Yes. Select “Yoga” or “Meditation / Relaxation” on the booking form. You do not need to book counselling as well.",
  },
  { q: "Do you provide online yoga sessions?", a: "[CONTENT NEEDED: whether yoga sessions are available online]" },
  { q: "Which languages are available?", a: "[CONTENT NEEDED: languages offered]" },
  { q: "What are your session fees?", a: "[CONTENT NEEDED: session fees]" },
  { q: "How can I cancel or reschedule?", a: "[CONTENT NEEDED: cancellation and rescheduling policy]" },
  {
    q: "Do you provide emergency mental-health services?",
    pinned: true,
    a: "No. We do not provide emergency mental-health services. If you or someone else is in immediate danger, please call 112 or your local emergency number.",
  },
];
