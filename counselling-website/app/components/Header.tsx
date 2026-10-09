"use client";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Counselling", href: "/services/counselling" },
      { label: "Yoga & Wellbeing", href: "/services/yoga" },
    ],
  },
  { label: "Our Team", href: "/professionals" },
  { label: "Approach", href: "/approach" },
  { label: "Why Choose Us", href: "/why-us" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      <header
        style={{
          background: "rgba(250,246,240,0.97)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid var(--border)",
          position: "sticky",
          top: 0,
          zIndex: 40,
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 1.5rem",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none" }}>
            <div>
              <div
                className="serif"
                style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--sage-dark)", lineHeight: 1.1 }}
              >
                HRLLEKHA CREATIONS
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Counselling &amp; Wellbeing
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "1.5rem" }} className="hidden-mobile">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  style={{ position: "relative" }}
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className="nav-link"
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem",
                    }}
                  >
                    {item.label} <span style={{ fontSize: "0.7rem" }}>▾</span>
                  </button>
                  {openDropdown === item.label && (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "white",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                        padding: "0.5rem 0",
                        minWidth: "180px",
                        zIndex: 50,
                        marginTop: "0.5rem",
                      }}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          style={{
                            display: "block",
                            padding: "0.6rem 1.25rem",
                            fontSize: "0.9rem",
                            color: "var(--charcoal)",
                            transition: "background 0.15s",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--cream)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </Link>
              )
            )}
            <Link href="/booking" className="btn-primary" style={{ padding: "0.55rem 1.4rem", fontSize: "0.88rem" }}>
              Book Appointment
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.4rem",
              display: "none",
            }}
            className="show-mobile"
            aria-label="Open menu"
          >
            <div style={{ width: 24, height: 2, background: "var(--charcoal)", marginBottom: 5 }} />
            <div style={{ width: 24, height: 2, background: "var(--charcoal)", marginBottom: 5 }} />
            <div style={{ width: 24, height: 2, background: "var(--charcoal)" }} />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            background: "none",
            border: "none",
            fontSize: "1.8rem",
            cursor: "pointer",
            color: "var(--charcoal)",
          }}
          aria-label="Close menu"
        >
          ✕
        </button>
        <div className="serif" style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--sage-dark)" }}>
          HRLLEKHA CREATIONS
        </div>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={{ fontSize: "1.2rem", color: "var(--charcoal)", fontWeight: 500 }}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/booking" className="btn-primary" onClick={() => setMenuOpen(false)}>
          Book Appointment
        </Link>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
