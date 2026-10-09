import Link from "next/link";
import { professionals } from "../lib/data";

export const metadata = {
  title: "Our Team – HRLLEKHA CREATIONS",
};

export default function ProfessionalsPage() {
  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">Our Team</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Meet the Professionals
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            Our team brings experience, warmth and dedication to every session. We are committed to providing the highest standard of care.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {professionals.map((p, i) => (
              <div
                key={p.slug}
                id={p.slug}
                style={{
                  display: "grid",
                  gridTemplateColumns: i % 2 === 0 ? "280px 1fr" : "1fr 280px",
                  gap: "3rem",
                  alignItems: "center",
                  background: i % 2 === 0 ? "var(--cream)" : "white",
                  border: "1px solid var(--border)",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <div
                  className="img-placeholder"
                  style={{
                    height: 320,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: "0.75rem",
                    order: i % 2 === 0 ? 0 : 1,
                  }}
                >
                  <div style={{ fontSize: "5rem" }}>🧑‍⚕️</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>[CONTENT NEEDED: photo of {p.name}]</div>
                </div>
                <div style={{ padding: "2rem", order: i % 2 === 0 ? 1 : 0 }}>
                  <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "0.25rem" }}>{p.name}</h2>
                  <p style={{ color: "var(--sage-dark)", fontWeight: 500, marginBottom: "1rem" }}>{p.role}</p>
                  <div className="divider" style={{ marginBottom: "1.25rem" }} />
                  <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.25rem" }}>{p.bio}</p>
                  <div>
                    <strong style={{ fontSize: "0.9rem", color: "var(--charcoal)" }}>Specialisms:</strong>
                    <div style={{ marginTop: "0.5rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {p.specialisms.map((sp) => (
                        <span
                          key={sp}
                          style={{
                            background: "var(--sage-light)",
                            color: "var(--sage-dark)",
                            padding: "0.2rem 0.8rem",
                            borderRadius: "50px",
                            fontSize: "0.8rem",
                            fontWeight: 500,
                          }}
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ marginTop: "1.5rem" }}>
                    <Link href="/booking" className="btn-primary" style={{ fontSize: "0.9rem", padding: "0.6rem 1.5rem" }}>
                      Book with {p.name.split(" ")[0]}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
