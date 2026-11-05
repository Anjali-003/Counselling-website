import type { Metadata } from "next";
import Link from "next/link";
import { MagnifyingGlass, DownloadSimple, CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/auth";
import Reveal from "../../Reveal";
import AppointmentList from "./AppointmentList";
import { STATUS_META, STATUS_VALUES, parseStatus } from "../../lib/status";
import { appointmentWhere } from "../../lib/queries";
import { btnSecondary, btnSmall, inputClass, linkFocus } from "../../lib/ui";
import type { AppointmentRow } from "../../lib/types";

export const metadata: Metadata = { title: "Appointments" };
export const dynamic = "force-dynamic";

const PAGE_SIZE = 15;

type SP = Promise<{ status?: string; q?: string; page?: string }>;

export default async function AppointmentsPage({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const sp = await searchParams;
  const status = parseStatus(sp.status);
  const q = (sp.q ?? "").trim().slice(0, 100);
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);

  const where = appointmentWhere(status, q);
  const [total, rows, grouped, all] = await Promise.all([
    prisma.appointment.count({ where }),
    prisma.appointment.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    prisma.appointment.groupBy({ by: ["status"], where: appointmentWhere(undefined, q), _count: { _all: true } }),
    prisma.appointment.count({ where: appointmentWhere(undefined, q) }),
  ]);

  const counts: Record<string, number> = Object.fromEntries(grouped.map((g) => [g.status, g._count._all]));
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const data: AppointmentRow[] = rows.map((r) => ({
    id: r.id,
    name: r.name,
    age: r.age,
    country: r.country,
    email: r.email,
    phone: r.phone,
    language: r.language,
    service: r.service,
    professional: r.professional,
    sessionType: r.sessionType,
    availability: r.availability,
    message: r.message,
    status: r.status,
    createdAt: r.createdAt.toISOString(),
  }));

  const href = (next: { status?: string; page?: number }) => {
    const p = new URLSearchParams();
    const s = next.status ?? status;
    if (s) p.set("status", s);
    if (q) p.set("q", q);
    if (next.page && next.page > 1) p.set("page", String(next.page));
    const qs = p.toString();
    return `/admin/appointments${qs ? `?${qs}` : ""}`;
  };
  const tabs: { key: string | undefined; label: string; count: number }[] = [
    { key: undefined, label: "All", count: all },
    ...STATUS_VALUES.map((s) => ({ key: s, label: STATUS_META[s].label, count: counts[s] ?? 0 })),
  ];
  const exportParams = new URLSearchParams();
  if (status) exportParams.set("status", status);
  if (q) exportParams.set("q", q);

  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-balance">Appointments</h1>
            <p className="mt-1 text-base text-white/60">Review requests from the booking form and update their status.</p>
          </div>
          <a href={`/api/admin/appointments/export?${exportParams.toString()}`} className={btnSecondary}>
            <DownloadSimple size={20} aria-hidden />
            Export CSV
          </a>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="flex flex-col gap-4">
          <form action="/admin/appointments" method="get" role="search" className="flex flex-wrap gap-2">
            {status && <input type="hidden" name="status" value={status} />}
            <div className="relative min-w-[240px] flex-1">
              <MagnifyingGlass size={20} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40" aria-hidden />
              <label htmlFor="q" className="sr-only">Search appointments</label>
              <input id="q" name="q" defaultValue={q} placeholder="Search by name, email, phone or service" className={`${inputClass} pl-10`} />
            </div>
            <button type="submit" className={btnSecondary}>Search</button>
            {(q || status) && (
              <Link href="/admin/appointments" className={btnSmall}>Clear filters</Link>
            )}
          </form>

          <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const active = t.key === status;
              return (
                <Link
                  key={t.label}
                  href={href({ status: t.key ?? "" })}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${linkFocus} ${
                    active ? "border-sage bg-sage/10 text-sage-light" : "border-white/10 bg-adm-card text-white/70 hover:bg-adm-raised hover:text-white"
                  }`}
                >
                  {t.label}
                  <span className="tabular-nums text-white/60">{t.count}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <AppointmentList rows={data} filtered={Boolean(q || status)} />
      </Reveal>

      {pages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-between gap-4">
          <p className="text-sm text-white/60 tabular-nums">Page {page} of {pages}, {total} {total === 1 ? "request" : "requests"}</p>
          <div className="flex gap-2">
            {page > 1 ? (
              <Link href={href({ page: page - 1 })} className={btnSmall}><CaretLeft size={16} aria-hidden />Previous</Link>
            ) : (
              <span className={`${btnSmall} pointer-events-none opacity-50`} aria-disabled="true"><CaretLeft size={16} aria-hidden />Previous</span>
            )}
            {page < pages ? (
              <Link href={href({ page: page + 1 })} className={btnSmall}>Next<CaretRight size={16} aria-hidden /></Link>
            ) : (
              <span className={`${btnSmall} pointer-events-none opacity-50`} aria-disabled="true">Next<CaretRight size={16} aria-hidden /></span>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
