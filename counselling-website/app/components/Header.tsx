"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, CaretDownIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { btn, btnArrow, wrap } from "./ui/styles";

type NavChild = { label: string; href: string; desc?: string };
type NavItem = { label: string; href: string; children?: NavChild[] };

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about", desc: "Our mission and values" },
      { label: "Our Approach", href: "/approach", desc: "How we work with you" },
      { label: "Why Choose Us", href: "/why-us", desc: "What sets our care apart" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services", desc: "Everything we offer" },
      { label: "Counselling", href: "/services/counselling", desc: "Individuals, couples & families" },
      { label: "Yoga & Wellbeing", href: "/services/yoga", desc: "Breath, movement & stillness" },
    ],
  },
  { label: "Our Team", href: "/professionals" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

function isActive(pathname: string, item: NavItem | NavChild) {
  if (item.href === "/") return pathname === "/";
  if ("children" in item && item.children) {
    return item.children.some((c) => pathname === c.href || pathname.startsWith(c.href + "/"));
  }
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group flex flex-col leading-none" aria-label="HRLLEKHA CREATIONS — home">
      <span className="font-serif text-[1.3rem] font-semibold tracking-[0.02em] text-brand-deep transition-colors group-hover:text-brand sm:text-[1.4rem]">
        HRLLEKHA CREATIONS
      </span>
      <span className="mt-1.5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-text-muted">
        Counselling &amp; Wellbeing
      </span>
    </Link>
  );
}

function Dropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = isActive(pathname, item);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
          active ? "text-brand-deep" : "text-charcoal hover:text-brand-deep"
        }`}
      >
        {item.label}
        <CaretDownIcon size={12} weight="bold" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
        {active && <span className="absolute inset-x-3.5 bottom-0.5 h-px bg-brand" aria-hidden />}
      </button>

      <div
        className={`absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 transition-all duration-300 ease-calm ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="rounded-2xl border border-border bg-paper p-2 shadow-lift">
          {item.children!.map((child) => {
            const current = pathname === child.href;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  aria-current={current ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 transition-colors hover:bg-cream ${current ? "bg-brand-mist/70" : ""}`}
                >
                  <span className="block text-[0.92rem] font-medium text-charcoal">{child.label}</span>
                  {child.desc && <span className="mt-0.5 block text-[0.8rem] leading-snug text-text-muted">{child.desc}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + Escape to close while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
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
        className="sr-only z-[70] rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-border bg-ivory/90 shadow-[0_8px_30px_-20px_rgb(42_41_37/0.25)]" : "border-transparent bg-ivory/70"
        }`}
      >
        <div className={`${wrap} flex h-20 items-center justify-between gap-6`}>
          <Logo />

          <nav aria-label="Main" className="hidden items-center lg:flex">
            {navItems.map((item) =>
              item.children ? (
                <Dropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(pathname, item) ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                    isActive(pathname, item) ? "text-brand-deep" : "text-charcoal hover:text-brand-deep"
                  }`}
                >
                  {item.label}
                  {isActive(pathname, item) && <span className="absolute inset-x-3.5 bottom-0.5 h-px bg-brand" aria-hidden />}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/booking" className={`${btn.primary} min-h-10! px-5! text-[0.875rem] max-sm:hidden`}>
              Book Appointment
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-white/60 text-charcoal transition-colors hover:bg-paper lg:hidden"
            >
              <ListIcon size={22} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[65] lg:hidden ${menuOpen ? "visible" : "invisible"}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={close}
          className={`absolute inset-0 bg-charcoal/30 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-ivory shadow-lift transition-transform duration-500 ease-calm ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-border px-5">
            <Logo onClick={close} />
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border text-charcoal transition-colors hover:bg-paper"
            >
              <XIcon size={20} aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <div className="py-2">
                      <p className="px-3 pb-1 pt-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-text-muted">
                        {item.label}
                      </p>
                      <ul>
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              onClick={close}
                              aria-current={pathname === c.href ? "page" : undefined}
                              className={`block rounded-xl px-3 py-2.5 font-serif text-xl transition-colors hover:bg-cream ${
                                pathname === c.href ? "text-brand-deep" : "text-charcoal"
                              }`}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(pathname, item) ? "page" : undefined}
                      className={`block rounded-xl px-3 py-2.5 font-serif text-xl transition-colors hover:bg-cream ${
                        isActive(pathname, item) ? "text-brand-deep" : "text-charcoal"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-border p-5">
            <Link href="/booking" onClick={close} className={`${btn.primary} w-full`}>
              Book Appointment
              <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
