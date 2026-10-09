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
  const message = clean(body.message, 3000);

  if (!name || !email || !emailRe.test(email) || !message) {
    return NextResponse.json({ error: "Name, a valid email and a message are required." }, { status: 400 });
  }

  try {
    await prisma.contactMessage.create({
      data: { name, email, message, subject: clean(body.subject, 200) },
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("Contact save failed:", e);
    return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 500 });
  }
}
