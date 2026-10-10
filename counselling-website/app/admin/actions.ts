"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";
import { createSession, destroySession, requireAdmin } from "../lib/auth";
import { parseStatus } from "./lib/status";

export type LoginState = { error: string | null };
export type ActionResult = { ok: true } | { ok: false; error: string };

const emailRe = /^\S+@\S+\.\S+$/;

/* ---------- Sign in with a basic per IP limiter ---------- */

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; resetAt: number }>();
let dummyHash: Promise<string> | null = null;

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!emailRe.test(email) || !password) {
    return { error: "Enter a valid email address and your password." };
  }

  const key = await clientKey();
  const now = Date.now();
  const entry = attempts.get(key);
  if (entry && entry.resetAt > now && entry.count >= MAX_ATTEMPTS) {
    const minutes = Math.ceil((entry.resetAt - now) / 60000);
    return { error: `Too many attempts. Try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.` };
  }

  let admin;
  try {
    admin = await prisma.admin.findFirst({ where: { email: { equals: email, mode: "insensitive" } } });
  } catch (e) {
    console.error("Admin lookup failed:", e);
    return { error: "We could not reach the database. Please try again." };
  }

  // Always run one bcrypt comparison so response time does not reveal whether the email exists.
  dummyHash ??= bcrypt.hash("not a real password", 12);
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? (await dummyHash));

  if (!admin || !valid) {
    const current = entry && entry.resetAt > now ? entry : { count: 0, resetAt: now + WINDOW_MS };
    current.count += 1;
    attempts.set(key, current);
    if (attempts.size > 500) for (const [k, v] of attempts) if (v.resetAt <= now) attempts.delete(k);
    return { error: "Email or password is incorrect." };
  }

  attempts.delete(key);
  try {
    await createSession({ id: admin.id, email: admin.email });
  } catch (e) {
    console.error("Session creation failed:", e);
    return { error: "Sign in is not configured on the server. Set SESSION_SECRET and restart." };
  }
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- Appointments ---------- */

export async function setAppointmentStatus(id: number, status: string): Promise<ActionResult> {
  await requireAdmin();
  const next = parseStatus(status);
  if (!Number.isInteger(id) || !next) return { ok: false, error: "That status is not valid." };
  try {
    await prisma.appointment.update({ where: { id }, data: { status: next } });
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    console.error("Status update failed:", e);
    return { ok: false, error: "We could not update this request. Please try again." };
  }
}

export async function deleteAppointment(id: number): Promise<ActionResult> {
  await requireAdmin();
  if (!Number.isInteger(id)) return { ok: false, error: "That request is not valid." };
  try {
    await prisma.appointment.delete({ where: { id } });
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    console.error("Appointment delete failed:", e);
    return { ok: false, error: "We could not delete this request. Please try again." };
  }
}

/* ---------- Messages ---------- */

export async function setMessageRead(id: number, isRead: boolean): Promise<ActionResult> {
  await requireAdmin();
  if (!Number.isInteger(id)) return { ok: false, error: "That message is not valid." };
  try {
    await prisma.contactMessage.update({ where: { id }, data: { isRead: Boolean(isRead) } });
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    console.error("Message update failed:", e);
    return { ok: false, error: "We could not update this message. Please try again." };
  }
}

export async function deleteMessage(id: number): Promise<ActionResult> {
  await requireAdmin();
  if (!Number.isInteger(id)) return { ok: false, error: "That message is not valid." };
  try {
    await prisma.contactMessage.delete({ where: { id } });
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    console.error("Message delete failed:", e);
    return { ok: false, error: "We could not delete this message. Please try again." };
  }
}
