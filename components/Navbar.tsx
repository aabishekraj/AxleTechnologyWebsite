"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work",     href: "#work"     },
  { label: "Process",  href: "#process"  },
  { label: "Contact",  href: "#contact"  },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function scrollTo(id: string) {
    setMenuOpen(false)
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        height: 68,
        background: scrolled ? "rgba(3,11,24,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(18,213,232,0.06)" : "1px solid transparent",
        transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
        fontFamily: "var(--font-body)",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          padding: "0 2rem", height: "100%",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>

          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: ".5rem" }}>
            <div style={{
              width: 32, height: 32,
              background: "var(--gradient)",
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              flexShrink: 0,
            }} />
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.25rem", fontWeight: 700,
              letterSpacing: "-0.03em", color: "#fff",
            }}>
              Axle<span style={{ color: "var(--cyan)" }}>.</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
            {NAV_LINKS.map(l => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="nav-link"
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button
              onClick={() => scrollTo("#contact")}
              className="btn-primary shine"
              style={{
                padding: ".6rem 1.4rem",
                borderRadius: 6,
                fontSize: ".85rem",
              }}
            >
              <span>Start a Project →</span>
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                display: "none",
                background: "none", border: "1px solid var(--border-mid)",
                color: "var(--white-60)", padding: ".4rem .6rem",
                cursor: "pointer", borderRadius: 6,
                fontFamily: "var(--font-body)", fontSize: ".8rem",
              }}
              aria-label="Menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 68, left: 0, right: 0, zIndex: 999,
          background: "rgba(3,11,24,0.98)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
          padding: "1.5rem 2rem 2rem",
          display: "flex", flexDirection: "column", gap: "1rem",
          fontFamily: "var(--font-body)",
        }}>
          {NAV_LINKS.map(l => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              style={{
                background: "none", border: "none",
                color: "var(--white-85)", cursor: "pointer",
                textAlign: "left", fontSize: "1.1rem",
                fontWeight: 500, padding: ".5rem 0",
                borderBottom: "1px solid var(--border)",
                fontFamily: "var(--font-body)",
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#contact")}
            className="btn-primary"
            style={{ padding: ".8rem", borderRadius: 6, fontSize: ".9rem", marginTop: ".5rem" }}
          >
            <span>Start a Project →</span>
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          nav > div > div:nth-child(2) { display: none !important; }
          nav > div > div:last-child > button:last-child { display: block !important; }
          nav > div > div:last-child > button:first-child { display: none !important; }
        }
      `}</style>
    </>
  )
}
