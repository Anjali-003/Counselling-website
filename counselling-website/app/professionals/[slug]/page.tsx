import Link from "next/link";
import { professionals } from "../../lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return professionals.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const professional = professionals.find((p) => p.slug === slug);
  if (!professional) return {};
  return { title: `${professional.name} – HRLLEKHA CREATIONS` };
}

export default async function ProfessionalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const professional = professionals.find((p) => p.slug === slug);
  if (!professional) notFound();

  return (
    <>
      <section className="hero-gradient" style={{ padding: "4rem 1.5rem" }}>
        <div className="container">
          <Link href="/professionals" style={{ color: "var(--sage)", fontSize: "0.9rem", marginBottom: "2rem", display: "inline-block" }}>
            ← Back to Team
          </Link>
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "4rem", alignItems: "center", marginTop: "1rem" }}>
            <div
              className="img-placeholder"
              style={{ borderRadius: "20px", height: 360, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem" }}
            >
              <div style={{ fontSize: "5rem" }}>🧑‍⚕️</div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>[CONTENT NEEDED: photo]</div>
            </div>
            <div>
              <h1 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "0.25rem" }}>
                {professional.name}
              </h1>
              <p style={{ color: "var(--sage-dark)", fontSize: "1.1rem", fontWeight: 500, marginBottom: "1.5rem" }}>{professional.role}</p>
              <div className="divider" style={{ marginBottom: "1.5rem" }} />
              <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: "2rem" }}>{professional.bio}</p>
              <div>
                <strong style={{ fontSize: "0.95rem" }}>Areas of Specialism:</strong>
                <div style={{ marginTop: "0.75rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {professional.specialisms.map((sp) => (
                    <span key={sp} className="tag">{sp}</span>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: "2rem" }}>
                <Link href="/booking" className="btn-primary">Request an Appointment</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
