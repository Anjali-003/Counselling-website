import Link from "next/link";

export const metadata = { title: "Our Approach – HRLLEKHA CREATIONS" };

export default function ApproachPage() {
  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">Our Approach</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            How We Work
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            [CONTENT NEEDED: overview of the therapeutic and yoga approach]
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
            {[
              {
                icon: "🌱",
                title: "Person-Centred Foundation",
                body: "[CONTENT NEEDED: description of person-centred approach and how it informs practice]",
              },
              {
                icon: "🔗",
                title: "Integrative Methods",
                body: "[CONTENT NEEDED: description of the integrative or eclectic therapeutic approaches used]",
              },
              {
                icon: "🧘",
                title: "Mind–Body Connection",
                body: "[CONTENT NEEDED: description of how yoga and counselling complement each other in the practice]",
              },
              {
                icon: "🤝",
                title: "Collaborative Partnership",
                body: "[CONTENT NEEDED: description of the collaborative working relationship between practitioner and client]",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                style={{
                  display: "grid",
                  gridTemplateColumns: i % 2 === 0 ? "1fr 3fr" : "3fr 1fr",
                  gap: "3rem",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    aspectRatio: "1",
                    maxWidth: 200,
                    margin: i % 2 === 0 ? "0" : "0 0 0 auto",
                    background: "var(--cream)",
                    borderRadius: "50%",
                    fontSize: "4rem",
                    order: i % 2 === 0 ? 0 : 1,
                  }}
                >
                  {item.icon}
                </div>
                <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                  <h2 className="serif" style={{ fontSize: "1.6rem", marginBottom: "0.75rem" }}>{item.title}</h2>
                  <div className="divider" style={{ marginBottom: "1rem" }} />
                  <p style={{ color: "var(--text-muted)", lineHeight: 1.9 }}>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--sage)", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "2rem", color: "white", marginBottom: "1rem" }}>Experience our approach first-hand</h2>
          <Link href="/booking" className="btn-primary" style={{ background: "white", color: "var(--sage-dark)" }}>
            Request an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
