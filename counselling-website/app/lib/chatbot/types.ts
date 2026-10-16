export type Role = "user" | "assistant";

export type ChatTurn = {
  role: Role;
  content: string;
  /** true when this assistant reply was shown together with a professional card */
  suggested?: boolean;
};

export type CtaProfessional = {
  slug: string;
  name: string;
  title: string;
  line: string;
};

export type Cta = {
  mode: "soft" | "direct";
  professionals: CtaProfessional[];
  bookingHref: string;
  whatsappHref: string | null;
};

export type ChatResponse = {
  reply: string;
  type: "normal" | "crisis" | "fallback";
  cta: Cta | null;
};

export type SafetyLevel = "none" | "concern" | "urgent";
