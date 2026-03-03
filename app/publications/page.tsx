import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { PB_WORKS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Official publications and study materials from Paul Brunton Foundation India.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        label="Publications"
        title="The Written"
        titleItalic="Legacy."
        subtitle="Official books by Paul Brunton are available through channels affiliated with the Paul Brunton Foundation. The India chapter additionally develops study materials and research publications."
      />

      {/* PB Books */}
      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }} className="pub-layout">
          <div>
            <p className="section-label" style={{ marginBottom: "28px" }}>Primary Works</p>
            <h2 className="section-title" style={{ marginBottom: "32px" }}>
              Paul Brunton&apos;s writings — the <em>authoritative source.</em>
            </h2>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "24px" }}>
              All study and programs at Paul Brunton Foundation India are grounded in PB&apos;s original published works. These texts remain the authoritative source — no commentary, interpretation, or secondary material is treated as equivalent to the primary writings.
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
              Official books are available through channels affiliated with the Paul Brunton Foundation. Enquiries about obtaining texts may be directed to us.
            </p>
          </div>
          <div>
            {PB_WORKS.map((w, i) => (
              <div key={i} style={{ padding: "24px 0", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "flex", gap: "20px", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-playfair)", fontSize: "11px", color: "rgba(201,168,76,0.3)", fontStyle: "italic", minWidth: "28px" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontSize: "18px", color: "rgba(242,235,224,0.7)", fontWeight: 400 }}>
                  {w}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* India Chapter Publications */}
      <section style={{ background: "var(--charcoal-mid)", padding: "120px 48px", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <p className="section-label" style={{ marginBottom: "28px" }}>India Chapter Publications</p>
          <h2 className="section-title" style={{ marginBottom: "60px" }}>
            Study materials in <em>development.</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "rgba(201,168,76,0.08)" }} className="pub-types">
            {[
              { title: "Study Guides", desc: "Structured guides supporting systematic reading and reflection on PB's primary texts." },
              { title: "Educational Booklets", desc: "Introductory materials for newcomers to PB's philosophy and meditation methods." },
              { title: "Research Papers", desc: "Academic papers and comparative studies emerging from the India Research Initiative." },
              { title: "Commentary Essays", desc: "Careful, attributed commentary on selected aspects of PB's philosophical system." },
              { title: "Translations", desc: "Selected materials translated into Indian languages, subject to rights and permissions." },
              { title: "Event Records", desc: "Documentation of lectures, dialogues, and academic conversations hosted by the Foundation." },
            ].map(item => (
              <div key={item.title} style={{ background: "var(--charcoal)", padding: "48px 40px" }}>
                <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "20px", color: "var(--sand)", fontWeight: 400, marginBottom: "14px" }}>{item.title}</h3>
                <p style={{ fontSize: "13px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "48px", fontSize: "13px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", lineHeight: 1.7 }}>
            All publications are subject to rights and permissions as required. The Foundation does not publish or distribute materials without appropriate authorization.
          </p>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .pub-layout { grid-template-columns: 1fr !important; gap: 48px !important; }
          .pub-types { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          .pub-types { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
