interface PageHeroProps {
  label: string;
  title: string;
  titleItalic?: string;
  subtitle?: string;
  narrow?: boolean;
}

export default function PageHero({
  label,
  title,
  titleItalic,
  subtitle,
  narrow = false,
}: PageHeroProps) {
  return (
    <section
      style={{
        background: "var(--charcoal-mid)",
        paddingTop: "160px",
        paddingBottom: "100px",
        paddingLeft: "48px",
        paddingRight: "48px",
        borderBottom: "1px solid rgba(201,168,76,0.1)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background ghost text */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-40px",
          right: "-20px",
          fontFamily: "var(--font-playfair)",
          fontSize: "180px",
          fontStyle: "italic",
          color: "rgba(201,168,76,0.03)",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 1,
          fontWeight: 700,
        }}
      >
        {title}
      </div>

      <div style={{ maxWidth: narrow ? "700px" : "1400px", margin: "0 auto", position: "relative" }}>
        <div className="hero-vert-line" />
        <p className="section-label" style={{ marginBottom: "24px" }}>
          {label}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(36px, 5vw, 72px)",
            fontWeight: 400,
            lineHeight: 1.1,
            color: "var(--sand)",
            marginBottom: subtitle ? "28px" : 0,
          }}
        >
          {title}
          {titleItalic && (
            <>
              {" "}
              <em style={{ fontStyle: "italic", color: "var(--gold-warm)" }}>
                {titleItalic}
              </em>
            </>
          )}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.85,
              color: "var(--text-dim)",
              fontWeight: 300,
              maxWidth: "580px",
              fontFamily: "var(--font-dm)",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
