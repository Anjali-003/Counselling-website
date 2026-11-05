"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { CaretDown, Check, CheckCircle, XCircle, ArrowUUpLeft, Trash, Envelope, Phone, Tray, Warning } from "@phosphor-icons/react";
import { deleteAppointment, setAppointmentStatus } from "../../actions";
import { STATUS_META, type StatusValue } from "../../lib/status";
import { fmtDate, fmtDateTime } from "../../lib/format";
import { SESSION_TYPE_LABELS } from "../../../lib/appointments";
import { btnDanger, btnSmall, cardClass, linkFocus } from "../../lib/ui";
import type { AppointmentRow } from "../../lib/types";

const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]";

export default function AppointmentList({ rows, filtered }: { rows: AppointmentRow[]; filtered: boolean }) {
  const [openId, setOpenId] = useState<number | null>(null);

  if (rows.length === 0) {
    return (
      <div className={`${cardClass} flex flex-col items-center gap-3 p-12 text-center`}>
        <Tray size={40} className="text-white/40" aria-hidden />
        <h2 className="text-xl font-semibold">{filtered ? "No requests match these filters" : "No appointment requests yet"}</h2>
        <p className="max-w-[420px] text-base text-pretty text-white/60">
          {filtered
            ? "Try a different search term or clear the filters to see every request."
            : "When someone submits the booking form, their request will appear here for you to confirm."}
        </p>
        {filtered ? (
          <Link href="/admin/appointments" className={btnSmall}>Clear filters</Link>
        ) : (
          <Link href="/contact#booking" target="_blank" rel="noopener" className={btnSmall}>Open the booking form</Link>
        )}
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {rows.map((row) => (
        <Row key={row.id} row={row} open={openId === row.id} onToggle={() => setOpenId(openId === row.id ? null : row.id)} />
      ))}
    </ul>
  );
}

function Row({ row, open, onToggle }: { row: AppointmentRow; open: boolean; onToggle: () => void }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const meta = STATUS_META[row.status];
  const panelId = `appointment-${row.id}`;

  function changeStatus(next: StatusValue) {
    setError(null);
    start(async () => {
      const res = await setAppointmentStatus(row.id, next);
      if (!res.ok) setError(res.error);
    });
  }
  function remove() {
    setError(null);
    start(async () => {
      const res = await deleteAppointment(row.id);
      if (!res.ok) {
        setError(res.error);
        setConfirmDelete(false);
      }
    });
  }

  return (
    <li className={`${cardClass} overflow-hidden transition-all duration-300 ${ease} ${pending ? "opacity-60" : ""}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left transition-all duration-300 ${ease} hover:bg-adm-raised ${linkFocus}`}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-base font-semibold">{row.name}</span>
          <span className="block truncate text-sm text-white/60">{row.service}{row.professional ? ` with ${row.professional}` : ""}{row.sessionType ? ` · ${SESSION_TYPE_LABELS[row.sessionType]}` : ""}</span>
        </span>
        <span className="flex items-center gap-3">
          <span className="hidden text-sm text-white/60 sm:block">{fmtDate(row.createdAt)}</span>
          <span className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${meta.pill}`}>{meta.label}</span>
          <CaretDown size={20} className={`text-white/60 transition-all duration-500 ${ease} ${open ? "rotate-180" : ""}`} aria-hidden />
        </span>
      </button>

      <div
        id={panelId}
        className={`grid transition-all duration-500 ${ease} ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-6 p-4 pt-0">
            <dl className="grid gap-4 rounded-lg bg-adm-raised p-4 sm:grid-cols-2">
              <Field label="Age">{row.age ?? <span className="text-white/40">Not provided</span>}</Field>
              <Field label="Country">{row.country || <span className="text-white/40">Not provided</span>}</Field>
              <Field label="Email">
                <a href={`mailto:${row.email}`} tabIndex={open ? 0 : -1} className={`inline-flex items-center gap-2 rounded text-sage-light hover:text-white ${linkFocus}`}>
                  <Envelope size={16} aria-hidden />{row.email}
                </a>
              </Field>
              <Field label="Phone">
                {row.phone ? (
                  <a href={`tel:${row.phone}`} tabIndex={open ? 0 : -1} className={`inline-flex items-center gap-2 rounded text-sage-light hover:text-white ${linkFocus}`}>
                    <Phone size={16} aria-hidden />{row.phone}
                  </a>
                ) : <span className="text-white/40">Not provided</span>}
              </Field>
              <Field label="Preferred language">{row.language || <span className="text-white/40">Not provided</span>}</Field>
              <Field label="Service">{row.service}</Field>
              <Field label="Preferred professional">{row.professional || <span className="text-white/40">No preference</span>}</Field>
              <Field label="Session type">{row.sessionType ? SESSION_TYPE_LABELS[row.sessionType] : <span className="text-white/40">Not provided</span>}</Field>
              {row.availability && <Field label="Availability">{row.availability}</Field>}
              <Field label="Received">{fmtDateTime(row.createdAt)}</Field>
              <div className="sm:col-span-2">
                <dt className="text-xs font-medium text-white/60">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap break-words text-base text-pretty">{row.message || <span className="text-white/40">No message</span>}</dd>
              </div>
            </dl>

            {error && (
              <p role="alert" className="flex items-start gap-2 rounded-lg border border-rose-300/30 bg-rose-300/10 p-3 text-sm text-rose-300">
                <Warning size={20} className="shrink-0" aria-hidden />{error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {row.status === "PENDING" && (
                <>
                  <ActionButton onClick={() => changeStatus("CONFIRMED")} disabled={pending} open={open}><Check size={16} weight="bold" aria-hidden />Confirm</ActionButton>
                  <ActionButton onClick={() => changeStatus("CANCELLED")} disabled={pending} open={open}><XCircle size={16} aria-hidden />Cancel request</ActionButton>
                </>
              )}
              {row.status === "CONFIRMED" && (
                <>
                  <ActionButton onClick={() => changeStatus("COMPLETED")} disabled={pending} open={open}><CheckCircle size={16} aria-hidden />Mark completed</ActionButton>
                  <ActionButton onClick={() => changeStatus("CANCELLED")} disabled={pending} open={open}><XCircle size={16} aria-hidden />Cancel session</ActionButton>
                </>
              )}
              {(row.status === "CANCELLED" || row.status === "COMPLETED") && (
                <ActionButton onClick={() => changeStatus("PENDING")} disabled={pending} open={open}><ArrowUUpLeft size={16} aria-hidden />Reopen as pending</ActionButton>
              )}

              <span className="ml-auto flex items-center gap-2">
                {confirmDelete ? (
                  <>
                    <span className="text-sm text-white/60">Delete this request for good?</span>
                    <button type="button" tabIndex={open ? 0 : -1} onClick={remove} disabled={pending} className={btnDanger}>Yes, delete</button>
                    <button type="button" tabIndex={open ? 0 : -1} onClick={() => setConfirmDelete(false)} disabled={pending} className={btnSmall}>Keep</button>
                  </>
                ) : (
                  <button type="button" tabIndex={open ? 0 : -1} onClick={() => setConfirmDelete(true)} disabled={pending} className={btnDanger}>
                    <Trash size={16} aria-hidden />Delete
                  </button>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium text-white/60">{label}</dt>
      <dd className="mt-1 break-words text-base">{children}</dd>
    </div>
  );
}

function ActionButton({ children, onClick, disabled, open }: { children: React.ReactNode; onClick: () => void; disabled: boolean; open: boolean }) {
  return (
    <button type="button" tabIndex={open ? 0 : -1} onClick={onClick} disabled={disabled} className={btnSmall}>
      {children}
    </button>
  );
}
