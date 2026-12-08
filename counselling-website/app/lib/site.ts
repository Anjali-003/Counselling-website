// Central place for business details.
// Every `null` below is content the practice has not supplied yet. The UI hides
// or softens these gracefully — fill them in here and they appear site-wide.

export const site = {
  name: "HRLLEKHA CREATIONS",
  tagline: "Counselling & Yoga",
  description:
    "A supportive space to understand yourself, work through life’s challenges and move towards emotional wellbeing, healthier relationships and personal growth.",

  contact: {
    address: null as string | null, // [CONTENT NEEDED: practice address]
    phone: null as string | null, // [CONTENT NEEDED: phone number]
    email: null as string | null, // [CONTENT NEEDED: email address]
    hours: null as string | null, // [CONTENT NEEDED: opening hours]
    callTimes: null as string | null, // [CONTENT NEEDED: best times to call]
    responseTime: null as string | null, // [CONTENT NEEDED: e.g. "within 2 working days"]
  },

  // Full profile URLs, e.g. "https://www.instagram.com/yourhandle". Any left null is hidden in the footer.
  social: {
    instagram: null as string | null, // [CONTENT NEEDED: Instagram URL]
    facebook: null as string | null, // [CONTENT NEEDED: Facebook URL]
    youtube: null as string | null, // [CONTENT NEEDED: YouTube URL]
    linkedin: null as string | null, // [CONTENT NEEDED: LinkedIn URL]
  },
};

/** Link to the booking form on the Contact & Booking page; pass a service or professional to pre-select it. */
export function bookingHref({ service, professional }: { service?: string; professional?: string } = {}) {
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (professional) params.set("professional", professional);
  const qs = params.toString();
  return `/contact${qs ? `?${qs}` : ""}#booking`;
}
