import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Paul Brunton Foundation India — a registered non-profit dedicated to educational programs, research, archival preservation, and retreats.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        label="Support the Work"
        title="Sustaining a"
        titleItalic="philosophical mission."
        subtitle="Paul Brunton Foundation India is a registered non-profit entity under Indian law. Your support enables educational programs, research, archival preservation, and retreat development."
      />

      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }} className="donate-layout">
          <div>
            <p className="section-label" style={{ marginBottom: "28px" }}>Where Donations Go</p>
            <h2 className="section-title" style={{ marginBottom: "40px" }}>
              Every contribution supports the <em>integrity of the work.</em>
            </h2>
            {[
              { title: "Educational Programs", body: "Funding study circles, introductory courses, and meditation instruction — keeping education accessible." },
              { title: "Research Initiatives", body: "Supporting the India Research Initiative, archival documentation, and scholarly publications." },
              { title: "Archival Preservation", body: "Preserving materials and documentation connected to PB's Indian journey and philosophical legacy." },
              { title: "Retreat Development", body: "Developing infrastructure for silent retreats and intensive contemplative programs." },
              { title: "Scholarship Support", body: "Enabling serious students without financial means to participate in programs and retreats." },
            ].map((item, i) => (
              <div key={i} style={{ padding: "28px 0", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
                <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "18px", color: "var(--sand)", fontWeight: 400, marginBottom: "10px" }}>{item.title}</h3>
                <p style={{ fontSize: "13px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>{item.body}</p>
              </div>
            ))}
          </div>

          <div>
            <div style={{ background: "var(--charcoal-mid)", border: "1px solid rgba(201,168,76,0.2)", padding: "60px 52px" }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-dm)", fontWeight: 400, marginBottom: "20px" }}>
                Make a Donation
              </p>
              <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "26px", color: "var(--sand)", fontWeight: 400, lineHeight: 1.3, marginBottom: "20px" }}>
                Support the work of the Foundation
              </h3>
              <p style={{ fontSize: "14px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "36px" }}>
                Donation methods and compliance details including 12A, 80G, CSR, and FCRA (where applicable) will be provided transparently upon registration. Please contact us for current donation options.
              </p>
              <Link
                href="mailto:info@pbfindia.org?subject=Donation Enquiry"
                className="btn-gold"
                style={{ display: "inline-block", width: "100%", textAlign: "center" }}
              >
                Donate / Enquire
              </Link>
              <p style={{ fontSize: "11px", color: "rgba(242,235,224,0.25)", fontFamily: "var(--font-dm)", marginTop: "20px", lineHeight: 1.7, textAlign: "center" }}>
                Paul Brunton Foundation India is a registered non-profit under Indian law. Compliance details provided on request.
              </p>
            </div>

            <div style={{ marginTop: "32px", padding: "32px 40px", border: "1px solid rgba(201,168,76,0.1)" }}>
              <p style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-dm)", fontWeight: 400, marginBottom: "12px" }}>
                Compliance Information
              </p>
              <p style={{ fontSize: "13px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                12A, 80G, CSR, and FCRA compliance details will be provided transparently as registrations are completed. All donations are acknowledged with appropriate documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .donate-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
