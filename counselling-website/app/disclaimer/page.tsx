export const metadata = { title: "Disclaimer – HRLLEKHA CREATIONS" };

export default function DisclaimerPage() {
  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: "1rem" }}>Disclaimer</h1>
          <div className="divider" style={{ margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--text-muted)" }}>Last updated: [CONTENT NEEDED: date]</p>
        </div>
      </section>
      <section className="section" style={{ background: "white" }}>
        <div className="container-sm">
          <div style={{ lineHeight: 1.9, color: "var(--text-muted)" }}>
            <p>[CONTENT NEEDED: professional disclaimer — clarifying that website content is for information purposes only, does not constitute medical or therapeutic advice, and that clients should seek appropriate professional help for emergencies]</p>
            <h2 className="serif" style={{ fontSize: "1.4rem", color: "var(--charcoal)", margin: "2rem 0 0.75rem" }}>Not a Crisis Service</h2>
            <p>[CONTENT NEEDED: emergency contact information and clarity that this is not a crisis intervention service]</p>
            <h2 className="serif" style={{ fontSize: "1.4rem", color: "var(--charcoal)", margin: "2rem 0 0.75rem" }}>Professional Advice</h2>
            <p>[CONTENT NEEDED]</p>
          </div>
        </div>
      </section>
    </>
  );
}
