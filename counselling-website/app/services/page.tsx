import Link from "next/link";
import { counsellingServices, yogaServices } from "../lib/data";

export const metadata = {
  title: "Services – HRLLEKHA CREATIONS",
  description: "Explore our full range of counselling and yoga & wellbeing services.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">What We Offer</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Our Services
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: 560, margin: "0 auto" }}>
            We offer a range of counselling and yoga & wellbeing services — designed to support your unique needs, circumstances and goals.
          </p>
        </div>
      </section>

      {/* Counselling */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="tag">Counselling</div>
            <h2 className="serif" style={{ fontSize: "2rem", margin: "0.75rem 0 0.5rem" }}>Counselling Services</h2>
            <div className="divider" />
          </div>
          <div className="grid-3" style={{ gap: "1.5rem" }}>
            {counsellingServices.map((s) => (
              <div
                key={s.slug}
                id={s.slug}
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "2rem",
                }}
              >
                <div style={{ fontSize: "2.25rem", marginBottom: "0.75rem" }}>{s.icon}</div>
                <h3 className="serif" style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.75rem" }}>{s.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Yoga */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="tag">Yoga &amp; Wellbeing</div>
            <h2 className="serif" style={{ fontSize: "2rem", margin: "0.75rem 0 0.5rem" }}>Yoga &amp; Wellbeing Services</h2>
            <div className="divider" />
          </div>
          <div className="grid-3" style={{ gap: "1.5rem" }}>
            {yogaServices.map((s) => (
              <div
                key={s.slug}
                id={s.slug}
                style={{
                  background: "white",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "2rem",
                }}
              >
                <div style={{ fontSize: "2.25rem", marginBottom: "0.75rem" }}>{s.icon}</div>
                <h3 className="serif" style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.75rem" }}>{s.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--sage)", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "2rem", color: "white", marginBottom: "1rem" }}>Not sure which service is right for you?</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "2rem" }}>
            Get in touch — we are happy to discuss your needs and help you find the most suitable support.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/booking" className="btn-primary" style={{ background: "white", color: "var(--sage-dark)" }}>Request an Appointment</Link>
            <Link href="/contact" style={{ border: "2px solid white", color: "white", padding: "0.75rem 2rem", borderRadius: "50px", fontWeight: 500 }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
