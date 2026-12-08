// Counselling services content, taken from the client's website.docx (Page 2 — A. Counselling Services).
// Wording is kept as supplied. Edit here to change the Counselling section of /services.

export type CounsellingService = {
  /** Anchor id; also matches the slugs used by the home page links and service icons. */
  slug: string;
  title: string;
  /** Opening line(s) from the client document. */
  description: string;
  points: string[];
};

export const counsellingServices: CounsellingService[] = [
  {
    slug: "individual",
    title: "Individual Counselling",
    description: "Support for emotional, personal or everyday life difficulties:",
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
      "Aravind’s experience: case management and family-therapy-related work",
    ],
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
      "Aravind’s experience: trauma-informed care, psychoeducation and self-regulation support",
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
    description: "Support including:",
    points: [
      "Both Aravind and Jyoti have substantial rehabilitation backgrounds",
      "Individual and group counselling",
      "Psychosocial rehabilitation planning",
      "Psychoeducation",
      "Independent-living support",
      "Rehabilitation counselling in a mental-health rehabilitation setting",
    ],
  },
];
