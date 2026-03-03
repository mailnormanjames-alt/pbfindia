import { TICKER_ITEMS } from "@/lib/constants";

export default function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      style={{
        background: "var(--gold)",
        height: "44px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="ticker-inner"
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          willChange: "transform",
        }}
      >
        {doubled.map((item, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                fontFamily: "var(--font-dm)",
                fontSize: "10px",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "var(--charcoal)",
                padding: "0 36px",
                fontWeight: 500,
              }}
            >
              {item}
            </span>
            <span
              style={{
                color: "rgba(26,26,24,0.35)",
                fontSize: "14px",
              }}
            >
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
