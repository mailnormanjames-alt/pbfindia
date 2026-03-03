import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { PROGRAMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Study programs, meditation training, study circles, retreats, and academic collaborations offered by Paul Brunton Foundation India.",
};

const PROGRAM_DETAILS = [
  {
    roman: "I",
    tag: "Foundation",
    title: "Introductory Study Programs",
    desc: "Structured courses introducing the foundations of PB philosophy and meditation practice for sincere beginners.",
    details: [
      "Systematic introduction to PB's philosophic framework",
      "Foundational meditation instruction",
      "Guided reading of selected PB texts",
      "Study questions and reflective exercises",
      "Suitable for those with no prior exposure to PB's work",
    ],
    audience: "Beginners · Curious Students · General Public",
  },
  {
    roman: "II",
    tag: "Training",
    title: "Meditation Teacher Training",
    desc: "Professional certification pathway (Level 1–3) for yoga teachers and meditation facilitators seeking depth.",
    details: [
      "Three-level structured certification pathway",
      "Grounded entirely in PB's written teachings",
      "Suitable for existing yoga and meditation teachers",
      "Philosophical depth alongside practical methodology",
      "Supervised teaching practice and assessment",
    ],
    audience: "Yoga Teachers · Meditation Facilitators · Wellness Professionals",
  },
  {
    roman: "III",
    tag: "Inquiry",
    title: "Study Circles & Reading Groups",
    desc: "Text-based exploration of PB's writings in small groups, conducted with philosophical rigor and respectful dialogue.",
    details: [
      "Small group format for depth of engagement",
      "Systematic study of PB's primary texts",
      "Philosophical discussion and shared inquiry",
      "Respect for diverse interpretive perspectives",
      "Online and in-person formats available",
    ],
    audience: "Existing Students · Reading Groups · Philosophy Enthusiasts",
  },
  {
    roman: "IV",
    tag: "Practice",
    title: "Silent Retreats",
    desc: "Guided retreats emphasizing introspection, meditation, self-observation, and Overself practice.",
    details: [
      "Structured periods of silence and meditation",
      "Guided instruction in PB's meditation methods",
      "Contemplative reading and reflective writing",
      "Individual guidance where appropriate",
      "Held in suitable retreat environments",
    ],
    audience: "Intermediate & Advanced Practitioners · Retreat Participants",
  },
  {
    roman: "V",
    tag: "Scholarship",
    title: "Academic Collaborations",
    desc: "Partnerships with philosophy departments, Indology scholars, and contemplative research centers.",
    details: [
      "Collaboration with university philosophy departments",
      "Partnerships with Indology researchers",
      "Support for comparative philosophical studies",
      "Facilitation of scholarly publications",
      "Archival research support and documentation",
    ],
    audience: "Researchers · Academics · Indology Scholars · Archivists",
  },
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        label="Programs & Study"
        title="Structured pathways for"
        titleItalic="serious students."
        subtitle="All programs offered by Paul Brunton Foundation India remain faithful to the written teachings, without deviation, personal interpretation, or commercial incentive."
      />

      {/* Programs List */}
      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2px" }}>
          {PROGRAM_DETAILS.map((p, i) => (
            <div
              key={p.title}
              style={{
                background: "var(--charcoal-mid)",
                border: "1px solid rgba(201,168,76,0.1)",
                padding: "64px 60px",
                display: "grid",
                gridTemplateColumns: "80px 1fr 1fr",
                gap: "60px",
                alignItems: "start",
              }}
              className="prog-item"
            >
              <div>
                <div style={{ fontFamily: "var(--font-playfair)", fontSize: "52px", color: "rgba(201,168,76,0.2)", fontStyle: "italic", lineHeight: 1 }}>
                  {p.roman}
                </div>
                <div style={{ fontSize: "8px", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginTop: "12px", fontFamily: "var(--font-dm)", fontWeight: 400 }}>
                  {p.tag}
                </div>
              </div>
              <div>
                <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "26px", color: "var(--sand)", fontWeight: 400, marginBottom: "16px" }}>
                  {p.title}
                </h2>
                <p style={{ fontSize: "14px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "20px" }}>
                  {p.desc}
                </p>
                <p style={{ fontSize: "10px", letterSpacing: "0.15em", color: "rgba(201,168,76,0.5)", fontFamily: "var(--font-dm)", fontWeight: 400 }}>
                  {p.audience}
                </p>
              </div>
              <div>
                {p.details.map((d, j) => (
                  <div key={j} style={{ display: "flex", gap: "14px", paddingBottom: "14px", marginBottom: "14px", borderBottom: j < p.details.length - 1 ? "1px solid rgba(201,168,76,0.07)" : "none" }}>
                    <span style={{ color: "var(--gold)", opacity: 0.4, flexShrink: 0, fontSize: "11px", marginTop: "3px" }}>—</span>
                    <p style={{ fontSize: "13px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", lineHeight: 1.7 }}>{d}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquire */}
      <section style={{ background: "var(--charcoal-mid)", padding: "100px 48px", borderTop: "1px solid rgba(201,168,76,0.08)", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "24px" }}>Enquiries</p>
          <h2 className="section-title" style={{ marginBottom: "24px", textAlign: "center" }}>
            Interested in a <em>program?</em>
          </h2>
          <p style={{ fontSize: "14px", lineHeight: "1.85", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "40px" }}>
            Reach out to us for program schedules, registration details, and to discuss which pathway is most appropriate for your stage of study.
          </p>
          <Link href="/contact" className="btn-gold">Contact the Foundation</Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .prog-item { grid-template-columns: 1fr !important; gap: 32px !important; padding: 48px 32px !important; }
        }
      `}</style>
    </>
  );
}
