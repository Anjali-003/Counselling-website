"use client";
import { Warning } from "@phosphor-icons/react";
import { btnPrimary } from "../lib/ui";

export default function PanelError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 rounded-2xl border border-rose-300/30 bg-adm-card p-12 text-center">
      <Warning size={40} className="text-rose-300" aria-hidden />
      <h1 className="text-2xl font-semibold">We could not load this page</h1>
      <p className="max-w-[420px] text-base text-pretty text-white/60">
        The database did not respond. Check that it is running and that DATABASE_URL is correct, then try again.
      </p>
      <button type="button" onClick={reset} className={btnPrimary}>Try again</button>
    </div>
  );
}
