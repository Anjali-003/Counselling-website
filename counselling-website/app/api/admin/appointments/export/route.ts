import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { getSession } from "../../../../lib/auth";
import { parseStatus } from "../../../../admin/lib/status";
import { appointmentWhere } from "../../../../admin/lib/queries";

export const dynamic = "force-dynamic";

// Quote every cell, double embedded quotes, and neutralise spreadsheet formulas.
function cell(value: unknown) {
  let s = value == null ? "" : value instanceof Date ? value.toISOString() : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: Request) {
  const session = await getSession().catch(() => null);
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const url = new URL(req.url);
  const where = appointmentWhere(parseStatus(url.searchParams.get("status")), url.searchParams.get("q") ?? undefined);
  const rows = await prisma.appointment.findMany({ where, orderBy: { createdAt: "desc" }, take: 5000 });

  const header = ["ID", "Received", "Name", "Email", "Phone", "Service", "Professional", "Availability", "Message", "Status"];
  const lines = [
    header.map(cell).join(","),
    ...rows.map((r) =>
      [r.id, r.createdAt, r.name, r.email, r.phone, r.service, r.professional, r.availability, r.message, r.status].map(cell).join(","),
    ),
  ];

  const day = new Date().toISOString().slice(0, 10);
  return new NextResponse("\uFEFF" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="appointments_${day}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
