import Link from "next/link";
import { counsellingServices } from "../../lib/data";

export const metadata = {
  title: "Counselling Services – HRLLEKHA CREATIONS",
};

export default function CounsellingPage() {
  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">Counselling</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Counselling Services
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: 560, margin: "0 auto" }}>
            Professional, compassionate counselling for individuals, couples and families — tailored to your unique circumstances.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="grid-2" style={{ gap: "2rem" }}>
            {counsellingServices.map((s) => (
              <div
                key={s.slug}
                id={s.slug}
                style={{
                  display: "flex",
                  gap: "1.5rem",
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "2rem",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ fontSize: "2.5rem", flexShrink: 0 }}>{s.icon}</div>
                <div>
                  <h2 className="serif" style={{ fontSize: "1.2rem", fontWeight: 600, marginBottom: "0.5rem" }}>{s.title}</h2>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1rem" }}>{s.summary}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                    [CONTENT NEEDED: further details about this counselling service]
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--sage)", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "2rem", color: "white", marginBottom: "1rem" }}>Ready to begin?</h2>
          <Link href="/booking" className="btn-primary" style={{ background: "white", color: "var(--sage-dark)" }}>
            Request an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
