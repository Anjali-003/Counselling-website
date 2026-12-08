// Central place for business details and imagery.
// Every `null` below is content the practice has not supplied yet. The UI hides
// or softens these gracefully — fill them in here and they appear site-wide.

export const site = {
  name: "HRLLEKHA CREATIONS",
  tagline: "Counselling & Wellbeing",
  description:
    "A compassionate space for counselling, yoga and wellbeing. Supporting individuals, couples and families on their journey toward healing and growth.",

  contact: {
    address: null as string | null, // [CONTENT NEEDED: practice address]
    phone: null as string | null, // [CONTENT NEEDED: phone number]
    email: null as string | null, // [CONTENT NEEDED: email address]
    hours: null as string | null, // [CONTENT NEEDED: opening hours]
    callTimes: null as string | null, // [CONTENT NEEDED: best times to call]
    responseTime: null as string | null, // [CONTENT NEEDED: e.g. "within 2 working days"]
  },
};

// Image slots. Drop photographs in /public/images and set the path, e.g.
// hero: { src: "/images/hero.jpg", alt: "A calm counselling room with soft daylight" }
export type SiteImage = { src: string; alt: string } | null;

export const images: Record<"hero" | "about" | "approach" | "yoga" | "counselling", SiteImage> = {
  hero: null, // [CONTENT NEEDED: hero photograph]
  about: null, // [CONTENT NEEDED: about image]
  approach: null,
  counselling: null,
  yoga: null,
};
