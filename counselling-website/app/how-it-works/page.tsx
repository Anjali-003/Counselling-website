import Link from "next/link";

export const metadata = { title: "How It Works – HRLLEKHA CREATIONS" };

export default function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      title: "Submit Your Request",
      desc: "Complete our simple online appointment request form. Tell us a little about what has brought you here — only what you feel comfortable sharing at this stage.",
      icon: "📝",
    },
    {
      step: "02",
      title: "We Get in Touch",
      desc: "A member of our team will contact you to acknowledge your request, answer initial questions and arrange a convenient time for your first session.",
      icon: "📞",
    },
    {
      step: "03",
      title: "Initial Consultation",
      desc: "Your first session is a gentle, unhurried conversation. We listen, explore what support might be helpful and explain how we work — with no obligation.",
      icon: "💬",
    },
    {
      step: "04",
      title: "Personalised Plan",
      desc: "Together we agree on a support approach — the type of sessions, frequency and any complementary practices such as yoga or mindfulness.",
      icon: "🗺️",
    },
    {
      step: "05",
      title: "Ongoing Sessions",
      desc: "Regular sessions provide a consistent, safe space for your work. We review progress with you and adapt our approach as your needs evolve.",
      icon: "🌱",
    },
    {
      step: "06",
      title: "At Your Pace",
      desc: "There is no fixed timeline. You decide when you feel ready to conclude or take a break. We are here for as long as you find it beneficial.",
      icon: "🕊️",
    },
  ];

  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">The Process</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            How It Works
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            We have made beginning as simple and comfortable as possible. Here is what to expect when you reach out to us.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
            {steps.map((s) => (
              <div
                key={s.step}
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "2rem",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "-1rem",
                    left: "2rem",
                    background: "var(--sage)",
                    color: "white",
                    borderRadius: "50px",
                    padding: "0.2rem 0.9rem",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    fontFamily: "var(--font-serif, serif)",
                  }}
                >
                  Step {s.step}
                </div>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem", marginTop: "0.5rem" }}>{s.icon}</div>
                <h3 className="serif" style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--sage)", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "2rem", color: "white", marginBottom: "1rem" }}>Ready to take step one?</h2>
          <Link href="/booking" className="btn-primary" style={{ background: "white", color: "var(--sage-dark)" }}>
            Request an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
