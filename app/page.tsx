import type { Metadata } from "next";
import Link from "next/link";
import Ticker from "@/components/sections/Ticker";
import { TEACHINGS, PROGRAMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Paul Brunton Foundation India",
  description:
    "A non-profit educational foundation dedicated to the study, preservation, and dissemination of the teachings of Paul Brunton in India.",
};

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "100vh",
          background: "var(--charcoal)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
          padding: "140px 48px 80px",
        }}
      >
        {/* Ambient glow */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "10%",
            right: "15%",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        {/* Ghost watermark */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(140px, 20vw, 280px)",
            fontStyle: "italic",
            color: "rgba(201,168,76,0.025)",
            pointerEvents: "none",
            userSelect: "none",
            whiteSpace: "nowrap",
            fontWeight: 700,
          }}
        >
          Overself
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", position: "relative" }}>
          <div className="hero-vert-line" />

          <p
            style={{
              fontFamily: "var(--font-dm)",
              fontSize: "10px",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "var(--gold)",
              fontWeight: 400,
              marginBottom: "40px",
            }}
          >
            Non-Profit · Educational Foundation · India Chapter · Est. 2025
          </p>

          <h1
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(52px, 9vw, 120px)",
              fontWeight: 400,
              lineHeight: "0.95",
              color: "var(--sand)",
              marginBottom: "8px",
            }}
          >
            Paul Brunton
          </h1>
          <h1
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(52px, 9vw, 120px)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: "0.95",
              color: "var(--gold)",
              marginBottom: "8px",
            }}
          >
            Foundation
          </h1>
          <h1
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(28px, 4.5vw, 60px)",
              fontWeight: 400,
              lineHeight: "0.95",
              color: "rgba(242,235,224,0.25)",
              marginBottom: "0",
            }}
          >
            India
          </h1>

          {/* Bottom bar */}
          <div
            style={{
              borderTop: "1px solid rgba(201,168,76,0.15)",
              marginTop: "60px",
              paddingTop: "48px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "40px",
              flexWrap: "wrap",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                lineHeight: "1.85",
                color: "var(--text-dim)",
                maxWidth: "440px",
                fontWeight: 300,
                fontFamily: "var(--font-dm)",
                letterSpacing: "0.02em",
              }}
            >
              A non-profit educational foundation dedicated to the study,
              preservation, and dissemination of the teachings of Paul Brunton
              in India — the land that profoundly shaped his spiritual journey.
            </p>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "16px" }}>
              <Link href="/about" className="btn-gold">
                About the Foundation
              </Link>
              <Link href="/programs" className="btn-text-arrow">
                Programs & Study
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <Ticker />

      {/* ── ABOUT INTRO ── */}
      <section
        style={{
          padding: "140px 48px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "100px",
          alignItems: "center",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
        className="about-grid"
      >
        <div>
          <p className="section-label" style={{ marginBottom: "28px" }}>
            Paul Brunton
          </p>
          <h2 className="section-title" style={{ marginBottom: "28px" }}>
            A philosopher who approached India&apos;s traditions with{" "}
            <em>intellectual seriousness</em> and experiential commitment.
          </h2>
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.9",
              color: "var(--text-dim)",
              fontWeight: 300,
              marginBottom: "20px",
              fontFamily: "var(--font-dm)",
            }}
          >
            Paul Brunton (1898–1981) was among the early 20th-century Western
            thinkers who engaged India&apos;s contemplative traditions with
            genuine depth. His encounters with sages — most notably Ramana
            Maharshi at Arunachala — profoundly shaped a structured
            philosophical path integrating meditation, rational inquiry, ethical
            development, and direct realization of the Overself.
          </p>
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.9",
              color: "var(--text-dim)",
              fontWeight: 300,
              fontFamily: "var(--font-dm)",
            }}
          >
            His approach remains non-sectarian, philosophical, and experiential
            — as relevant today as when his works first appeared.
          </p>
          <div
            style={{
              borderLeft: "2px solid rgba(201,168,76,0.3)",
              paddingLeft: "24px",
              marginTop: "36px",
            }}
          >
            <p
              style={{
                fontSize: "9px",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "14px",
                fontFamily: "var(--font-dm)",
                fontWeight: 400,
              }}
            >
              Major Works
            </p>
            {[
              "A Search in Secret India",
              "The Secret Path",
              "The Quest of the Overself",
              "The Hidden Teaching Beyond Yoga",
            ].map((w) => (
              <p
                key={w}
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontStyle: "italic",
                  fontSize: "15px",
                  color: "rgba(242,235,224,0.55)",
                  marginBottom: "8px",
                }}
              >
                {w}
              </p>
            ))}
          </div>
          <Link href="/about" className="btn-text-arrow" style={{ marginTop: "36px", display: "inline-flex" }}>
            Read More
          </Link>
        </div>

        {/* Quote card */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              width: "80px",
              height: "80px",
              borderTop: "2px solid var(--gold)",
              borderRight: "2px solid var(--gold)",
              opacity: 0.25,
            }}
          />
          <div
            style={{
              background: "var(--charcoal-light)",
              border: "1px solid rgba(201,168,76,0.12)",
              padding: "52px",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "72px",
                color: "rgba(201,168,76,0.12)",
                lineHeight: "0.8",
                marginBottom: "20px",
              }}
            >
              &ldquo;
            </div>
            <p
              style={{
                fontFamily: "var(--font-playfair)",
                fontStyle: "italic",
                fontSize: "19px",
                lineHeight: "1.75",
                color: "rgba(242,235,224,0.7)",
                fontWeight: 400,
              }}
            >
              India was not merely a backdrop in his writings — it was a
              formative environment in which experiential insight matured into
              structured philosophical teaching.
            </p>
            <p
              style={{
                marginTop: "32px",
                fontSize: "9px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "var(--gold)",
                fontFamily: "var(--font-dm)",
                fontWeight: 400,
              }}
            >
              — India Chapter Announcement
            </p>
          </div>
        </div>
      </section>

      {/* ── TEACHINGS ── */}
      <section
        style={{
          background: "var(--charcoal-mid)",
          padding: "140px 48px",
          borderTop: "1px solid rgba(201,168,76,0.08)",
          borderBottom: "1px solid rgba(201,168,76,0.08)",
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "80px",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <p className="section-label">The Philosophic System</p>
            <h2 className="section-title" style={{ maxWidth: "500px", textAlign: "right" }}>
              A coherent path integrating meditation, inquiry, and{" "}
              <em>realization.</em>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              border: "1px solid rgba(201,168,76,0.1)",
            }}
            className="teachings-grid"
          >
            {TEACHINGS.map((t, i) => (
              <div
                key={t.title}
                style={{
                  padding: "52px 48px",
                  borderBottom:
                    i < TEACHINGS.length - 2
                      ? "1px solid rgba(201,168,76,0.1)"
                      : "none",
                  borderRight:
                    i % 2 === 0 ? "1px solid rgba(201,168,76,0.1)" : "none",
                  transition: "background 0.4s",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                }}
                className="teaching-card"
              >
                <p
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "11px",
                    color: "rgba(201,168,76,0.35)",
                    letterSpacing: "0.2em",
                    marginBottom: "20px",
                    fontStyle: "italic",
                  }}
                >
                  {t.roman}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "22px",
                    color: "var(--sand)",
                    marginBottom: "14px",
                    fontWeight: 400,
                  }}
                >
                  {t.title}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: "1.85",
                    color: "var(--text-dim)",
                    fontWeight: 300,
                    fontFamily: "var(--font-dm)",
                  }}
                >
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "52px" }}>
            <Link href="/teachings" className="btn-ghost-gold">
              Explore the Teachings
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section style={{ padding: "140px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <p className="section-label" style={{ marginBottom: "20px" }}>
            Programs & Study
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "64px",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <h2 className="section-title">
              Structured pathways for <em>serious students.</em>
            </h2>
            <Link href="/programs" className="btn-text-arrow">
              All Programs
            </Link>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              border: "1px solid rgba(201,168,76,0.15)",
            }}
            className="programs-grid"
          >
            {PROGRAMS.map((p, i) => (
              <div
                key={p.title}
                className="card-hover-border"
                style={{
                  padding: "48px 32px",
                  borderRight:
                    i < PROGRAMS.length - 1
                      ? "1px solid rgba(201,168,76,0.15)"
                      : "none",
                  transition: "background 0.4s",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "44px",
                    color: "rgba(201,168,76,0.15)",
                    fontStyle: "italic",
                    marginBottom: "24px",
                    lineHeight: 1,
                  }}
                >
                  {p.roman}
                </div>
                <p
                  style={{
                    fontSize: "8px",
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: "12px",
                    fontFamily: "var(--font-dm)",
                    fontWeight: 400,
                  }}
                >
                  {p.tag}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "17px",
                    color: "var(--sand)",
                    marginBottom: "14px",
                    fontWeight: 400,
                    lineHeight: 1.3,
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontSize: "12px",
                    lineHeight: "1.8",
                    color: "var(--text-dim)",
                    fontWeight: 300,
                    fontFamily: "var(--font-dm)",
                  }}
                >
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ANNOUNCEMENT CTA ── */}
      <section style={{ padding: "0 48px 120px" }}>
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            background: "var(--charcoal-light)",
            border: "1px solid rgba(201,168,76,0.25)",
            padding: "80px",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            gap: "80px",
            position: "relative",
            overflow: "hidden",
          }}
          className="announcement-card"
        >
          <div
            aria-hidden
            style={{
              position: "absolute",
              right: "-30px",
              top: "50%",
              transform: "translateY(-50%)",
              fontFamily: "var(--font-playfair)",
              fontSize: "160px",
              fontStyle: "italic",
              color: "rgba(201,168,76,0.03)",
              pointerEvents: "none",
              fontWeight: 700,
            }}
          >
            INDIA
          </div>
          <div style={{ position: "relative" }}>
            <span
              style={{
                display: "inline-block",
                background: "var(--gold)",
                color: "var(--charcoal)",
                fontSize: "9px",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                padding: "6px 16px",
                marginBottom: "24px",
                fontFamily: "var(--font-dm)",
                fontWeight: 500,
              }}
            >
              Official Announcement
            </span>
            <h2
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(26px, 3vw, 40px)",
                color: "var(--sand)",
                fontWeight: 400,
                lineHeight: 1.25,
                marginBottom: "16px",
              }}
            >
              India Chapter Now Established
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-dim)",
                fontWeight: 300,
                lineHeight: 1.7,
                maxWidth: "520px",
                fontFamily: "var(--font-dm)",
              }}
            >
              Not a new movement, but a continuation of a philosophical dialogue
              that began nearly a century ago.
            </p>
          </div>
          <Link href="/announcement" className="btn-ghost-gold" style={{ whiteSpace: "nowrap" }}>
            Read the Announcement
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 1100px) {
          .programs-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          .teachings-grid { grid-template-columns: 1fr !important; }
          .programs-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .announcement-card { grid-template-columns: 1fr !important; gap: 40px !important; padding: 48px !important; }
        }
        @media (max-width: 580px) {
          .programs-grid { grid-template-columns: 1fr !important; }
        }
        .teaching-card:hover { background: rgba(201,168,76,0.04); }
      `}</style>
    </>
  );
}
