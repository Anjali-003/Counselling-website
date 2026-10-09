import Link from "next/link";

export const metadata = {
  title: "About Us – HRLLEKHA CREATIONS",
  description: "Learn about HRLLEKHA CREATIONS – our mission, values and the compassionate approach we bring to counselling and wellbeing.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">About Us</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Who We Are
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            [CONTENT NEEDED: a warm, authentic introduction to the practice — its origins, ethos and the people behind it]
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ background: "white" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <div className="tag">Our Mission</div>
            <h2 className="serif" style={{ fontSize: "2rem", margin: "0.75rem 0 1rem" }}>A space built on trust and compassion</h2>
            <div className="divider" />
            <p style={{ color: "var(--text-muted)", marginTop: "1rem", lineHeight: 1.8 }}>
              [CONTENT NEEDED: mission statement and core values of the practice]
            </p>
            <p style={{ color: "var(--text-muted)", marginTop: "1rem", lineHeight: 1.8 }}>
              [CONTENT NEEDED: what distinguishes this practice and what clients can expect]
            </p>
          </div>
          <div
            className="img-placeholder"
            style={{ borderRadius: "20px", height: 360, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem" }}
          >
            <div style={{ fontSize: "4rem" }}>🌿</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>[CONTENT NEEDED: about image]</div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 className="serif" style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Our Values</h2>
            <div className="divider" style={{ margin: "0 auto" }} />
          </div>
          <div className="grid-3">
            {[
              { icon: "🤝", title: "Compassion", desc: "We approach every person with genuine warmth, empathy and care — meeting you exactly where you are." },
              { icon: "🔒", title: "Confidentiality", desc: "Your privacy is paramount. Everything shared within sessions is held with the utmost discretion." },
              { icon: "🌱", title: "Growth", desc: "We believe in each person's capacity to heal, change and flourish — at their own unique pace." },
              { icon: "⚖️", title: "Integrity", desc: "We are committed to honest, ethical practice and transparent communication at all times." },
              { icon: "🎯", title: "Personalisation", desc: "Every journey is different. We tailor our approach to what matters most to you." },
              { icon: "🌍", title: "Inclusivity", desc: "We welcome people of all backgrounds, identities and circumstances without judgment." },
            ].map((v) => (
              <div key={v.title} style={{ background: "white", borderRadius: "16px", padding: "2rem", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{v.icon}</div>
                <h3 className="serif" style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.5rem" }}>{v.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--sage)", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "2rem", color: "white", marginBottom: "1rem" }}>Ready to get started?</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "2rem" }}>We would be glad to hear from you.</p>
          <Link href="/booking" className="btn-primary" style={{ background: "white", color: "var(--sage-dark)" }}>
            Request an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
