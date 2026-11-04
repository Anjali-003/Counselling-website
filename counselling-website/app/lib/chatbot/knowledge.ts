// // Approved business facts. The chatbot may ONLY state facts that are in this file.
// // Anything not listed here (fees, session length, languages, availability) must be
// // answered with "our team will confirm that".

// export type Professional = {
//   slug: string;
//   name: string;
//   title: string;
//   line: string; // one-line summary shown on the card
//   facts: string[]; // given to the model
// };

// export const PROFESSIONALS: Professional[] = [
//   {
//     slug: "aravind",
//     name: "Aravind",
//     title: "Counselling | Medical & Psychiatric Social Work",
//     line: "Child and family support, trauma-informed care and rehabilitation counselling.",
//     facts: [
//       "Master of Social Work (MSW) and Bachelor of Social Work (BSW), School of Social Work, Roshni Nilaya, Mangalore.",
//       "Postgraduate Diploma in Health Science (Violence and Trauma), Auckland University of Technology, New Zealand (Pass with Merit).",
//       "Experience: rehabilitation counselling, therapeutic care, child and family support, trauma-informed support, psychoeducation, mental-health rehabilitation, family-related support.",
//       "Best suited topics: family, parenting, children, trauma-informed and rehabilitation support, relationships.",
//     ],
//   },
//   {
//     slug: "jyoti-varma",
//     name: "Jyoti Varma",
//     title: "Counselling | M.A. Psychology | Yoga",
//     line: "Counselling and emotional wellbeing, with experience in online psychological support and rehabilitation.",
//     facts: [
//       "M.A. and B.A. in Psychology; Diploma in Psychology and Counselling; Diploma in Special Education; 500-Hour International Yoga Teacher Training.",
//       "Experience: online consultant psychologist (Manochikitsa online platform); several years as Senior Rehabilitation Counsellor (individual and group counselling, psychosocial rehabilitation, psychoeducation, independent-living support).",
//       "Best suited topics: stress, emotional wellbeing, personal growth, life changes, individual and relationship counselling, rehabilitation and psychosocial support.",
//     ],
//   },
//   {
//     slug: "lekha-sarojini-amma",
//     name: "Lekha Sarojini Amma",
//     title: "Yoga & Naturopathy",
//     line: "Over 20 years teaching yoga, breathing, meditation and relaxation to beginners and older adults.",
//     facts: [
//       "More than 20 years of yoga teaching experience; has taught more than 500 students, younger and older adults.",
//       "500-Hour International Yoga Teacher Training; Gold Medalist, Diploma in Naturopathy; yoga therapy and meditation qualifications.",
//       "Styles: Hatha, Ashtanga, Kundalini, Kriya. Also breathing practices, meditation, relaxation, beginner yoga, yoga for older adults.",
//       "Best suited topics: yoga, breathing, meditation, relaxation, beginners, older adults.",
//     ],
//   },
// ];

// export const SERVICES_SUMMARY = `
// Counselling: individual counselling; relationship and marriage counselling; family counselling; parenting support; stress and emotional wellbeing; life changes and adjustment; personal growth and self-understanding; rehabilitation and psychosocial support.
// Yoga and wellbeing: individual yoga; relaxation; breathing techniques; yoga for stress management; meditation and mindfulness; general wellbeing; beginners yoga; yoga for older adults.
// Sessions can be online or in person (in person only when available).
// How it works: contact us, initial discussion, choose the appropriate service, book. Appointments are REQUESTS that the team confirms; they are not instant bookings.
// Confidentiality: counselling is confidential, with limited exceptions required by professional ethics and law, explained at the start.
// `.trim();

// export function getProfessional(slug: string) {
//   return PROFESSIONALS.find((p) => p.slug === slug);
// }




// Approved business facts. The chatbot may ONLY state facts that are in app/lib/data.ts and below.
// Anything not listed here (fees, session length, languages, availability) must be
// answered with "our team will confirm that".

import { professionals } from "../data";

export type Professional = {
  slug: string;
  name: string;
  title: string;
  line: string; // one-line summary shown on the card
  facts: string[]; // given to the model
};

// Single source of truth: app/lib/data.ts (the website pages and the chatbot read the same data).
export const PROFESSIONALS: Professional[] = professionals.map((p) => ({
  slug: p.slug,
  name: p.name,
  title: p.role,
  line: p.line,
  facts: p.facts,
}));

export const SERVICES_SUMMARY = `
Counselling: individual counselling; relationship and marriage counselling; family counselling; parenting support; stress and emotional wellbeing; life changes and adjustment; personal growth and self-understanding; rehabilitation and psychosocial support.
Yoga and wellbeing: individual yoga; relaxation; breathing techniques; yoga for stress management; meditation and mindfulness; general wellbeing; beginners yoga; yoga for older adults.
Sessions can be online or in person (in person only when available).
How it works: contact us, initial discussion, choose the appropriate service, book. Appointments are REQUESTS that the team confirms; they are not instant bookings.
Confidentiality: counselling is confidential, with limited exceptions required by professional ethics and law, explained at the start.
`.trim();

export function getProfessional(slug: string) {
  return PROFESSIONALS.find((p) => p.slug === slug);
}
