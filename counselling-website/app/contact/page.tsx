import Link from "next/link";
import ContactForm from "./ContactForm";

export const metadata = { title: "Contact – HRLLEKHA CREATIONS" };

export default function ContactPage() {
  return (
    <>
      <section className="hero-gradient" style={{ padding: "5rem 1.5rem 4rem" }}>
        <div className="container-sm" style={{ textAlign: "center" }}>
          <div className="tag">Get in Touch</div>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "0.75rem", marginBottom: "1rem" }}>
            Contact Us
          </h1>
          <div className="divider" style={{ margin: "0 auto 1.5rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            We welcome your enquiries. Please reach out using the details below or send us a message.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div
          className="container"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}
        >
          {/* Contact details */}
          <div>
            <h2 className="serif" style={{ fontSize: "1.8rem", marginBottom: "1.5rem" }}>How to reach us</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                { icon: "📍", label: "Address", value: "[CONTENT NEEDED: practice address]" },
                { icon: "📞", label: "Phone", value: "[CONTENT NEEDED: phone number]" },
                { icon: "📧", label: "Email", value: "[CONTENT NEEDED: email address]" },
                { icon: "🕐", label: "Hours", value: "[CONTENT NEEDED: opening hours]" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: "var(--cream)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.25rem",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.2rem" }}>{item.label}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "2.5rem" }}>
              <Link href="/booking" className="btn-primary">
                Request an Appointment
              </Link>
            </div>
          </div>

          {/* Contact form */}
          <div
            style={{
              background: "var(--cream)",
              borderRadius: "20px",
              padding: "2.5rem",
              border: "1px solid var(--border)",
            }}
          >
            <h2 className="serif" style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>
              Send a message
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
