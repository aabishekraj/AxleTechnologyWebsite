"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const CYCLING_WORDS = [
  "Web Applications",
  "Mobile Apps",
  "AI Systems",
  "Cloud Platforms",
  "Anything You Imagine",
]

const STAT_CHIPS = [
  { icon: "⚡", label: "2-Month Delivery" },
  { icon: "🏆", label: "Production-Ready" },
  { icon: "🔒", label: "Secure by Design" },
  { icon: "🌍", label: "Global Standards" },
]

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const target = CYCLING_WORDS[wordIdx]
    let i = displayed.length

    if (typing) {
      if (i < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, i + 1)), 60)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 2000)
        return () => clearTimeout(t)
      }
    } else {
      if (i > 0) {
        const t = setTimeout(() => setDisplayed(target.slice(0, i - 1)), 35)
        return () => clearTimeout(t)
      } else {
        setWordIdx(p => (p + 1) % CYCLING_WORDS.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, wordIdx])

  function scrollToSection(id: string) {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      overflow: "hidden",
      paddingTop: 68,
    }}>
      {/* ── Aurora orbs ─────────────────────────────────── */}
      <div className="orb orb-blue" style={{
        width: 700, height: 700, top: "-20%", left: "-15%",
        opacity: 0.6,
      }} />
      <div className="orb orb-cyan" style={{
        width: 500, height: 500, bottom: "0%", right: "-10%",
        opacity: 0.5,
      }} />
      <div className="orb orb-blue-2" style={{
        width: 400, height: 400, top: "60%", left: "30%",
        opacity: 0.3,
      }} />

      {/* ── Grid overlay ────────────────────────────────── */}
      <div className="grid-overlay" />
      <div className="noise" />

      {/* ── Content ─────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: 1080, width: "100%",
        padding: "4rem 2rem",
        display: "flex", flexDirection: "column",
        alignItems: "center", textAlign: "center",
      }}>

        {/* Pill label */}
        <div className="pill fade-in-up" style={{ marginBottom: "1.75rem", animationDelay: "0.1s" }}>
          <span style={{
            display: "inline-block", width: 6, height: 6,
            borderRadius: "50%", background: "var(--cyan)",
            animation: "pulse-ring 2s ease-out infinite",
          }} />
          Elite IT Services · Production-Ready in 2 Months
        </div>

        {/* Main headline */}
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(3.2rem, 9vw, 8rem)",
          fontWeight: 700,
          lineHeight: 0.95,
          letterSpacing: "-0.04em",
          marginBottom: "1.5rem",
          opacity: 0,
          animation: "hero-up 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s forwards",
        }}>
          We Build
          <br />
          <span className="gradient-text" style={{
            fontSize: "clamp(3.2rem, 9vw, 8rem)",
            fontWeight: 700,
          }}>
            The Future.
          </span>
        </h1>

        {/* Typewriter */}
        <div style={{
          minHeight: "3rem",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "1.5rem",
          opacity: 0,
          animation: "hero-up 0.9s cubic-bezier(0.16,1,0.3,1) 0.4s forwards",
        }}>
          <span style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.2rem, 3vw, 1.75rem)",
            fontWeight: 500,
            color: "var(--white-60)",
          }}>
            Currently building →{" "}
          </span>
          <span style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.2rem, 3vw, 1.75rem)",
            fontWeight: 600,
            color: "var(--cyan-light)",
            marginLeft: "0.5rem",
          }}>
            {displayed}
            <span className="cursor-blink" />
          </span>
        </div>

        {/* Sub copy */}
        <p style={{
          fontSize: "clamp(1rem, 2vw, 1.15rem)",
          color: "var(--muted)",
          maxWidth: 580, lineHeight: 1.7,
          marginBottom: "2.5rem",
          opacity: 0,
          animation: "hero-up 0.9s cubic-bezier(0.16,1,0.3,1) 0.55s forwards",
        }}>
          We turn your vision into a production-grade product in under 2 months.
          From web apps to AI systems — we build whatever you need, exactly how you need it.
        </p>

        {/* CTA buttons */}
        <div style={{
          display: "flex", gap: "1rem", flexWrap: "wrap",
          justifyContent: "center", marginBottom: "4rem",
          opacity: 0,
          animation: "hero-up 0.9s cubic-bezier(0.16,1,0.3,1) 0.7s forwards",
        }}>
          <button
            onClick={() => scrollToSection("#contact")}
            className="btn-primary shine"
            style={{ padding: ".9rem 2.5rem", borderRadius: 8, fontSize: "1rem" }}
          >
            <span>Start Your Project →</span>
          </button>
          <button
            onClick={() => scrollToSection("#work")}
            className="btn-ghost shine"
            style={{ padding: ".9rem 2.5rem", borderRadius: 8, fontSize: "1rem" }}
          >
            <span>View Our Work</span>
          </button>
        </div>

        {/* Stat chips */}
        <div style={{
          display: "flex", gap: "1rem", flexWrap: "wrap",
          justifyContent: "center",
          opacity: 0,
          animation: "hero-up 0.9s cubic-bezier(0.16,1,0.3,1) 0.85s forwards",
        }}>
          {STAT_CHIPS.map((c, i) => (
            <div key={c.label} className={`float-badge${i === 0 ? "" : i === 1 ? "-2" : i === 2 ? "-3" : ""}`} style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              padding: ".5rem 1rem",
              borderRadius: 999,
              display: "flex", alignItems: "center", gap: ".4rem",
              fontSize: ".82rem", color: "var(--white-60)",
              fontWeight: 500,
            }}>
              <span>{c.icon}</span>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: ".4rem",
        opacity: 0, animation: "hero-up 1s ease 1.2s forwards",
      }}>
        <span style={{ fontSize: ".65rem", letterSpacing: 2, color: "var(--muted)", textTransform: "uppercase" }}>
          Scroll
        </span>
        <div className="scroll-indicator" style={{
          width: 20, height: 32, border: "1px solid var(--border-mid)",
          borderRadius: 10, position: "relative",
        }}>
          <div style={{
            width: 4, height: 8, background: "var(--cyan)",
            borderRadius: 2, margin: "4px auto 0",
            animation: "scroll-dot 1.6s ease-in-out infinite",
          }} />
        </div>
      </div>

      <style>{`
        @keyframes hero-up {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity:0; transform:translateY(14px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .fade-in-up { animation: fade-in-up 0.6s cubic-bezier(0.16,1,0.3,1) both; }
        @keyframes scroll-dot {
          0%,100% { opacity:1; transform:translateY(0); }
          50%     { opacity:0.3; transform:translateY(8px); }
        }
      `}</style>
    </section>
  )
}
