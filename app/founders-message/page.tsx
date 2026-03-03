import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Founder's Message",
  description:
    "A message from the founder of Paul Brunton Foundation India on the purpose, philosophy, and approach of the India chapter.",
};

export default function FoundersMessagePage() {
  return (
    <>
      <PageHero
        label="Founder's Message"
        title="A word on"
        titleItalic="purpose and intention."
        narrow
      />

      <article style={{ padding: "100px 48px", maxWidth: "820px", margin: "0 auto" }}>
        <div style={{ width: "60px", height: "1px", background: "var(--gold)", opacity: 0.4, marginBottom: "60px" }} />

        {[
          "When Paul Brunton first arrived in India in the early twentieth century, he did not come as a missionary, nor as a critic, nor as a romantic enthusiast. He came as a serious inquirer.",
          "India profoundly shaped his philosophical development. His encounters with sages — most notably Ramana Maharshi — influenced the articulation of a structured path integrating meditation, rational inquiry, ethical refinement, and realization of the Overself.",
          "The establishment of Paul Brunton Foundation India arises from a recognition that the intellectual and contemplative dialogue between India and Paul Brunton's philosophy remains unfinished.",
          "This Foundation has not been created to introduce novelty. It exists to preserve authenticity.",
        ].map((para, i) => (
          <p key={i} style={{ fontFamily: i === 3 ? "var(--font-playfair)" : "var(--font-dm)", fontStyle: i === 3 ? "italic" : "normal", fontSize: i === 3 ? "20px" : "15px", lineHeight: "1.95", color: i === 3 ? "rgba(242,235,224,0.8)" : "var(--text-dim)", fontWeight: 300, marginBottom: "32px" }}>
            {para}
          </p>
        ))}

        {/* Purpose list */}
        <div style={{ border: "1px solid rgba(201,168,76,0.15)", padding: "48px", marginBottom: "48px" }}>
          <p style={{ fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-dm)", fontWeight: 400, marginBottom: "28px" }}>
            Its Purpose Is
          </p>
          {[
            "To present Paul Brunton's teachings in their original philosophical clarity",
            "To encourage disciplined meditation grounded in reason",
            "To support serious students rather than casual interest",
            "To foster research and thoughtful engagement",
            "To maintain alignment with the international work of the Paul Brunton Foundation",
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: "16px", paddingBottom: "16px", marginBottom: "16px", borderBottom: i < 4 ? "1px solid rgba(201,168,76,0.08)" : "none" }}>
              <span style={{ color: "var(--gold)", opacity: 0.4, flexShrink: 0, fontSize: "12px", marginTop: "2px" }}>—</span>
              <p style={{ fontSize: "14px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>{item}</p>
            </div>
          ))}
        </div>

        {[
          "The modern spiritual environment is often characterized by speed, simplification, and commercialization. Paul Brunton's writings invite something different: intellectual honesty, inner stillness, and long-term dedication to self-understanding.",
          "This Foundation does not seek expansion for its own sake. It seeks depth.",
          "It does not promote sectarianism, personality devotion, or ideology. It stands for philosophical inquiry, contemplative discipline, and responsible transmission.",
          "India's role in Paul Brunton's journey was formative. It is appropriate that the study of his work in India be conducted with the same seriousness and integrity that he himself demonstrated.",
          "Those who approach this work are encouraged to do so with patience, sincerity, and independent thinking.",
          "The inquiry remains open.",
        ].map((para, i) => (
          <p key={i} style={{
            fontFamily: i === 1 || i === 5 ? "var(--font-playfair)" : "var(--font-dm)",
            fontStyle: i === 1 || i === 5 ? "italic" : "normal",
            fontSize: i === 1 || i === 5 ? "20px" : "15px",
            lineHeight: "1.95",
            color: i === 1 || i === 5 ? "rgba(242,235,224,0.8)" : "var(--text-dim)",
            fontWeight: 300,
            marginBottom: "32px"
          }}>
            {para}
          </p>
        ))}

        <div style={{ width: "60px", height: "1px", background: "var(--gold)", opacity: 0.4, margin: "60px 0 40px" }} />

        <p style={{ fontFamily: "var(--font-dm)", fontSize: "12px", letterSpacing: "0.12em", color: "rgba(201,168,76,0.6)", fontWeight: 400 }}>
          — Founder<br />
          Paul Brunton Foundation India
        </p>
      </article>
    </>
  );
}
