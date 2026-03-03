import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Paul Brunton Foundation India.",
};

const SECTIONS = [
  {
    num: "01",
    title: "Information We Collect",
    body: null,
    subsections: [
      { subtitle: "Personal Information", items: ["Name", "Email address", "Phone number", "Postal address", "Organization affiliation (if applicable)", "Donation details (excluding sensitive financial data)"] },
      { subtitle: "Program-Related Information", items: ["Registration details", "Attendance records", "Communication preferences"] },
      { subtitle: "Technical Information", items: ["IP address", "Browser type", "Device information", "Website usage analytics"] },
    ],
  },
  {
    num: "02",
    title: "How We Use Information",
    body: "We use personal information for the following purposes: responding to inquiries, administering study programs and events, sending newsletters or updates (if opted in), processing donations, maintaining internal records, complying with legal obligations, and improving website functionality.\n\nWe do not sell, rent, or trade personal information to third parties.",
  },
  {
    num: "03",
    title: "Legal Basis for Processing",
    body: "Where applicable, we process personal data on the basis of user consent, legitimate educational and administrative interests, and legal compliance under Indian law.",
  },
  {
    num: "04",
    title: "Data Storage and Security",
    body: "We implement reasonable administrative, technical, and organizational safeguards to protect personal information against unauthorized access, disclosure, alteration, and destruction. While we take appropriate measures, no internet transmission or electronic storage system can be guaranteed 100% secure.",
  },
  {
    num: "05",
    title: "Sharing of Information",
    body: "We may share limited personal information only with service providers assisting in website hosting, payment processing, or email distribution; when required by law or legal process; or with the Paul Brunton Foundation where necessary for coordination of educational or archival matters. All third-party service providers are required to maintain confidentiality.",
  },
  {
    num: "06",
    title: "Donations and Financial Data",
    body: "Payment transactions may be processed through secure third-party payment gateways. The Foundation does not store complete credit/debit card numbers or sensitive banking details on its servers.",
  },
  {
    num: "07",
    title: "Cookies and Analytics",
    body: "Our website may use cookies and analytics tools to improve user experience, analyze traffic patterns, and optimize website performance. Users may disable cookies through browser settings, though certain features may be affected.",
  },
  {
    num: "08",
    title: "Your Rights",
    body: "Subject to applicable law, users may request access to their personal information, request correction of inaccurate data, request deletion where legally permissible, and withdraw consent for communications.\n\nRequests may be submitted to: privacy@pbfindia.org",
  },
  {
    num: "09",
    title: "Data Retention",
    body: "We retain personal information only for as long as necessary to fulfill educational and administrative purposes, comply with statutory obligations, and maintain financial and regulatory records.",
  },
  {
    num: "10",
    title: "Children's Privacy",
    body: "This website and its programs are not directed toward children under 18 years of age. We do not knowingly collect personal information from minors without parental or guardian consent.",
  },
  {
    num: "11",
    title: "International Data Transfers",
    body: "If personal data is shared with affiliated entities outside India, including the Paul Brunton Foundation, appropriate safeguards will be implemented in accordance with applicable data protection standards.",
  },
  {
    num: "12",
    title: "Policy Updates",
    body: "We reserve the right to update this Privacy Policy periodically. Revisions will be reflected by updating the Effective Date.",
  },
  {
    num: "13",
    title: "Contact Information",
    body: "For privacy-related inquiries:\nPaul Brunton Foundation India\nMumbai, Maharashtra, India\nEmail: privacy@pbfindia.org",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Privacy"
        titleItalic="Policy."
        subtitle="Effective Date: To Be Inserted · Entity: Paul Brunton Foundation India"
        narrow
      />

      <article style={{ padding: "100px 48px", maxWidth: "860px", margin: "0 auto" }}>
        <p style={{ fontSize: "15px", lineHeight: "1.9", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "60px" }}>
          Paul Brunton Foundation India ("the Foundation", "we", "our", "us") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and safeguard personal data when you visit our website or participate in our programs.
        </p>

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
              {s.body && s.body.split("\n\n").map((para, i) => (
                <p key={i} style={{ fontSize: "14px", lineHeight: "1.95", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "16px", whiteSpace: "pre-line" }}>
                  {para}
                </p>
              ))}
              {s.subsections && s.subsections.map((sub, j) => (
                <div key={j} style={{ marginBottom: "28px" }}>
                  <p style={{ fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-dm)", fontWeight: 400, marginBottom: "14px" }}>
                    {sub.subtitle}
                  </p>
                  {sub.items.map((item, k) => (
                    <div key={k} style={{ display: "flex", gap: "14px", marginBottom: "8px" }}>
                      <span style={{ color: "var(--gold)", opacity: 0.4, flexShrink: 0, fontSize: "11px" }}>—</span>
                      <p style={{ fontSize: "13px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>{item}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </article>
    </>
  );
}
