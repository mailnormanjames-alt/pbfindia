import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Announcement",
  description:
    "Formal announcement of the establishment of Paul Brunton Foundation India.",
};

export default function AnnouncementPage() {
  return (
    <>
      <PageHero
        label="Official Announcement"
        title="Establishment of Paul Brunton"
        titleItalic="Foundation India."
        narrow
      />

      <article style={{ padding: "100px 48px", maxWidth: "860px", margin: "0 auto" }}>

        {/* Tag */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "60px" }}>
          <span style={{ background: "var(--gold)", color: "var(--charcoal)", fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", padding: "6px 16px", fontFamily: "var(--font-dm)", fontWeight: 500 }}>
            Formal Announcement
          </span>
          <span style={{ fontSize: "11px", color: "var(--text-dim)", fontFamily: "var(--font-dm)" }}>2025</span>
        </div>

        {/* Lead */}
        <p style={{ fontFamily: "var(--font-playfair)", fontSize: "22px", lineHeight: "1.75", color: "rgba(242,235,224,0.8)", fontWeight: 400, marginBottom: "48px", fontStyle: "italic" }}>
          Paul Brunton Foundation India formally announces the establishment of its India chapter dedicated to the study, preservation, and dissemination of the teachings of Paul Brunton.
        </p>

        <div style={{ width: "60px", height: "1px", background: "var(--gold)", opacity: 0.4, margin: "0 0 48px" }} />

        {/* Body */}
        {[
          {
            heading: null,
            para: "India occupies a central place in Paul Brunton's philosophical and spiritual journey. His encounters with Indian sages, philosophers, and contemplative traditions profoundly shaped his articulation of the path to realization of the Overself. With this chapter, the Foundation seeks to responsibly honor that historical and intellectual relationship."
          },
          {
            heading: "Historical Context",
            para: "In the early 1930s, Paul Brunton traveled extensively across India documenting living spiritual traditions. His landmark work, A Search in Secret India, introduced global readers to Indian mysticism and contemplative philosophy. Among his most significant encounters was with Ramana Maharshi at Arunachala, whose influence deeply informed Brunton's understanding of self-inquiry and realization."
          },
          {
            heading: null,
            para: "India was not merely a backdrop in his writings — it was a formative environment in which experiential insight matured into structured philosophical teaching."
          },
          {
            heading: "Purpose of the India Chapter",
            para: null,
            list: [
              "Provide structured educational programs grounded in PB's original writings",
              "Facilitate study circles and meditation instruction",
              "Encourage academic research and dialogue",
              "Support archival and documentation initiatives",
              "Serve as a bridge between Indian institutions and the global PB community",
            ]
          },
          {
            heading: "Institutional Commitment",
            para: "Paul Brunton Foundation India is committed to intellectual integrity, non-sectarian philosophy, authentic representation of the original teachings, responsible public engagement, and transparent governance. The Foundation does not promote religious conversion, personality cults, or ideological movements. Its work remains educational and contemplative in nature."
          },
          {
            heading: "A Continuing Dialogue",
            para: "The establishment of Paul Brunton Foundation India marks not a new movement, but a continuation of a philosophical dialogue that began nearly a century ago. The Foundation welcomes serious students, scholars, and contemplative practitioners who wish to explore the depth of Paul Brunton's teachings within their original philosophical context."
          }
        ].map((block, i) => (
          <div key={i} style={{ marginBottom: "48px" }}>
            {block.heading && (
              <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "24px", color: "var(--sand)", fontWeight: 400, marginBottom: "20px" }}>
                {block.heading}
              </h2>
            )}
            {block.para && (
              <p style={{ fontSize: "15px", lineHeight: "1.95", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                {block.para}
              </p>
            )}
            {block.list && (
              <div style={{ borderLeft: "2px solid rgba(201,168,76,0.25)", paddingLeft: "28px" }}>
                {block.list.map((item, j) => (
                  <p key={j} style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "12px" }}>
                    — {item}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}

        <div style={{ width: "60px", height: "1px", background: "var(--gold)", opacity: 0.4, margin: "0 0 48px" }} />

        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/programs" className="btn-gold">View Programs</Link>
          <Link href="/contact" className="btn-ghost-gold">Contact the Foundation</Link>
        </div>
      </article>
    </>
  );
}
