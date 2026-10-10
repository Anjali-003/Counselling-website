import type { StatusValue } from "./status";

export type AppointmentRow = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  service: string;
  professional: string | null;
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
