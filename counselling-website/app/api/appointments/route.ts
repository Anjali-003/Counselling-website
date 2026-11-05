import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";
import { DUPLICATE_WINDOW_MS, MAX_BODY_CHARS, firstError, validateAppointment } from "../../lib/appointments";

export async function POST(req: Request) {
  // Read as text first so an oversized or malformed body is rejected before it is parsed.
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (raw.length > MAX_BODY_CHARS) {
    return NextResponse.json({ error: "Your request is too large." }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Never trust the browser: every field is validated again here.
  const result = validateAppointment(body);
  if (!result.ok) {
    return NextResponse.json({ error: firstError(result.errors), fields: result.errors }, { status: 400 });
  }
  const data = result.data;

  try {
    // Accidental double submits (double click, retry after a slow response, refresh and resend) must not
    // create a second request: an identical name + email + service inside the window is treated as the same one.
    const duplicate = await prisma.appointment.findFirst({
      where: {
        email: data.email,
        service: data.service,
        name: { equals: data.name, mode: "insensitive" },
        createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
      },
      select: { id: true },
    });
    if (duplicate) return NextResponse.json({ ok: true, duplicate: true }, { status: 200 });

    await prisma.appointment.create({ data });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("Appointment save failed:", e);
    return NextResponse.json({ error: "Could not save your request. Please try again." }, { status: 500 });
  }
}
