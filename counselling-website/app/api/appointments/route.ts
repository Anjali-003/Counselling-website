import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

const emailRe = /^\S+@\S+\.\S+$/;
const clean = (v: unknown, max: number) =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const service = clean(body.service, 120);

  if (!name || !email || !emailRe.test(email) || !service) {
    return NextResponse.json({ error: "Name, a valid email and a service are required." }, { status: 400 });
  }

  try {
    await prisma.appointment.create({
      data: {
        name,
        email,
        service,
        phone: clean(body.phone, 30),
        professional: clean(body.professional, 120),
        availability: clean(body.availability, 300),
        message: clean(body.message, 2000),
      },
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("Appointment save failed:", e);
    return NextResponse.json({ error: "Could not save your request. Please try again." }, { status: 500 });
  }
}
