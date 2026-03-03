"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 100,
          background: scrolled
            ? "rgba(26,26,24,0.97)"
            : "rgba(26,26,24,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.12)",
          transition: "background 0.4s",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 48px",
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "34px",
                height: "34px",
                border: "1px solid var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-playfair)",
                fontSize: "17px",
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
                  fontFamily: "var(--font-dm)",
                  color: "var(--sand)",
                  fontSize: "13px",
                  letterSpacing: "0.06em",
                  fontWeight: 400,
                  lineHeight: 1.2,
                }}
              >
                Paul Brunton Foundation
              </div>
              <div
                style={{
                  fontFamily: "var(--font-dm)",
                  fontSize: "9px",
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  fontWeight: 400,
                  marginTop: "2px",
                }}
              >
                India Chapter
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", gap: "36px", alignItems: "center" }} className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: pathname === link.href ? "var(--gold)" : "var(--text-dim)",
                  textDecoration: "none",
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  fontWeight: 400,
                  transition: "color 0.3s",
                  fontFamily: "var(--font-dm)",
                }}
                onMouseEnter={(e) => {
                  if (pathname !== link.href)
                    (e.target as HTMLElement).style.color = "var(--sand)";
                }}
                onMouseLeave={(e) => {
                  if (pathname !== link.href)
                    (e.target as HTMLElement).style.color = "var(--text-dim)";
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/donate" className="btn-ghost-gold" style={{ padding: "8px 20px", fontSize: "10px" }}>
              Donate
            </Link>
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "none",
              flexDirection: "column",
              gap: "5px",
            }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "24px",
                  height: "1px",
                  background: "var(--gold)",
                  transition: "all 0.3s",
                  transform:
                    menuOpen && i === 0
                      ? "rotate(45deg) translate(4px, 4px)"
                      : menuOpen && i === 2
                      ? "rotate(-45deg) translate(4px, -4px)"
                      : menuOpen && i === 1
                      ? "opacity(0)"
                      : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "72px",
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(26,26,24,0.98)",
            zIndex: 99,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "32px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "28px",
                color: pathname === link.href ? "var(--gold)" : "var(--sand)",
                textDecoration: "none",
                fontWeight: 400,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/donate" className="btn-gold" style={{ marginTop: "16px" }}>
            Donate
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 901px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
