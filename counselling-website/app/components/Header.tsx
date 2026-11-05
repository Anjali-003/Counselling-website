"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { bookingHref } from "../lib/site";
import Logo from "./ui/Logo";
import { btn, wrap } from "./ui/styles";

type NavItem = { label: string; href: string };

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact & Booking", href: "/contact" },
];

function isActive(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Lock scroll and let Escape close while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    toggleRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className={`sticky top-6 mt-6 ${menuOpen ? "z-[70]" : "z-40"}`}>
        <div className={wrap}>
          <div className="flex h-16 items-center justify-between gap-6 rounded-full border border-line bg-white/75 pl-6 pr-3 shadow-nav backdrop-blur-xl">
            <Logo onClick={close} />

            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const active = isActive(pathname, item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-full px-4 py-2 text-base transition-colors duration-500 ease-calm ${
                      active ? "font-medium text-brand" : "text-body hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                        className="absolute inset-0 rounded-full bg-brand-tint"
                        aria-hidden
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link href={bookingHref()} className={`${btn.primarySm} max-sm:hidden`}>
                Book a Session
              </Link>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="relative h-11 w-11 cursor-pointer rounded-full transition-colors duration-500 ease-calm hover:bg-canvas lg:hidden"
              >
                <span
                  className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-ink transition-transform duration-500 ease-calm ${
                    menuOpen ? "rotate-45" : "-translate-y-1"
                  }`}
                  aria-hidden
                />
                <span
                  className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-ink transition-transform duration-500 ease-calm ${
                    menuOpen ? "-rotate-45" : "translate-y-1"
                  }`}
                  aria-hidden
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!menuOpen}
        className={`fixed inset-0 z-[65] flex flex-col bg-white/90 px-6 pb-8 pt-32 backdrop-blur-xl transition-[opacity,visibility] duration-500 ease-calm lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const active = isActive(pathname, item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`block py-2 text-3xl font-bold tracking-[-0.02em] transition-colors duration-500 ease-calm ${
                      active ? "text-brand" : "text-ink hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link href={bookingHref()} onClick={close} className={`${btn.primary} w-full`}>
          Book a Session
        </Link>
      </div>
    </>
  );
}
