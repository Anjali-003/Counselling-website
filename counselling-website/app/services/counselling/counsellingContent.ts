// Counselling services content, taken from the client's website.docx (Page 2 — A. Counselling Services).
// Wording is kept as supplied. Edit here to change what appears on /services/counselling.

export type CounsellingService = {
  /** Anchor id; also matches the slugs used by the home page links and service icons. */
  slug: string;
  title: string;
  /** Opening line(s) from the client document. */
  description: string;
  /** Optional label shown above the bullet list. */
  listLabel?: string;
  points?: string[];
  /** Professional-experience references from the client document, shown in their own panel. */
  experience?: string[];
};

export const counsellingServices: CounsellingService[] = [
  {
    slug: "individual",
    title: "Individual Counselling",
    description: "Support for people experiencing emotional, personal or everyday life difficulties.",
    listLabel: "Areas may include:",
    points: [
      "Stress",
      "Emotional difficulties",
      "Low confidence",
      "Coping difficulties",
      "Life changes",
      "Relationship concerns",
      "Self-understanding",
      "Personal growth",
    ],
  },
  {
    slug: "relationship",
    title: "Relationship & Marriage Counselling",
    description: "Support for couples or individuals experiencing:",
    points: [
      "Communication problems",
      "Frequent arguments or conflicts",
      "Emotional distance",
      "Relationship stress",
      "Adjustment difficulties within marriage",
      "Family or cultural pressures",
      "Understanding each other’s needs",
    ],
  },
  {
    slug: "family",
    title: "Family Counselling",
    description: "Support for:",
    points: [
      "Family communication",
      "Family conflicts",
      "Relationship difficulties within families",
      "Emotional concerns affecting family relationships",
      "Major changes within the family",
    ],
    experience: ["Aravind’s rehabilitation work included case management and family-therapy-related responsibilities."],
  },
  {
    slug: "parenting",
    title: "Parenting Support",
    description: "Support around:",
    points: [
      "Parent-child communication",
      "Understanding children’s emotions",
      "Behavioural concerns",
      "Family relationships",
      "Parenting stress",
      "Supporting children through difficult experiences",
    ],
    experience: [
      "Aravind’s New Zealand therapeutic-care experience included working with children and families, trauma-informed care, psychoeducation and self-regulation support.",
    ],
  },
  {
    slug: "stress",
    title: "Stress & Emotional Wellbeing",
    description: "Support for:",
    points: [
      "Emotional pressure",
      "Work and life stress",
      "Relationship-related stress",
      "Adjustment difficulties",
      "Coping with demanding situations",
    ],
  },
  {
    slug: "life-changes",
    title: "Life Changes & Adjustment",
    description: "Support during:",
    points: [
      "Marriage",
      "Relocation",
      "Moving to another country",
      "Career changes",
      "Relationship changes",
      "Family transitions",
      "Other significant life events",
    ],
  },
  {
    slug: "personal-growth",
    title: "Personal Growth & Self-Understanding",
    description: "Helping people better understand:",
    points: ["Thoughts", "Emotions", "Behaviour patterns", "Relationships", "Confidence", "Personal goals", "Healthy coping approaches"],
  },
  {
    slug: "rehabilitation",
    title: "Rehabilitation & Psychosocial Support",
    description: "Both Aravind and Jyoti have substantial rehabilitation backgrounds.",
    experience: [
      "Jyoti’s work included individual and group counselling, psychosocial rehabilitation planning, psychoeducation and independent-living support.",
      "Aravind also worked as a Rehabilitation Counsellor within a mental-health rehabilitation setting.",
    ],
  },
];
