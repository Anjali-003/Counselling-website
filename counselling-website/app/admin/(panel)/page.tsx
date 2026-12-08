import type { Metadata } from "next";
import Link from "next/link";
import { Clock, CalendarCheck, EnvelopeSimple, TrendUp, ArrowRight, Tray } from "@phosphor-icons/react/dist/ssr";
import { prisma } from "../../lib/prisma";
import { requireAdmin } from "../../lib/auth";
import Reveal from "../Reveal";
import { STATUS_META } from "../lib/status";
import { fmtLongDate, timeAgo } from "../lib/format";
import { btnPrimary, cardClass, rowHover, linkFocus } from "../lib/ui";

export const metadata: Metadata = { title: "Overview" };
export const dynamic = "force-dynamic";

export default async function OverviewPage() {
  await requireAdmin();

  // Server component: runs once per request, so reading the clock here is intended.
  // eslint-disable-next-line react-hooks/purity
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [pending, confirmed, unread, thisWeek, totalAppointments, recentAppointments, recentMessages, topServices] =
    await Promise.all([
      prisma.appointment.count({ where: { status: "PENDING" } }),
      prisma.appointment.count({ where: { status: "CONFIRMED" } }),
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.appointment.count({ where: { createdAt: { gte: weekAgo } } }),
      prisma.appointment.count(),
      prisma.appointment.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
      prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
      prisma.appointment.groupBy({
        by: ["service"],
        _count: { _all: true },
        orderBy: { _count: { service: "desc" } },
        take: 5,
      }),
    ]);

  const stats = [
    { label: "Pending requests", value: pending, icon: Clock, href: "/admin/appointments?status=PENDING" },
    { label: "Confirmed sessions", value: confirmed, icon: CalendarCheck, href: "/admin/appointments?status=CONFIRMED" },
    { label: "Unread messages", value: unread, icon: EnvelopeSimple, href: "/admin/messages?filter=unread" },
    { label: "Requests this week", value: thisWeek, icon: TrendUp, href: "/admin/appointments" },
  ];
  const maxService = Math.max(1, ...topServices.map((s) => s._count._all));

  return (
    <div className="flex flex-col gap-8">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-white/60">{fmtLongDate(new Date())}</p>
            <h1 className="mt-1 text-3xl font-semibold text-balance">Overview</h1>
          </div>
          {pending > 0 && (
            <Link href="/admin/appointments?status=PENDING" className={btnPrimary}>
              Review {pending} pending {pending === 1 ? "request" : "requests"}
              <ArrowRight size={20} weight="bold" aria-hidden />
            </Link>
          )}
        </div>
      </Reveal>

      <section aria-label="Key numbers" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }, i) => (
          <Reveal key={label} delay={i * 100}>
            <Link href={href} className={`${cardClass} block p-4 ${rowHover} ${linkFocus}`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage/10 text-sage-light">
                <Icon size={20} aria-hidden />
              </span>
              <p className="mt-4 text-4xl font-semibold tabular-nums">{value}</p>
              <p className="mt-1 text-sm text-white/60">{label}</p>
            </Link>
          </Reveal>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Reveal>
          <section aria-labelledby="recent-appointments" className={`${cardClass} p-6`}>
            <div className="flex items-center justify-between gap-4">
              <h2 id="recent-appointments" className="text-xl font-semibold">Latest appointment requests</h2>
              <Link href="/admin/appointments" className={`rounded-lg text-sm font-semibold text-sage-light hover:text-white ${linkFocus}`}>View all</Link>
            </div>
            {recentAppointments.length === 0 ? (
              <EmptyBlock title="No appointment requests yet" body="Requests sent from the booking form will appear here as soon as they arrive." />
            ) : (
              <ul className="mt-4 flex flex-col gap-2">
                {recentAppointments.map((a) => (
                  <li key={a.id}>
                    <Link href={`/admin/appointments?q=${encodeURIComponent(a.email)}`} className={`flex flex-wrap items-center justify-between gap-3 rounded-lg p-3 ${rowHover} ${linkFocus}`}>
                      <span className="min-w-0">
                        <span className="block truncate text-base font-medium">{a.name}</span>
                        <span className="block truncate text-sm text-white/60">{a.service}</span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="text-sm text-white/60">{timeAgo(a.createdAt)}</span>
                        <span className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${STATUS_META[a.status].pill}`}>{STATUS_META[a.status].label}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={100}>
            <section aria-labelledby="top-services" className={`${cardClass} p-6`}>
              <h2 id="top-services" className="text-xl font-semibold">Most requested services</h2>
              {topServices.length === 0 ? (
                <EmptyBlock title="Nothing to rank yet" body="Service demand shows up after the first request." />
              ) : (
                <ul className="mt-4 flex flex-col gap-4">
                  {topServices.map((s) => (
                    <li key={s.service}>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="truncate text-white">{s.service}</span>
                        <span className="tabular-nums text-white/60">
                          {s._count._all} of {totalAppointments}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-adm-input">
                        <div className="h-full rounded-full bg-sage" style={{ width: `${(s._count._all / maxService) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </Reveal>

          <Reveal delay={200}>
            <section aria-labelledby="recent-messages" className={`${cardClass} p-6`}>
              <div className="flex items-center justify-between gap-4">
                <h2 id="recent-messages" className="text-xl font-semibold">Latest messages</h2>
                <Link href="/admin/messages" className={`rounded-lg text-sm font-semibold text-sage-light hover:text-white ${linkFocus}`}>View all</Link>
              </div>
              {recentMessages.length === 0 ? (
                <EmptyBlock title="Your inbox is empty" body="Messages from the contact form will land here." />
              ) : (
                <ul className="mt-4 flex flex-col gap-2">
                  {recentMessages.map((m) => (
                    <li key={m.id}>
                      <Link href="/admin/messages" className={`flex items-start gap-3 rounded-lg p-3 ${rowHover} ${linkFocus}`}>
                        <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${m.isRead ? "bg-transparent" : "bg-sage"}`} aria-label={m.isRead ? undefined : "Unread"} />
                        <span className="min-w-0">
                          <span className={`block truncate text-base ${m.isRead ? "font-normal text-white/80" : "font-semibold"}`}>{m.name}</span>
                          <span className="block truncate text-sm text-white/60">{m.subject || m.message}</span>
                          <span className="block text-xs text-white/40">{timeAgo(m.createdAt)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function EmptyBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="mt-4 flex flex-col items-center gap-2 rounded-lg bg-adm-raised p-8 text-center">
      <Tray size={24} className="text-white/40" aria-hidden />
      <p className="text-base font-medium">{title}</p>
      <p className="max-w-[360px] text-sm text-pretty text-white/60">{body}</p>
    </div>
  );
}
