"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { CaretDown, EnvelopeSimple, EnvelopeSimpleOpen, ArrowBendUpLeft, Trash, Tray, Warning } from "@phosphor-icons/react";
import { deleteMessage, setMessageRead } from "../../actions";
import { fmtDateTime } from "../../lib/format";
import { btnDanger, btnPrimary, btnSmall, cardClass, linkFocus } from "../../lib/ui";
import type { MessageRow } from "../../lib/types";

const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]";

export default function MessageList({ rows, unreadOnly }: { rows: MessageRow[]; unreadOnly: boolean }) {
  const [openId, setOpenId] = useState<number | null>(null);

  if (rows.length === 0) {
    return (
      <div className={`${cardClass} flex flex-col items-center gap-3 p-12 text-center`}>
        <Tray size={40} className="text-white/40" aria-hidden />
        <h2 className="text-xl font-semibold">{unreadOnly ? "You have read everything" : "No messages yet"}</h2>
        <p className="max-w-[420px] text-base text-pretty text-white/60">
          {unreadOnly
            ? "New messages from the contact form will show up here."
            : "When a visitor sends a message through the contact page, you will find it here."}
        </p>
        {unreadOnly ? <Link href="/admin/messages" className={btnSmall}>Show all messages</Link> : <Link href="/contact" target="_blank" rel="noopener" className={btnSmall}>Open the contact page</Link>}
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

function Row({ row, open, onToggle }: { row: MessageRow; open: boolean; onToggle: () => void }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const panelId = `message-${row.id}`;
  const replySubject = encodeURIComponent(`Re: ${row.subject || "Your message to HRLLEKHA CREATIONS"}`);

  function toggle() {
    if (!open && !row.isRead) {
      start(async () => {
        const res = await setMessageRead(row.id, true);
        if (!res.ok) setError(res.error);
      });
    }
    onToggle();
  }
  function toggleRead() {
    setError(null);
    start(async () => {
      const res = await setMessageRead(row.id, !row.isRead);
      if (!res.ok) setError(res.error);
    });
  }
  function remove() {
    setError(null);
    start(async () => {
      const res = await deleteMessage(row.id);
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
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex w-full items-center gap-3 p-4 text-left transition-all duration-300 ${ease} hover:bg-adm-raised ${linkFocus}`}
      >
        <span className={`h-2 w-2 shrink-0 rounded-full ${row.isRead ? "bg-transparent" : "bg-sage"}`} role={row.isRead ? undefined : "img"} aria-label={row.isRead ? undefined : "Unread"} />
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-base ${row.isRead ? "font-normal text-white/80" : "font-semibold"}`}>{row.name}</span>
          <span className="block truncate text-sm text-white/60">{row.subject || row.message}</span>
        </span>
        <span className="hidden text-sm text-white/60 sm:block">{fmtDateTime(row.createdAt)}</span>
        <CaretDown size={20} className={`shrink-0 text-white/60 transition-all duration-500 ${ease} ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      <div id={panelId} aria-hidden={!open} className={`grid transition-all duration-500 ${ease} ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="flex flex-col gap-6 p-4 pt-0">
            <div className="rounded-lg bg-adm-raised p-4">
              <p className="text-sm text-white/60">
                From <a href={`mailto:${row.email}`} tabIndex={open ? 0 : -1} className={`rounded text-sage-light hover:text-white ${linkFocus}`}>{row.email}</a>
                <span className="sm:hidden"> on {fmtDateTime(row.createdAt)}</span>
              </p>
              {row.subject && <p className="mt-2 text-base font-semibold">{row.subject}</p>}
              <p className="mt-2 whitespace-pre-wrap break-words text-base text-pretty">{row.message}</p>
            </div>

            {error && (
              <p role="alert" className="flex items-start gap-2 rounded-lg border border-rose-300/30 bg-rose-300/10 p-3 text-sm text-rose-300">
                <Warning size={20} className="shrink-0" aria-hidden />{error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <a href={`mailto:${row.email}?subject=${replySubject}`} tabIndex={open ? 0 : -1} className={btnPrimary}>
                <ArrowBendUpLeft size={20} aria-hidden />Reply by email
              </a>
              <button type="button" tabIndex={open ? 0 : -1} onClick={toggleRead} disabled={pending} className={btnSmall}>
                {row.isRead ? <><EnvelopeSimple size={16} aria-hidden />Mark as unread</> : <><EnvelopeSimpleOpen size={16} aria-hidden />Mark as read</>}
              </button>

              <span className="ml-auto flex items-center gap-2">
                {confirmDelete ? (
                  <>
                    <span className="text-sm text-white/60">Delete this message for good?</span>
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
