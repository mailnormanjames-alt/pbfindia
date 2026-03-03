import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { TEACHINGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Teachings",
  description:
    "The core philosophic system of Paul Brunton — The Overself, Long Path & Short Path, Self-Observation, Meditation, and more.",
};

export default function TeachingsPage() {
  return (
    <>
      <PageHero
        label="The Philosophic System"
        title="A structured path of"
        titleItalic="inquiry and realization."
        subtitle="Paul Brunton's teaching integrates several elements into a coherent, non-sectarian path compatible with diverse traditions and open to independent verification."
      />

      {/* Teachings Grid */}
      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", border: "1px solid rgba(201,168,76,0.1)" }} className="teachings-main">
            {TEACHINGS.map((t, i) => (
              <div
                key={t.title}
                style={{
                  padding: "72px 60px",
                  borderBottom: i < TEACHINGS.length - 2 ? "1px solid rgba(201,168,76,0.1)" : "none",
                  borderRight: i % 2 === 0 ? "1px solid rgba(201,168,76,0.1)" : "none",
                  background: "var(--charcoal)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div aria-hidden style={{ position: "absolute", bottom: "-20px", right: "20px", fontFamily: "var(--font-playfair)", fontSize: "100px", color: "rgba(201,168,76,0.03)", fontStyle: "italic", lineHeight: 1, fontWeight: 700 }}>
                  {t.roman}
                </div>
                <p style={{ fontFamily: "var(--font-playfair)", fontSize: "13px", color: "rgba(201,168,76,0.4)", letterSpacing: "0.15em", marginBottom: "24px", fontStyle: "italic" }}>
                  {t.roman}
                </p>
                <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "28px", color: "var(--sand)", marginBottom: "20px", fontWeight: 400 }}>
                  {t.title}
                </h2>
                <p style={{ fontSize: "14px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meditation Approach */}
      <section style={{ background: "var(--charcoal-mid)", padding: "120px 48px", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }} className="med-layout">
            <div>
              <p className="section-label" style={{ marginBottom: "28px" }}>Meditation Approach</p>
              <h2 className="section-title" style={{ marginBottom: "36px" }}>
                PB&apos;s method — disciplined, <em>rational, accessible.</em>
              </h2>
              <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "24px" }}>
                Paul Brunton&apos;s meditation method does not demand withdrawal from ordinary life. It is designed to be integrated into daily existence — a continual deepening of awareness that accompanies, rather than replaces, one&apos;s responsibilities in the world.
              </p>
              <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                All programs offered through the India chapter remain faithful to the written teachings, without deviation or personal interpretation.
              </p>
            </div>
            <div>
              <p style={{ fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "32px", fontFamily: "var(--font-dm)", fontWeight: 400 }}>
                Core Emphases
              </p>
              {["Relaxed concentration", "Quiet self-inquiry", "Development of the inner witness", "Ethical refinement as integral to the path", "Integration into daily life", "Direct experiential understanding over doctrine"].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", paddingBottom: "20px", marginBottom: "20px", borderBottom: "1px solid rgba(201,168,76,0.08)", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--gold)", opacity: 0.5, flexShrink: 0, marginTop: "2px", fontSize: "12px" }}>—</span>
                  <p style={{ fontSize: "14px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", lineHeight: 1.7 }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs for */}
      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", textAlign: "center" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "24px" }}>Programs Structured For</p>
          <h2 className="section-title" style={{ marginBottom: "60px" }}>
            Students at every stage of <em>the inquiry.</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "rgba(201,168,76,0.1)" }} className="for-grid">
            {["Sincere Beginners", "Yoga Teachers & Facilitators", "Advanced Practitioners", "Academic Study Groups"].map(item => (
              <div key={item} style={{ background: "var(--charcoal)", padding: "48px 32px", textAlign: "center" }}>
                <p style={{ fontFamily: "var(--font-playfair)", fontSize: "18px", color: "var(--sand)", fontWeight: 400 }}>{item}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "52px" }}>
            <Link href="/programs" className="btn-gold">View All Programs</Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .teachings-main { grid-template-columns: 1fr !important; }
          .med-layout { grid-template-columns: 1fr !important; gap: 48px !important; }
          .for-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .for-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
