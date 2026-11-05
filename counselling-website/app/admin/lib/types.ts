import type { StatusValue } from "./status";

export type AppointmentRow = {
  id: number;
  name: string;
  age: number | null;
  country: string | null;
  email: string;
  phone: string | null;
  language: string | null;
  service: string;
  professional: string | null;
  sessionType: "ONLINE" | "IN_PERSON" | null;
  availability: string | null;
  message: string | null;
  status: StatusValue;
  createdAt: string;
};

export type MessageRow = {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
};
