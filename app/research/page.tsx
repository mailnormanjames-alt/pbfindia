import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Research & Archives",
  description:
    "The Paul Brunton India Research Initiative — documenting PB's travels, preserving archives, and facilitating scholarly publications.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        label="Research & Archives"
        title="The India"
        titleItalic="Research Initiative."
        subtitle="India holds historical and spiritual significance in Paul Brunton's philosophical journey. The Foundation seeks to responsibly document, preserve, and study that legacy."
      />

      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }} className="research-layout">
          <div>
            <p className="section-label" style={{ marginBottom: "28px" }}>Historical Significance</p>
            <h2 className="section-title" style={{ marginBottom: "32px" }}>
              India was the crucible of <em>PB's philosophic development.</em>
            </h2>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "24px" }}>
              In the early 1930s, Paul Brunton traveled extensively across India documenting living spiritual traditions in a time of significant transition. His landmark work, <em style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", color: "rgba(242,235,224,0.7)" }}>A Search in Secret India</em>, introduced global readers to Indian mysticism and contemplative philosophy.
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
              His encounter with Ramana Maharshi at Arunachala proved particularly consequential — influencing not only PB&apos;s own realization but shaping how Indian spiritual philosophy was received in the West for generations.
            </p>
          </div>

          <div>
            <p className="section-label" style={{ marginBottom: "28px" }}>Research Objectives</p>
            {[
              { title: "Location Documentation", body: "Systematic documentation of historically significant locations connected to PB's Indian travels and encounters with teachers and sages." },
              { title: "Archival Preservation", body: "Support for preservation of primary materials, correspondence, and references connected to PB's Indian chapters." },
              { title: "Comparative Research", body: "Encouragement of comparative philosophical studies spanning Vedanta, Yoga, Buddhism, and Western philosophical traditions." },
              { title: "Scholarly Publications", body: "Facilitation of peer-reviewed research papers, critical studies, and academic publications connected to PB's work and legacy." },
            ].map((item, i) => (
              <div key={i} style={{ padding: "28px 0", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
                <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "18px", color: "var(--sand)", marginBottom: "10px", fontWeight: 400 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "13px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Archival Integrity */}
      <section style={{ background: "var(--charcoal-mid)", padding: "120px 48px", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }} className="research-layout">
            <div>
              <p className="section-label" style={{ marginBottom: "28px" }}>Archival Integrity</p>
              <h2 className="section-title" style={{ marginBottom: "32px" }}>
                All archival work conducted with <em>intellectual rigor.</em>
              </h2>
              <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                Archival and research activities are conducted with strict respect for intellectual property, authenticity, and proper attribution. The Foundation does not publish or disseminate materials without appropriate rights and permissions.
              </p>
            </div>
            <div>
              <p style={{ fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "32px", fontFamily: "var(--font-dm)", fontWeight: 400 }}>
                We Welcome Collaboration From
              </p>
              {["Universities and philosophy departments", "Indology researchers and scholars", "Archivists and documentary researchers", "Contemplative science programs", "Cultural and historical organizations"].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", paddingBottom: "18px", marginBottom: "18px", borderBottom: "1px solid rgba(201,168,76,0.08)" }}>
                  <span style={{ color: "var(--gold)", opacity: 0.4, flexShrink: 0 }}>—</span>
                  <p style={{ fontSize: "14px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", lineHeight: 1.7 }}>{item}</p>
                </div>
              ))}
              <Link href="/contact" className="btn-ghost-gold" style={{ marginTop: "16px", display: "inline-block" }}>
                Research Enquiries
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .research-layout { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </>
  );
}
