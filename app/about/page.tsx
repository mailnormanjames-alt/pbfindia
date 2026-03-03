import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Paul Brunton Foundation India — its vision, mission, and relationship to the global Paul Brunton Foundation.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About the Foundation"
        title="Custodians of a"
        titleItalic="Living Inquiry"
        subtitle="Paul Brunton Foundation India is a non-profit educational body dedicated to preserving the integrity of PB's teachings and facilitating their responsible dissemination in India."
      />

      {/* About PB */}
      <section style={{ padding: "120px 48px", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "80px" }} className="about-layout">
          <div>
            <p className="section-label" style={{ marginBottom: "20px" }}>
              Paul Brunton
            </p>
            <p style={{ fontSize: "13px", color: "var(--text-dim)", fontFamily: "var(--font-dm)", lineHeight: 1.9, fontWeight: 300 }}>
              1898–1981
            </p>
            <div style={{ width: "40px", height: "1px", background: "var(--gold)", opacity: 0.4, margin: "24px 0" }} />
            <p style={{ fontSize: "12px", color: "rgba(242,235,224,0.25)", fontFamily: "var(--font-dm)", lineHeight: 1.8, fontWeight: 300 }}>
              British philosopher, mystic, author
            </p>
          </div>
          <div>
            <h2 className="section-title" style={{ marginBottom: "36px" }}>
              About <em>Paul Brunton</em>
            </h2>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "24px" }}>
              Paul Brunton was among the early 20th-century Western thinkers who approached India&apos;s spiritual traditions with intellectual seriousness and experiential commitment. His works present a structured philosophical path integrating meditation, rational inquiry, ethical development, and direct realization of the Overself.
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "40px" }}>
              His travels across India in the early 1930s brought him into contact with yogis, ascetics, scholars, and mystics. His encounter with Ramana Maharshi at Arunachala proved particularly formative, deeply informing his understanding of self-inquiry and realization.
            </p>

            {/* Works */}
            <div style={{ borderLeft: "2px solid rgba(201,168,76,0.3)", paddingLeft: "28px" }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px", fontFamily: "var(--font-dm)", fontWeight: 400 }}>
                Major Works
              </p>
              {["A Search in Secret India", "The Secret Path", "The Quest of the Overself", "The Hidden Teaching Beyond Yoga", "The Wisdom of the Overself", "The Notebooks of Paul Brunton (16 vols.)"].map(w => (
                <p key={w} style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontSize: "16px", color: "rgba(242,235,224,0.55)", marginBottom: "10px" }}>
                  {w}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div style={{ borderTop: "1px solid rgba(201,168,76,0.08)", margin: "0 48px" }} />

      {/* About Foundation */}
      <section style={{ padding: "120px 48px", background: "var(--charcoal-mid)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }} className="about-layout">
          <div>
            <p className="section-label" style={{ marginBottom: "28px" }}>About the Foundation</p>
            <h2 className="section-title" style={{ marginBottom: "36px" }}>
              A non-profit educational body — not a movement, not a <em>personality cult.</em>
            </h2>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "24px" }}>
              Paul Brunton Foundation India does not promote sectarian doctrine, personality worship, or religious conversion. Its focus remains philosophical inquiry and disciplined meditation practice, rooted entirely in the written corpus of PB&apos;s work.
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
              The Foundation operates in respectful alignment with the work of the Paul Brunton Foundation and maintains the integrity of the original teachings.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {["Preserving the integrity of PB's teachings", "Supporting serious students of meditation and philosophy", "Facilitating responsible dissemination in India", "Encouraging East–West dialogue grounded in authenticity", "Maintaining alignment with the international PB community", "Serving as a responsible custodian of PB's Indian legacy"].map((item, i) => (
              <div key={i} style={{ padding: "28px 0", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "flex", gap: "20px", alignItems: "flex-start" }}>
                <span style={{ color: "var(--gold)", fontFamily: "var(--font-playfair)", fontStyle: "italic", fontSize: "13px", flexShrink: 0, marginTop: "2px", opacity: 0.6 }}>
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <p style={{ fontSize: "14px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", lineHeight: 1.7 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px", background: "rgba(201,168,76,0.08)" }} className="vm-grid">
          {[
            {
              label: "Vision",
              title: "To preserve and transmit Paul Brunton's philosophic teachings in India with clarity, integrity, and intellectual depth.",
              body: "We do not seek expansion for its own sake. We seek depth. The modern spiritual environment is often characterized by speed, simplification, and commercialization. Paul Brunton's writings invite something different."
            },
            {
              label: "Mission",
              title: "Five commitments that define our institutional purpose.",
              body: null,
              items: [
                "Provide structured education in PB meditation and philosophy",
                "Foster research and academic study",
                "Encourage contemplative practice grounded in reason",
                "Maintain alignment with the international PB community",
                "Serve as a responsible custodian of PB's Indian legacy"
              ]
            }
          ].map((block) => (
            <div key={block.label} style={{ background: "var(--charcoal)", padding: "80px 64px" }}>
              <p className="section-label" style={{ marginBottom: "28px" }}>{block.label}</p>
              <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "22px", color: "var(--sand)", fontWeight: 400, lineHeight: 1.5, marginBottom: "28px" }}>
                {block.title}
              </h3>
              {block.body && (
                <p style={{ fontSize: "14px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                  {block.body}
                </p>
              )}
              {block.items && block.items.map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "14px", marginBottom: "14px", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--gold)", fontSize: "10px", marginTop: "5px", flexShrink: 0 }}>—</span>
                  <p style={{ fontSize: "14px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", lineHeight: 1.7 }}>{item}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .about-layout { grid-template-columns: 1fr !important; gap: 48px !important; }
          .vm-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
