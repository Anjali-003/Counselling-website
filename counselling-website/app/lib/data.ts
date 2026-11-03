// Shared data for counselling services and professionals

export const counsellingServices = [
  { slug: "individual", title: "Individual Counselling", icon: "🌱", summary: "A safe, confidential space to explore personal challenges, emotions and goals at your own pace." },
  { slug: "relationship", title: "Relationship & Marriage", icon: "💛", summary: "Strengthen communication, rebuild trust and navigate relationship difficulties together." },
  { slug: "family", title: "Family Counselling", icon: "🏡", summary: "Address family dynamics, conflict and transitions in a supportive, structured setting." },
  { slug: "parenting", title: "Parenting Support", icon: "🤝", summary: "Guidance for parents navigating the challenges of raising children at every stage." },
  { slug: "stress", title: "Stress & Emotional Wellbeing", icon: "🌿", summary: "Learn practical tools to manage stress, anxiety and difficult emotions in daily life." },
  { slug: "life-changes", title: "Life Changes & Adjustment", icon: "🦋", summary: "Support through major transitions such as loss, career change, relocation or illness." },
  { slug: "personal-growth", title: "Personal Growth & Self-Understanding", icon: "✨", summary: "Deepen self-awareness, clarify values and move towards a more fulfilling life." },
  { slug: "rehabilitation", title: "Rehabilitation & Psychosocial Support", icon: "💪", summary: "Integrated support for recovery, rebuilding daily functioning and social participation." },
];

export const yogaServices = [
  { slug: "individual-yoga", title: "Individual Yoga", icon: "🧘", summary: "Personalised yoga sessions tailored to your body, goals and experience level." },
  { slug: "relaxation", title: "Relaxation", icon: "🌙", summary: "Gentle practices designed to release physical tension and calm the nervous system." },
  { slug: "breathing", title: "Breathing Techniques", icon: "💨", summary: "Pranayama and breathwork to reduce stress, improve focus and support mental clarity." },
  { slug: "stress-management", title: "Stress Management", icon: "🌊", summary: "Therapeutic yoga practices that help regulate the stress response and restore balance." },
  { slug: "meditation", title: "Meditation & Mindfulness", icon: "🕯️", summary: "Guided meditation and mindfulness practices to cultivate presence and inner peace." },
  { slug: "general-wellbeing", title: "General Wellbeing", icon: "☀️", summary: "Holistic sessions that nourish body, mind and spirit for overall health and vitality." },
  { slug: "beginners", title: "Beginners Yoga", icon: "🌸", summary: "A welcoming introduction to yoga with gentle pacing, clear guidance and no prior experience needed." },
  { slug: "older-adults", title: "Yoga for Older Adults", icon: "🌺", summary: "Gentle, adapted yoga practices designed to support mobility, strength and wellbeing in later years." },
];

// Professional details mirror the approved facts in app/lib/chatbot/knowledge.ts.
// Keep both in sync when anything changes.
export type ProfessionalProfile = {
  slug: string;
  name: string;
  role: string;
  image: string | null;
  bio: string;
  specialisms: string[];
  qualifications: string[];
  experience: string[];
  focus: "counselling" | "yoga" | "both";
};

export const professionals: ProfessionalProfile[] = [
  {
    slug: "aravind",
    name: "Aravind",
    role: "Counselling | Medical & Psychiatric Social Work",
    image: null, // [CONTENT NEEDED: photo]
    bio: "Child and family support, trauma-informed care and rehabilitation counselling.",
    specialisms: ["Family", "Parenting", "Children", "Trauma-informed support", "Rehabilitation support", "Relationships"],
    qualifications: [
      "Master of Social Work (MSW) and Bachelor of Social Work (BSW), School of Social Work, Roshni Nilaya, Mangalore",
      "Postgraduate Diploma in Health Science (Violence and Trauma), Auckland University of Technology, New Zealand (Pass with Merit)",
    ],
    experience: [
      "Rehabilitation counselling and therapeutic care",
      "Child and family support",
      "Trauma-informed support",
      "Psychoeducation and mental-health rehabilitation",
    ],
    focus: "counselling",
  },
  {
    slug: "jyoti-varma",
    name: "Jyoti Varma",
    role: "Counselling | M.A. Psychology | Yoga",
    image: null, // [CONTENT NEEDED: photo]
    bio: "Counselling and emotional wellbeing, with experience in online psychological support and rehabilitation.",
    specialisms: ["Stress", "Emotional wellbeing", "Personal growth", "Life changes", "Individual & relationship counselling", "Rehabilitation & psychosocial support"],
    qualifications: [
      "M.A. and B.A. in Psychology",
      "Diploma in Psychology and Counselling",
      "Diploma in Special Education",
      "500-Hour International Yoga Teacher Training",
    ],
    experience: [
      "Online consultant psychologist (Manochikitsa online platform)",
      "Several years as Senior Rehabilitation Counsellor — individual and group counselling, psychosocial rehabilitation, psychoeducation and independent-living support",
    ],
    focus: "both",
  },
  {
    slug: "lekha-sarojini-amma",
    name: "Lekha Sarojini Amma",
    role: "Yoga & Naturopathy",
    image: null, // [CONTENT NEEDED: photo]
    bio: "Over 20 years teaching yoga, breathing, meditation and relaxation to beginners and older adults.",
    specialisms: ["Yoga", "Breathing", "Meditation", "Relaxation", "Beginners", "Older adults"],
    qualifications: [
      "500-Hour International Yoga Teacher Training",
      "Gold Medalist, Diploma in Naturopathy",
      "Yoga therapy and meditation qualifications",
    ],
    experience: [
      "More than 20 years of yoga teaching experience",
      "Has taught more than 500 students, younger and older adults",
      "Styles: Hatha, Ashtanga, Kundalini, Kriya — plus breathing practices, meditation and relaxation",
    ],
    focus: "yoga",
  },
];

export const faqs = [
  {
    q: "What happens in a first counselling session?",
    a: "Your first session is a gentle introduction. You will have the opportunity to share what has brought you to counselling, ask questions and get a sense of how we work. There is no pressure to share more than you feel ready to.",
  },
  {
    q: "How long does counselling usually take?",
    a: "The length of the counselling journey varies from person to person. Some people find benefit in a few focused sessions; others choose to work over a longer period. We will regularly review together what feels most useful.",
  },
  {
    q: "Are sessions confidential?",
    a: "Yes. Confidentiality is fundamental to our practice. There are limited exceptions as required by professional ethical guidelines and the law, which will be explained fully at the outset.",
  },
  {
    q: "Do I need prior yoga experience to join?",
    a: "Not at all. Our yoga and wellbeing sessions are designed to welcome all levels, including complete beginners. Classes are adapted to individual needs.",
  },
  {
    q: "What is the difference between counselling and therapy?",
    a: "[CONTENT NEEDED: explanation of how the practice differentiates these terms]",
  },
  {
    q: "Are sessions online or in person?",
    a: "Sessions can be online or in person, with in-person sessions offered when available. Let us know your preference when you request an appointment.",
  },
  {
    q: "How do I book an appointment?",
    a: "You can submit an appointment request using our online form. Once received, a member of our team will be in touch to confirm availability and arrange your session.",
  },
];

// Booking form option labels (app/booking/page.tsx) differ from a few card titles.
const bookingNames: Record<string, string> = {
  relationship: "Relationship & Marriage Counselling",
  "stress-management": "Stress Management (Yoga)",
};
export const bookingNameFor = (s: { slug: string; title: string }) => bookingNames[s.slug] ?? s.title;
export const bookingHrefFor = (s: { slug: string; title: string }) =>
  `/booking?service=${encodeURIComponent(bookingNameFor(s))}`;
