"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--charcoal)",
        color: "#ccc",
        padding: "4rem 1.5rem 2rem",
        marginTop: "auto",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand */}
          <div>
            <div className="serif" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--sage-light)", marginBottom: "0.75rem" }}>
              HRLLEKHA CREATIONS
            </div>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "#aaa" }}>
              A compassionate space for counselling, yoga and wellbeing. Supporting you on your journey toward healing and growth.
            </p>
            <div style={{ marginTop: "1rem", fontSize: "0.85rem", color: "#888" }}>
              [CONTENT NEEDED: practice location]
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "white", fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Services</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["Individual Counselling", "Relationship & Marriage", "Family Counselling", "Yoga & Wellbeing", "Meditation & Mindfulness", "Stress Management"].map((s) => (
                <li key={s}>
                  <Link href="/services" style={{ color: "#aaa", fontSize: "0.9rem", transition: "color 0.2s" }}
                    onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "var(--sage-light)")}
                    onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "#aaa")}
                  >{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ color: "white", fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Quick Links</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Team", href: "/professionals" },
                { label: "How It Works", href: "/how-it-works" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
                { label: "Book an Appointment", href: "/booking" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ color: "#aaa", fontSize: "0.9rem", transition: "color 0.2s" }}
                    onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "var(--sage-light)")}
                    onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "#aaa")}
                  >{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "white", fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Contact</h4>
            <div style={{ fontSize: "0.9rem", color: "#aaa", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div>📧 [CONTENT NEEDED: email]</div>
              <div>📞 [CONTENT NEEDED: phone]</div>
              <div>🕐 [CONTENT NEEDED: hours]</div>
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <Link href="/booking" className="btn-outline" style={{ fontSize: "0.85rem", padding: "0.55rem 1.25rem", color: "var(--sage-light)", borderColor: "var(--sage-light)" }}>
                Request Appointment
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
            fontSize: "0.8rem",
            color: "#777",
          }}
        >
          <div>© {new Date().getFullYear()} HRLLEKHA CREATIONS. All rights reserved.</div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/privacy" style={{ color: "#777" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: "#777" }}>Terms of Use</Link>
            <Link href="/disclaimer" style={{ color: "#777" }}>Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
