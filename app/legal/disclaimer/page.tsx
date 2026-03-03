import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Legal Disclaimer",
  description: "Legal disclaimer for Paul Brunton Foundation India.",
};

const SECTIONS = [
  {
    num: "01",
    title: "General Information",
    body: `Paul Brunton Foundation India ("the Foundation") is a non-profit educational organization dedicated to the study, preservation, and dissemination of the teachings of Paul Brunton.\n\nAll information provided on this website is for educational and informational purposes only. Nothing on this website constitutes medical advice, psychological or psychiatric treatment, legal advice, financial advice, religious instruction, or therapeutic services. Users are responsible for how they interpret and apply the information presented.`,
  },
  {
    num: "02",
    title: "No Medical or Psychological Claims",
    body: "The Foundation does not provide medical diagnosis, mental health treatment, or therapy. Meditation and philosophical inquiry practices discussed on this website are educational in nature. Individuals with medical or psychological conditions should consult qualified healthcare professionals before engaging in intensive contemplative practices. Participation in any program is voluntary and undertaken at the participant's own discretion.",
  },
  {
    num: "03",
    title: "Intellectual Property",
    body: `All original content on this website, including text, structure, educational material, logos, and design elements, is the property of Paul Brunton Foundation India unless otherwise stated.\n\nThe name "Paul Brunton" and associated works are subject to copyright and intellectual property protections governed by applicable law and the policies of the Paul Brunton Foundation. No reproduction, distribution, modification, or republication of content is permitted without prior written authorization.`,
  },
  {
    num: "04",
    title: "External Links",
    body: "This website may contain links to third-party websites. The Foundation does not control and is not responsible for the content, policies, or practices of any external websites. Inclusion of a link does not imply endorsement.",
  },
  {
    num: "05",
    title: "No Guarantee of Results",
    body: "Meditation, self-inquiry, and philosophical study are personal disciplines. The Foundation makes no guarantees regarding spiritual realization, psychological outcomes, financial benefit, or life transformation. Individual experience varies.",
  },
  {
    num: "06",
    title: "Limitation of Liability",
    body: "To the maximum extent permitted under Indian law, Paul Brunton Foundation India shall not be liable for any direct, indirect, incidental, consequential, or special damages arising from use of this website, participation in programs, reliance on published materials, or misinterpretation of philosophical teachings. Users agree to assume full responsibility for their participation.",
  },
  {
    num: "07",
    title: "Non-Sectarian Position",
    body: "The Foundation does not promote religious conversion, sectarian ideology, or political doctrine. Its work is philosophical, educational, and contemplative in nature.",
  },
  {
    num: "08",
    title: "Jurisdiction",
    body: "This website is operated from India. Any disputes arising in connection with the use of this website shall be governed by the laws of India. Courts located in Mumbai, Maharashtra, shall have exclusive jurisdiction.",
  },
  {
    num: "09",
    title: "Modification of Disclaimer",
    body: "The Foundation reserves the right to update or modify this Disclaimer at any time without prior notice. Continued use of the website constitutes acceptance of any revisions.",
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Legal"
        titleItalic="Disclaimer."
        subtitle="Effective Date: To Be Inserted · Entity: Paul Brunton Foundation India"
        narrow
      />

      <article style={{ padding: "100px 48px", maxWidth: "860px", margin: "0 auto" }}>
        {SECTIONS.map((s) => (
          <div key={s.num} style={{ marginBottom: "56px", paddingBottom: "56px", borderBottom: "1px solid rgba(201,168,76,0.08)" }}>
            <div style={{ display: "flex", gap: "20px", alignItems: "flex-start", marginBottom: "20px" }}>
              <span style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontSize: "13px", color: "rgba(201,168,76,0.35)", flexShrink: 0, marginTop: "4px" }}>
                {s.num}.
              </span>
              <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "22px", color: "var(--sand)", fontWeight: 400 }}>
                {s.title}
              </h2>
            </div>
            <div style={{ paddingLeft: "36px" }}>
              {s.body.split("\n\n").map((para, i) => (
                <p key={i} style={{ fontSize: "14px", lineHeight: "1.95", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "16px" }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}
      </article>
    </>
  );
}
