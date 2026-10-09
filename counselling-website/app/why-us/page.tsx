import Link from "next/link";

export const metadata = { title: "Why Choose Us – HRLLEKHA CREATIONS" };

export default function WhyUsPage() {
  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">Why Choose Us</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Why HRLLEKHA CREATIONS?
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            [CONTENT NEEDED: concise value proposition summarising why clients choose this practice]
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="grid-3">
            {[
              { icon: "🎯", title: "Tailored to You", desc: "[CONTENT NEEDED: description of personalised approach]" },
              { icon: "🏅", title: "Professional Excellence", desc: "[CONTENT NEEDED: professional qualifications and memberships]" },
              { icon: "🌿", title: "Holistic Care", desc: "[CONTENT NEEDED: description of integrated counselling and yoga approach]" },
              { icon: "🔒", title: "Strict Confidentiality", desc: "Your privacy is protected at all times, in accordance with professional ethical standards." },
              { icon: "❤️", title: "Compassionate Practice", desc: "We bring genuine empathy, respect and non-judgement to every session." },
              { icon: "🌍", title: "Inclusive & Accessible", desc: "[CONTENT NEEDED: information on accessibility, language support, fees etc.]" },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "2rem",
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{item.icon}</div>
                <h3 className="serif" style={{ fontSize: "1.2rem", fontWeight: 600, marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--sage)", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "2rem", color: "white", marginBottom: "1rem" }}>Take the first step with confidence</h2>
          <Link href="/booking" className="btn-primary" style={{ background: "white", color: "var(--sage-dark)" }}>
            Request an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
