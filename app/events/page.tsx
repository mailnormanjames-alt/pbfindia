import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming and past events — lectures, meditation workshops, reading seminars, academic dialogues, and retreat gatherings.",
};

const UPCOMING = [
  { type: "Meditation Workshop", title: "Introduction to PB Meditation", date: "To Be Announced", location: "Mumbai", status: "upcoming" },
  { type: "Public Lecture", title: "Paul Brunton and India: A Philosophical Legacy", date: "To Be Announced", location: "Mumbai / Online", status: "upcoming" },
  { type: "Study Circle", title: "Reading A Search in Secret India", date: "To Be Announced", location: "Online", status: "upcoming" },
  { type: "Academic Dialogue", title: "Overself & Advaita: A Comparative Study", date: "To Be Announced", location: "To Be Confirmed", status: "upcoming" },
  { type: "Silent Retreat", title: "Introductory Retreat in PB Methods", date: "To Be Announced", location: "To Be Confirmed", status: "upcoming" },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        label="Events"
        title="Programs, Lectures,"
        titleItalic="& Gatherings."
        subtitle="All events are grounded in the written teachings of Paul Brunton and conducted in a spirit of philosophical seriousness and contemplative inquiry."
      />

      {/* Upcoming */}
      <section style={{ padding: "120px 48px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <p className="section-label" style={{ marginBottom: "52px" }}>Upcoming Events</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {UPCOMING.map((e, i) => (
              <div
                key={i}
                style={{
                  background: "var(--charcoal-mid)",
                  border: "1px solid rgba(201,168,76,0.1)",
                  padding: "40px 52px",
                  display: "grid",
                  gridTemplateColumns: "1fr 2fr 1fr auto",
                  alignItems: "center",
                  gap: "40px",
                  transition: "border-color 0.3s",
                }}
                className="event-row"
              >
                <div>
                  <p style={{ fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-dm)", fontWeight: 400, marginBottom: "8px" }}>
                    {e.type}
                  </p>
                  <p style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-dm)", fontWeight: 300 }}>
                    {e.date}
                  </p>
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "20px", color: "var(--sand)", fontWeight: 400 }}>
                  {e.title}
                </h3>
                <p style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-dm)", fontWeight: 300 }}>
                  {e.location}
                </p>
                <span style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(201,168,76,0.5)", fontFamily: "var(--font-dm)", border: "1px solid rgba(201,168,76,0.2)", padding: "6px 14px", whiteSpace: "nowrap", fontWeight: 400 }}>
                  Upcoming
                </span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "48px", fontSize: "13px", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)", lineHeight: 1.7 }}>
            Events are added as they are confirmed. To be notified of upcoming programs, please write to{" "}
            <a href="mailto:programs@pbfindia.org" style={{ color: "var(--gold)", textDecoration: "none" }}>programs@pbfindia.org</a>.
          </p>
        </div>
      </section>

      {/* Event Types */}
      <section style={{ background: "var(--charcoal-mid)", padding: "120px 48px", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <p className="section-label" style={{ marginBottom: "52px" }}>Types of Events</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "rgba(201,168,76,0.08)" }} className="event-types">
            {[
              { title: "Public Lectures", desc: "Open lectures on PB's philosophy, Indian spiritual traditions, and contemplative inquiry, accessible to general audiences." },
              { title: "Meditation Workshops", desc: "Introductory and advanced meditation sessions grounded in PB's methods, with practical instruction." },
              { title: "Reading Seminars", desc: "Structured group study of PB's primary texts, with guided commentary and philosophical discussion." },
              { title: "Academic Dialogues", desc: "Scholarly conversations between researchers, philosophers, and contemplatives on topics connected to PB's work." },
              { title: "Retreat Gatherings", desc: "Longer-format retreats offering sustained periods of silence, meditation, and reflective study." },
              { title: "International Webinars", desc: "Online programs enabling participation from across India and the global PB community." },
            ].map(item => (
              <div key={item.title} style={{ background: "var(--charcoal)", padding: "48px 40px" }}>
                <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "20px", color: "var(--sand)", fontWeight: 400, marginBottom: "16px" }}>{item.title}</h3>
                <p style={{ fontSize: "13px", lineHeight: "1.8", color: "var(--text-dim)", fontWeight: 300, fontFamily: "var(--font-dm)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .event-row { grid-template-columns: 1fr !important; gap: 12px !important; padding: 32px !important; }
          .event-types { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          .event-types { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
