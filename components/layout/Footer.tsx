"use client";
import Link from "next/link";
import {
  SITE_NAME,
  SITE_EMAIL,
  SITE_RESEARCH_EMAIL,
  SITE_LOCATION,
  FOOTER_FOUNDATION,
  FOOTER_ENGAGE,
  FOOTER_LEGAL,
} from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  const colStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
  };

  const colTitleStyle: React.CSSProperties = {
    fontFamily: "var(--font-dm)",
    fontSize: "9px",
    letterSpacing: "0.3em",
    textTransform: "uppercase",
    color: "var(--gold)",
    fontWeight: 400,
    marginBottom: "22px",
  };

  const linkStyle: React.CSSProperties = {
    color: "rgba(242,235,224,0.35)",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: 300,
    marginBottom: "10px",
    transition: "color 0.3s",
    fontFamily: "var(--font-dm)",
  };

  return (
    <footer
      style={{
        background: "#111110",
        padding: "100px 48px 48px",
        borderTop: "1px solid rgba(201,168,76,0.08)",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Top Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "60px",
            paddingBottom: "80px",
            borderBottom: "1px solid rgba(201,168,76,0.1)",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  border: "1px solid var(--gold)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-playfair)",
                  fontSize: "16px",
                  color: "var(--gold)",
                  fontStyle: "italic",
                  flexShrink: 0,
                }}
              >
                P
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "16px",
                    color: "var(--sand)",
                    fontWeight: 400,
                    lineHeight: 1.3,
                  }}
                >
                  Paul Brunton Foundation
                </div>
                <div
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    fontWeight: 400,
                  }}
                >
                  India Chapter
                </div>
              </div>
            </div>
            <p
              style={{
                fontSize: "12px",
                lineHeight: 1.9,
                color: "rgba(242,235,224,0.3)",
                fontWeight: 300,
                maxWidth: "300px",
                fontFamily: "var(--font-dm)",
                marginBottom: "24px",
              }}
            >
              A non-profit educational foundation dedicated to the study,
              preservation, and dissemination of the teachings of Paul Brunton
              in India.
            </p>
            <div style={{ fontSize: "12px", color: "rgba(242,235,224,0.25)", fontFamily: "var(--font-dm)" }}>
              <div>{SITE_LOCATION}</div>
              <div style={{ marginTop: "4px" }}>{SITE_EMAIL}</div>
            </div>
          </div>

          {/* Foundation */}
          <div style={colStyle}>
            <p style={colTitleStyle}>Foundation</p>
            {FOOTER_FOUNDATION.map((l) => (
              <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>
            ))}
          </div>

          {/* Engage */}
          <div style={colStyle}>
            <p style={colTitleStyle}>Engage</p>
            {FOOTER_ENGAGE.map((l) => (
              <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>
            ))}
          </div>

          {/* Legal */}
          <div style={colStyle}>
            <p style={colTitleStyle}>Legal & Contact</p>
            {FOOTER_LEGAL.map((l) => (
              <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>
            ))}
            <a href={`mailto:${SITE_RESEARCH_EMAIL}`} className="footer-link" style={{ marginTop: "8px" }}>
              {SITE_RESEARCH_EMAIL}
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            paddingTop: "32px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "11px",
            color: "rgba(242,235,224,0.18)",
            fontFamily: "var(--font-dm)",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span>© {year} {SITE_NAME}. All rights reserved.</span>
          <span>Aligned with the Paul Brunton Foundation</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 540px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
