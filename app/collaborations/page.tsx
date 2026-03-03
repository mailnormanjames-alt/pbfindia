import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Collaborations",
  description:
    "Paul Brunton Foundation India welcomes collaboration with universities, yoga institutes, meditation centers, cultural organizations, and research scholars.",
};

export default function CollaborationsPage() {
  return (
    <>
      <PageHero
        label="Collaborations"
        title="Partnerships in"
        titleItalic="philosophical inquiry."
        subtitle="Paul Brunton Foundation India welcomes collaboration with institutions and individuals who share a commitment to intellectual integrity and serious contemplative engagement."
      />

      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px" }} className="collab-grid">
            {[
              { title: "Universities & Philosophy Departments", desc: "Academic partnerships for research, lectures, seminars, and comparative philosophical study." },
              { title: "Yoga Institutes", desc: "Collaboration on meditation methodology, teacher training, and deepening the philosophical grounding of yoga practice." },
              { title: "Meditation Centers", desc: "Shared programming, study circles, and facilitation of PB-grounded contemplative practice." },
              { title: "Cultural Organizations", desc: "Events, exhibitions, and public programming connecting PB's work to India's living cultural traditions." },
              { title: "Retreat Centers", desc: "Partnership for hosting silent retreats, intensives, and longer-format contemplative programs." },
              { title: "International Contemplative Bodies", desc: "Liaison with global organizations engaged in serious philosophical and contemplative inquiry." },
            ].map(item => (
              <div key={item.title} style={{ background: "var(--charcoal-mid)", border: "1px solid rgba(201,168,76,0.1)", padding: "52px 44px", transition: "border-color 0.3s" }} className="collab-card">
                <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "22px", color: "var(--sand)", fontWeight: 400, marginBottom: "18px", lineHeight: 1.3 }}>{item.title}</h3>
                <p style={{ fontSize: "13px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--charcoal-mid)", padding: "120px 48px", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "28px" }}>Our Approach</p>
          <h2 className="section-title" style={{ marginBottom: "32px", textAlign: "center" }}>
            All collaborations guided by <em>philosophical seriousness.</em>
          </h2>
          <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "24px" }}>
            The Foundation operates as a non-sectarian educational institution. Collaborations are guided by respect for the original teachings, intellectual integrity, and a shared commitment to the quality of engagement over quantity of reach.
          </p>
          <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "52px" }}>
            We do not enter into collaborations for promotional purposes. Every partnership must serve the genuine educational and contemplative purposes of the Foundation.
          </p>
          <Link href="/contact" className="btn-gold">Propose a Collaboration</Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .collab-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          .collab-grid { grid-template-columns: 1fr !important; }
        }
        .collab-card:hover { border-color: rgba(201,168,76,0.4) !important; }
      `}</style>
    </>
  );
}
