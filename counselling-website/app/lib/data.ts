// Shared content from the client's website.docx.

// Team summaries for the home page, drawn from the client's website.docx. Each card lists four points so the three match.
// Full profiles live in app/about/*Profile.tsx. `line` and `facts` are the approved chatbot facts, read by app/lib/chatbot/knowledge.ts.
export type ProfessionalProfile = {
  slug: string; // also the anchor of the full profile on /about
  name: string;
  role: string;
  image: string | null;
  points: string[];
  line: string; // one-line summary on the chatbot's card
  facts: string[]; // given to the chatbot model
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
    line: "Child and family support, trauma-informed care and rehabilitation counselling.",
    facts: [
      "Master of Social Work (MSW) and Bachelor of Social Work (BSW), School of Social Work, Roshni Nilaya, Mangalore.",
      "Postgraduate Diploma in Health Science (Violence and Trauma), Auckland University of Technology, New Zealand (Pass with Merit).",
      "Experience: rehabilitation counselling, therapeutic care, child and family support, trauma-informed support, psychoeducation, mental-health rehabilitation, family-related support.",
      "Best suited topics: family, parenting, children, trauma-informed and rehabilitation support, relationships.",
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
    line: "Counselling and emotional wellbeing, with experience in online psychological support and rehabilitation.",
    facts: [
      "M.A. and B.A. in Psychology; Diploma in Psychology and Counselling; Diploma in Special Education; 500-Hour International Yoga Teacher Training.",
      "Experience: online consultant psychologist (Manochikitsa online platform); several years as Senior Rehabilitation Counsellor (individual and group counselling, psychosocial rehabilitation, psychoeducation, independent-living support).",
      "Best suited topics: stress, emotional wellbeing, personal growth, life changes, individual and relationship counselling, rehabilitation and psychosocial support.",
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
    line: "Over 20 years teaching yoga, breathing, meditation and relaxation to beginners and older adults.",
    facts: [
      "More than 20 years of yoga teaching experience; has taught more than 500 students, younger and older adults.",
      "500-Hour International Yoga Teacher Training; Gold Medalist, Diploma in Naturopathy; yoga therapy and meditation qualifications.",
      "Styles: Hatha, Ashtanga, Kundalini, Kriya. Also breathing practices, meditation, relaxation, beginner yoga, yoga for older adults.",
      "Best suited topics: yoga, breathing, meditation, relaxation, beginners, older adults.",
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
