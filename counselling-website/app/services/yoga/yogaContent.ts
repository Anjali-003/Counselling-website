// Yoga & Wellbeing content, taken from the client's website.docx (Page 2 — B. Yoga & Wellbeing).
// Wording is kept as supplied. Edit here to change the Yoga & Wellbeing section of /services.

export type YogaService = {
  /** Anchor id; also picks the service icon. */
  slug: string;
  title: string;
  description: string;
  /** Existing booking-form option to pre-select (the form lists these names; see app/contact/BookingForm.tsx). */
  bookingService: string;
  /** Extra anchor ids kept so older links (e.g. the home page's #older-adults) still land on this card. */
  aliases?: string[];
};

export const yogaServices: YogaService[] = [
  {
    slug: "individual-yoga",
    title: "Individual Yoga Sessions",
    description: "Yoga sessions based on general wellbeing goals and individual needs.",
    bookingService: "Individual Yoga",
  },
  {
    slug: "relaxation",
    title: "Yoga for Relaxation",
    description: "Gentle practices supporting relaxation and calmness.",
    bookingService: "Relaxation",
  },
  {
    slug: "breathing",
    title: "Breathing Practices",
    description: "Guided breathing and relaxation techniques.",
    bookingService: "Breathing Techniques",
  },
  {
    slug: "stress-management",
    title: "Yoga for Stress Management",
    description: "Yoga-based practices aimed at supporting relaxation and general stress management.",
    bookingService: "Stress Management (Yoga)",
  },
  {
    slug: "meditation",
    title: "Meditation & Mindfulness",
    description: "Practices focused on breathing, awareness, relaxation and mental calmness.",
    bookingService: "Meditation & Mindfulness",
  },
  {
    slug: "general-wellbeing",
    title: "General Wellbeing Yoga",
    description: "Yoga supporting flexibility, strength, balance, movement and general wellbeing.",
    bookingService: "General Wellbeing",
  },
  {
    slug: "beginners",
    title: "Yoga for Beginners & Older Adults",
    description:
      "Lekha’s experience includes teaching both younger and older students and helping beginners develop their yoga practice safely.",
    bookingService: "Beginners Yoga",
    aliases: ["older-adults"],
  },
];

export const yogaStyles = {
  title: "Yoga Styles",
  description: "Lekha’s CV lists experience with styles including Ashtanga, Hatha, Kundalini and Kriya yoga.",
  styles: ["Ashtanga Yoga", "Hatha Yoga", "Kundalini Yoga", "Kriya Yoga"],
};
