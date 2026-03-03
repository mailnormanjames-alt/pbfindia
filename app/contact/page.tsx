import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { SITE_EMAIL, SITE_RESEARCH_EMAIL, SITE_PROGRAMS_EMAIL, SITE_PRIVACY_EMAIL, SITE_LOCATION } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Paul Brunton Foundation India — for program inquiries, research partnerships, and general correspondence.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Reach the"
        titleItalic="Foundation."
        subtitle="We welcome correspondence from serious students, scholars, institutions, and those interested in collaborating with the Foundation."
      />

      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }} className="contact-layout">

          {/* Contact info */}
          <div>
            <p className="section-label" style={{ marginBottom: "48px" }}>Contact Information</p>
            {[
              { label: "General Inquiries", value: SITE_EMAIL, href: `mailto:${SITE_EMAIL}` },
              { label: "Research & Academic Partnerships", value: SITE_RESEARCH_EMAIL, href: `mailto:${SITE_RESEARCH_EMAIL}` },
              { label: "Program Inquiries", value: SITE_PROGRAMS_EMAIL, href: `mailto:${SITE_PROGRAMS_EMAIL}` },
              { label: "Privacy Inquiries", value: SITE_PRIVACY_EMAIL, href: `mailto:${SITE_PRIVACY_EMAIL}` },
              { label: "Location", value: `${SITE_LOCATION}\n[Registered address to be updated]`, href: null },
            ].map((item, i) => (
              <div key={i} style={{ padding: "28px 0", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
                <p style={{ fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-dm)", fontWeight: 400, marginBottom: "10px" }}>
                  {item.label}
                </p>
                {item.href ? (
                  <a href={item.href} className="contact-link">
                    {item.value}
                  </a>
                ) : (
                  <p style={{ fontFamily: "var(--font-dm)", fontSize: "15px", color: "rgba(242,235,224,0.7)", fontWeight: 300, whiteSpace: "pre-line" }}>
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Guidelines */}
          <div>
            <p className="section-label" style={{ marginBottom: "48px" }}>Writing to Us</p>
            <div style={{ background: "var(--charcoal-mid)", border: "1px solid rgba(201,168,76,0.12)", padding: "52px 44px", marginBottom: "32px" }}>
              <p style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontSize: "19px", color: "rgba(242,235,224,0.7)", lineHeight: 1.75, marginBottom: "28px" }}>
                We respond to correspondence with care. Please allow adequate time for a considered reply.
              </p>
              <p style={{ fontSize: "13px", lineHeight: "1.85", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "20px" }}>
                For program enquiries, please include your background and what you are seeking from the Foundation.
              </p>
              <p style={{ fontSize: "13px", lineHeight: "1.85", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", marginBottom: "20px" }}>
                For research and academic partnerships, please describe your institutional affiliation and the nature of the proposed collaboration.
              </p>
              <p style={{ fontSize: "13px", lineHeight: "1.85", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>
                The Foundation does not engage with correspondence that is promotional, soliciting in nature, or inconsistent with its institutional purpose.
              </p>
            </div>
            <div style={{ padding: "28px 36px", border: "1px solid rgba(201,168,76,0.1)" }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-dm)", fontWeight: 400, marginBottom: "12px" }}>
                Aligned With
              </p>
              <p style={{ fontSize: "14px", color: "var(--text-dim)", fontFamily: "var(--font-dm)", fontWeight: 300, lineHeight: 1.7 }}>
                Paul Brunton Foundation India operates in alignment with the Paul Brunton Foundation. For matters concerning the global foundation, please visit their official channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr !important; }
        }
        .contact-link {
          font-family: var(--font-dm);
          font-size: 15px;
          color: rgba(242,235,224,0.7);
          text-decoration: none;
          font-weight: 300;
          transition: color 0.3s;
        }
        .contact-link:hover { color: var(--gold); }
      `}</style>
    </>
  );
}
