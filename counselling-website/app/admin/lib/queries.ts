import type { Prisma } from "../../generated/prisma/client";
import type { StatusValue } from "./status";

export function appointmentWhere(status?: StatusValue, q?: string): Prisma.AppointmentWhereInput {
  const where: Prisma.AppointmentWhereInput = {};
  if (status) where.status = status;
  const term = q?.trim().slice(0, 100);
  if (term) {
    const contains = { contains: term, mode: "insensitive" as const };
    where.OR = [
      { name: contains },
      { email: contains },
      { phone: contains },
      { country: contains },
      { service: contains },
      { professional: contains },
    ];
  }
  return where;
}
