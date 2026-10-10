"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SquaresFour, CalendarCheck, Envelope, ArrowSquareOut, SignOut, Leaf } from "@phosphor-icons/react";
import { logout } from "./actions";
import { linkFocus } from "./lib/ui";

type Props = { email: string; pending: number; unread: number };

const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]";

export default function AdminNav({ email, pending, unread }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = [
    { label: "Overview", href: "/admin", icon: SquaresFour, badge: 0 },
    { label: "Appointments", href: "/admin/appointments", icon: CalendarCheck, badge: pending },
    { label: "Messages", href: "/admin/messages", icon: Envelope, badge: unread },
  ];

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const delays = ["delay-100", "delay-150", "delay-200", "delay-300", "delay-500"];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-4 hidden h-[calc(100vh-32px)] flex-col justify-between rounded-2xl border border-white/10 bg-adm-card p-4 lg:flex">
        <div>
          <Link href="/admin" className={`flex items-center gap-3 rounded-lg p-2 ${linkFocus}`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage/10 text-sage-light">
              <Leaf size={24} weight="duotone" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-semibold text-white">HRLLEKHA CREATIONS</span>
              <span className="block text-xs text-white/60">Admin panel</span>
            </span>
          </Link>

          <nav aria-label="Admin" className="mt-6 flex flex-col gap-1">
            {items.map(({ label, href, icon: Icon, badge }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-base font-medium transition-all duration-300 ${ease} active:scale-[0.98] ${linkFocus} ${
                    active ? "bg-adm-hover text-white" : "text-white/70 hover:bg-adm-raised hover:text-white"
                  }`}
                >
                  <Icon size={20} weight={active ? "fill" : "regular"} aria-hidden />
                  <span className="flex-1">{label}</span>
                  {badge > 0 && (
                    <span className="rounded-full bg-sage px-2 py-0.5 text-xs font-semibold text-adm-bg tabular-nums">{badge}</span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            rel="noopener"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition-all duration-300 ${ease} hover:bg-adm-raised hover:text-white ${linkFocus}`}
          >
            <ArrowSquareOut size={20} aria-hidden />
            View website
          </Link>
          <div className="rounded-lg bg-adm-raised p-3">
            <p className="truncate text-sm text-white/60" title={email}>{email}</p>
            <form action={logout} className="mt-2">
              <button
                type="submit"
                className={`flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-adm-input px-3 py-2 text-sm font-semibold text-white transition-all duration-300 ${ease} hover:bg-adm-hover active:scale-[0.98] ${linkFocus}`}
              >
                <SignOut size={16} aria-hidden />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Mobile: floating glass pill that expands into a full screen menu */}
      <div className="contents lg:hidden">
        <div className="sticky top-0 z-40 flex justify-center pt-6">
          <div className="flex w-max items-center gap-4 rounded-full border border-white/10 bg-adm-card/80 py-2 pl-4 pr-2 backdrop-blur-xl">
            <Link href="/admin" className={`flex items-center gap-2 rounded-full text-sm font-semibold text-white ${linkFocus}`}>
              <Leaf size={20} weight="duotone" className="text-sage-light" aria-hidden />
              Admin panel
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="admin-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative z-50 h-10 w-10 rounded-full bg-adm-input transition-all duration-300 ${ease} hover:bg-adm-hover active:scale-[0.98] ${linkFocus}`}
            >
              <span className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-white transition-all duration-700 ${ease} ${open ? "translate-y-0 rotate-45" : "-translate-y-2"}`} />
              <span className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-white transition-all duration-700 ${ease} ${open ? "scale-x-0 opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-white transition-all duration-700 ${ease} ${open ? "translate-y-0 -rotate-45" : "translate-y-2"}`} />
            </button>
          </div>
        </div>

        <div
          id="admin-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Admin menu"
          aria-hidden={!open}
          className={`fixed inset-0 z-30 flex flex-col items-center justify-center gap-6 bg-black/80 backdrop-blur-3xl transition-all duration-700 ${ease} ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          {items.map(({ label, href, icon: Icon, badge }, i) => (
            <Link
              key={href}
              href={href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-3xl font-semibold transition-all duration-700 ${ease} ${delays[i]} ${linkFocus} ${
                open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              } ${isActive(href) ? "text-sage-light" : "text-white"}`}
            >
              <Icon size={24} aria-hidden />
              {label}
              {badge > 0 && <span className="rounded-full bg-sage px-2 py-0.5 text-sm font-semibold text-adm-bg tabular-nums">{badge}</span>}
            </Link>
          ))}
          <Link
            href="/"
            target="_blank"
            rel="noopener"
            tabIndex={open ? 0 : -1}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-medium text-white/70 transition-all duration-700 ${ease} delay-300 ${linkFocus} ${
              open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            <ArrowSquareOut size={20} aria-hidden />
            View website
          </Link>
          <form action={logout} className={`transition-all duration-700 ${ease} delay-500 ${open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}>
            <button type="submit" tabIndex={open ? 0 : -1} className={`flex items-center gap-2 rounded-lg border border-white/10 bg-adm-input px-3 py-2 text-base font-semibold text-white ${linkFocus}`}>
              <SignOut size={20} aria-hidden />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
