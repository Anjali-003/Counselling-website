"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRightIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { bookingHref } from "../lib/site";
import Logo from "./ui/Logo";
import { btn, btnArrow, wrap } from "./ui/styles";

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
  const [scrolled, setScrolled] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + Escape to close while the mobile menu is open; focus returns to the menu button afterwards.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    const opener = openRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header
        className="sticky top-3 z-40 mt-3 sm:top-4 sm:mt-4"
      >
        <div className={wrap}>
          <div
            className={`flex h-[4.5rem] items-center justify-between gap-6 rounded-card bg-surface/95 px-4 backdrop-blur-md transition-shadow duration-300 sm:px-7 ${
              scrolled ? "shadow-lift" : "shadow-card"
            }`}
          >
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isActive(pathname, item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[0.9375rem] transition-colors duration-200 ${
                    active ? "font-medium text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-primary"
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
              ref={openRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-canvas lg:hidden"
            >
              <ListIcon size={22} aria-hidden />
            </button>
          </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[65] lg:hidden transition-[visibility] duration-0 ${menuOpen ? "visible" : "invisible delay-500"}`} aria-hidden={!menuOpen}>
        <div
          onClick={close}
          className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-surface shadow-lift transition-transform duration-500 ease-calm motion-reduce:transition-none ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-18 items-center justify-between border-b border-line px-5">
            <Logo onClick={close} />
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-canvas"
            >
              <XIcon size={20} aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="divide-y divide-line">
              {navItems.map((item) => {
                const active = isActive(pathname, item);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-4 text-xl font-medium leading-tight transition-colors hover:text-primary ${
                        active ? "text-primary" : "text-ink"
                      }`}
                    >
                      {item.label}
                      {active && <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-line p-5">
            <Link href={bookingHref()} onClick={close} className={`${btn.primary} w-full`}>
              Book a Session
              <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
