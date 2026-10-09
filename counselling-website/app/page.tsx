import Link from "next/link";
import { counsellingServices, yogaServices, professionals, faqs } from "./lib/data";

export default function Home() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section
        className="hero-gradient"
        style={{
          minHeight: "88vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          padding: "5rem 1.5rem",
        }}
      >
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <div className="tag" style={{ marginBottom: "1.25rem" }}>Counselling &amp; Wellbeing</div>
            <h1
              className="serif"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 700, color: "var(--charcoal)", marginBottom: "1.5rem", lineHeight: 1.15 }}
            >
              A compassionate space to{" "}
              <em style={{ color: "var(--sage-dark)", fontStyle: "italic" }}>heal, grow</em>{" "}
              and thrive
            </h1>
            <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", maxWidth: 480, marginBottom: "2.5rem", lineHeight: 1.8 }}>
              We offer professional counselling alongside yoga and wellbeing practices — supporting you as a whole person, at every step of your journey.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/booking" className="btn-primary">Request an Appointment</Link>
              <Link href="/services" className="btn-outline">Explore Services</Link>
            </div>
            <div
              style={{
                display: "flex",
                gap: "2.5rem",
                marginTop: "3rem",
                paddingTop: "2rem",
                borderTop: "1px solid var(--border)",
                flexWrap: "wrap",
              }}
            >
              {[
                { num: "3", label: "Dedicated professionals" },
                { num: "16+", label: "Service specialisms" },
                { num: "100%", label: "Confidential & caring" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="serif" style={{ fontSize: "2rem", fontWeight: 700, color: "var(--sage-dark)" }}>{s.num}</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image panel */}
          <div style={{ position: "relative" }}>
            <div
              className="img-placeholder"
              style={{
                width: "100%",
                aspectRatio: "4/5",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
              }}
            >
              <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🌿</div>
                <div style={{ fontSize: "0.9rem" }}>[CONTENT NEEDED: hero photograph]</div>
              </div>
            </div>
            {/* Floating card */}
            <div
              style={{
                position: "absolute",
                bottom: "2rem",
                left: "-2rem",
                background: "white",
                borderRadius: "16px",
                padding: "1.25rem 1.5rem",
                boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                maxWidth: 220,
              }}
            >
              <div style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>💚</div>
              <div style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--charcoal)" }}>Safe & Confidential</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>All sessions are strictly confidential</div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; }
            .hero-image-col { display: none; }
          }
        `}</style>
      </section>

      {/* ─── INTRO STRIP ─── */}
      <section style={{ background: "var(--sage)", padding: "2.5rem 1.5rem" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <p
            className="serif"
            style={{ fontSize: "1.25rem", color: "white", fontStyle: "italic", maxWidth: 680, margin: "0 auto", lineHeight: 1.7 }}
          >
            "Whether you are carrying the weight of difficult emotions, seeking balance in relationships or looking to deepen your sense of self — you have found a place of understanding."
          </p>
        </div>
      </section>

      {/* ─── COUNSELLING SERVICES ─── */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="tag">Counselling</div>
            <h2 className="serif" style={{ fontSize: "2.5rem", marginTop: "0.75rem", marginBottom: "1rem" }}>Counselling Services</h2>
            <div className="divider" style={{ margin: "0 auto 1rem" }} />
            <p style={{ color: "var(--text-muted)", maxWidth: 520, margin: "0 auto" }}>
              Professional, compassionate counselling for individuals, couples and families — tailored to your unique circumstances.
            </p>
          </div>
          <div className="grid-4">
            {counsellingServices.map((s) => (
              <Link key={s.slug} href={`/services/counselling#${s.slug}`} style={{ textDecoration: "none" }}>
                <div
                  className="card-hover"
                  style={{
                    background: "white",
                    border: "1px solid var(--border)",
                    borderRadius: "16px",
                    padding: "1.75rem",
                    height: "100%",
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{s.icon}</div>
                  <h3 className="serif" style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--charcoal)" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.7 }}>{s.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/services/counselling" className="btn-outline">View All Counselling Services</Link>
          </div>
        </div>
      </section>

      {/* ─── YOGA SERVICES ─── */}
      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="tag">Yoga &amp; Wellbeing</div>
            <h2 className="serif" style={{ fontSize: "2.5rem", marginTop: "0.75rem", marginBottom: "1rem" }}>Yoga &amp; Wellbeing</h2>
            <div className="divider" style={{ margin: "0 auto 1rem" }} />
            <p style={{ color: "var(--text-muted)", maxWidth: 520, margin: "0 auto" }}>
              Gentle, therapeutic yoga and mindfulness practices to restore balance, ease stress and nurture your whole self.
            </p>
          </div>
          <div className="grid-4">
            {yogaServices.map((s) => (
              <Link key={s.slug} href={`/services/yoga#${s.slug}`} style={{ textDecoration: "none" }}>
                <div
                  className="card-hover"
                  style={{
                    background: "white",
                    border: "1px solid var(--border)",
                    borderRadius: "16px",
                    padding: "1.75rem",
                    height: "100%",
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{s.icon}</div>
                  <h3 className="serif" style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--charcoal)" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.7 }}>{s.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/services/yoga" className="btn-outline">View All Yoga &amp; Wellbeing Services</Link>
          </div>
        </div>
      </section>

      {/* ─── MEET THE TEAM ─── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="tag">Our Professionals</div>
            <h2 className="serif" style={{ fontSize: "2.5rem", marginTop: "0.75rem", marginBottom: "1rem" }}>Meet the Team</h2>
            <div className="divider" style={{ margin: "0 auto 1rem" }} />
            <p style={{ color: "var(--text-muted)", maxWidth: 520, margin: "0 auto" }}>
              Experienced, compassionate practitioners dedicated to supporting your wellbeing.
            </p>
          </div>
          <div className="grid-3">
            {professionals.map((p) => (
              <Link key={p.slug} href={`/professionals/${p.slug}`} style={{ textDecoration: "none" }}>
                <div
                  className="card-hover"
                  style={{
                    background: "var(--cream)",
                    border: "1px solid var(--border)",
                    borderRadius: "20px",
                    overflow: "hidden",
                    textAlign: "center",
                  }}
                >
                  <div
                    className="img-placeholder"
                    style={{ height: 200, fontSize: "4rem", display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    🧑‍⚕️
                  </div>
                  <div style={{ padding: "1.5rem" }}>
                    <h3 className="serif" style={{ fontSize: "1.3rem", fontWeight: 600, marginBottom: "0.25rem", color: "var(--charcoal)" }}>
                      {p.name}
                    </h3>
                    <p style={{ color: "var(--sage-dark)", fontSize: "0.9rem", fontWeight: 500, marginBottom: "0.75rem" }}>{p.role}</p>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: 1.7 }}>{p.specialisms[0]}</p>
                    <div style={{ marginTop: "1rem", color: "var(--sage)", fontSize: "0.9rem", fontWeight: 500 }}>View profile →</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="tag">Process</div>
            <h2 className="serif" style={{ fontSize: "2.5rem", marginTop: "0.75rem", marginBottom: "1rem" }}>How It Works</h2>
            <div className="divider" style={{ margin: "0 auto" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
            {[
              { step: "01", title: "Request an Appointment", desc: "Submit your enquiry using our simple online form. We will be in touch promptly to confirm availability." },
              { step: "02", title: "Initial Consultation", desc: "We begin with a warm, unhurried conversation to understand your needs and answer any questions." },
              { step: "03", title: "Personalised Support", desc: "We create a tailored approach — sessions, practices and resources that fit your goals and circumstances." },
              { step: "04", title: "Ongoing Journey", desc: "We walk alongside you with consistent support, reviewing progress and adapting as you grow." },
            ].map((s) => (
              <div key={s.step} style={{ textAlign: "center", padding: "1rem" }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "var(--sage)",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.25rem",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    fontFamily: "var(--font-serif, serif)",
                  }}
                >
                  {s.step}
                </div>
                <h3 className="serif" style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--sage-dark) 0%, var(--sage) 100%)",
          padding: "5rem 1.5rem",
          textAlign: "center",
        }}
      >
        <div className="container-sm">
          <h2 className="serif" style={{ fontSize: "2.5rem", color: "white", marginBottom: "1rem" }}>
            Ready to take the first step?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.05rem", marginBottom: "2.5rem", lineHeight: 1.8 }}>
            Reaching out is an act of courage. We are here to listen, without judgement, at a pace that feels right for you.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/booking"
              style={{
                background: "white",
                color: "var(--sage-dark)",
                padding: "0.85rem 2.25rem",
                borderRadius: "50px",
                fontWeight: 600,
                fontSize: "0.95rem",
                display: "inline-block",
              }}
            >
              Request an Appointment
            </Link>
            <Link
              href="/contact"
              style={{
                border: "2px solid white",
                color: "white",
                padding: "0.85rem 2.25rem",
                borderRadius: "50px",
                fontWeight: 500,
                fontSize: "0.95rem",
                display: "inline-block",
              }}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FAQ PREVIEW ─── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container-sm">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="tag">FAQs</div>
            <h2 className="serif" style={{ fontSize: "2.5rem", marginTop: "0.75rem", marginBottom: "1rem" }}>Common Questions</h2>
            <div className="divider" style={{ margin: "0 auto" }} />
          </div>
          <div>
            {faqs.slice(0, 4).map((faq) => (
              <div key={faq.q} className="faq-item">
                <div style={{ padding: "1.25rem 0", fontWeight: 500 }}>{faq.q}</div>
                <div style={{ paddingBottom: "1.25rem", color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.8 }}>{faq.a}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link href="/faq" className="btn-outline">See All FAQs</Link>
          </div>
        </div>
      </section>
    </>
  );
}
