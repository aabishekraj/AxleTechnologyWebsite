"use client"

import { useState, useEffect } from "react"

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
  { icon: "🛡️", label: "6 Months Free Support" },
  { icon: "🌍", label: "Global Standards" },
]

// Deterministic particles — no Math.random() to avoid SSR hydration mismatch
const HERO_PARTICLES = [
  { id: 0,  left: 3,   delay: 0,   dur: 9,  size: 3, color: "#8B5CF6", alt: false },
  { id: 1,  left: 8,   delay: 1.5, dur: 7,  size: 2, color: "#EC4899", alt: true  },
  { id: 2,  left: 15,  delay: 3.2, dur: 11, size: 4, color: "#06B6D4", alt: false },
  { id: 3,  left: 22,  delay: 0.7, dur: 8,  size: 2, color: "#10B981", alt: true  },
  { id: 4,  left: 29,  delay: 2.1, dur: 10, size: 3, color: "#F59E0B", alt: false },
  { id: 5,  left: 36,  delay: 4.5, dur: 7,  size: 2, color: "#8B5CF6", alt: true  },
  { id: 6,  left: 43,  delay: 1.3, dur: 12, size: 4, color: "#EC4899", alt: false },
  { id: 7,  left: 50,  delay: 0.4, dur: 9,  size: 2, color: "#06B6D4", alt: true  },
  { id: 8,  left: 57,  delay: 3.8, dur: 8,  size: 3, color: "#8B5CF6", alt: false },
  { id: 9,  left: 64,  delay: 2.6, dur: 7,  size: 2, color: "#EC4899", alt: true  },
  { id: 10, left: 71,  delay: 0.9, dur: 10, size: 4, color: "#10B981", alt: false },
  { id: 11, left: 78,  delay: 4.2, dur: 9,  size: 2, color: "#F59E0B", alt: true  },
  { id: 12, left: 85,  delay: 1.8, dur: 11, size: 3, color: "#06B6D4", alt: false },
  { id: 13, left: 91,  delay: 3.1, dur: 7,  size: 2, color: "#8B5CF6", alt: true  },
  { id: 14, left: 96,  delay: 0.2, dur: 8,  size: 3, color: "#EC4899", alt: false },
  // Extra particles for density
  { id: 15, left: 11,  delay: 5.5, dur: 9,  size: 2, color: "#F59E0B", alt: true  },
  { id: 16, left: 38,  delay: 2.9, dur: 10, size: 3, color: "#10B981", alt: false },
  { id: 17, left: 60,  delay: 1.1, dur: 8,  size: 2, color: "#8B5CF6", alt: true  },
  { id: 18, left: 82,  delay: 4.7, dur: 11, size: 4, color: "#EC4899", alt: false },
  { id: 19, left: 47,  delay: 3.4, dur: 7,  size: 2, color: "#06B6D4", alt: true  },
]

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [typing, setTyping] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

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
      {/* ── Particles ─────────────────────────────────────── */}
      {mounted && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
          {HERO_PARTICLES.map(p => (
            <div key={p.id} style={{
              position: "absolute",
              left: `${p.left}%`,
              bottom: -10,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              animation: `${p.alt ? "particle-rise-alt" : "particle-rise"} ${p.dur}s ease-in ${p.delay}s infinite`,
            }} />
          ))}
        </div>
      )}

      {/* ── Aurora orbs ──────────────────────────────────── */}
      <div className="orb orb-blue" style={{
        width: 700, height: 700, top: "-20%", left: "-15%",
        opacity: 0.65,
      }} />
      <div className="orb orb-cyan" style={{
        width: 550, height: 550, bottom: "0%", right: "-10%",
        opacity: 0.55,
      }} />
      <div className="orb orb-blue-2" style={{
        width: 400, height: 400, top: "55%", left: "30%",
        opacity: 0.35,
      }} />
      <div className="orb orb-orange" style={{
        width: 300, height: 300, top: "20%", right: "20%",
        opacity: 0.25,
      }} />

      {/* ── Grid overlay + noise ──────────────────────────── */}
      <div className="grid-overlay" />
      <div className="noise" />

      {/* ── Content ──────────────────────────────────────── */}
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
            borderRadius: "50%", background: "var(--pink)",
            animation: "pulse-ring 2s ease-out infinite",
            boxShadow: "0 0 0 0 rgba(236,72,153,0.5)",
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
          We turn your vision into a production-grade product in under 2 months — with{" "}
          <strong style={{ color: "var(--white-85)" }}>6 months of free post-launch support</strong> included.
          Web apps, mobile, AI systems — exactly how you need them.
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
            style={{ padding: ".9rem 2.5rem", borderRadius: 999, fontSize: "1rem" }}
          >
            <span>Start Your Project →</span>
          </button>
          <button
            onClick={() => scrollToSection("#work")}
            className="btn-ghost shine"
            style={{ padding: ".9rem 2.5rem", borderRadius: 999, fontSize: "1rem" }}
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
            <div
              key={c.label}
              className={`float-badge${i === 0 ? "" : i === 1 ? "-2" : i === 2 ? "-3" : "-4"}`}
              style={{
                background: "var(--card)",
                border: "1px solid var(--border-mid)",
                padding: ".5rem 1.1rem",
                borderRadius: 999,
                display: "flex", alignItems: "center", gap: ".45rem",
                fontSize: ".82rem", color: "var(--white-60)",
                fontWeight: 500,
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = "var(--border-bright)"
                el.style.color = "var(--white)"
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = "var(--border-mid)"
                el.style.color = "var(--white-60)"
              }}
            >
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
        opacity: 0, animation: "hero-up 1s ease 1.3s forwards",
      }}>
        <span style={{ fontSize: ".65rem", letterSpacing: 2, color: "var(--muted)", textTransform: "uppercase" }}>
          Scroll
        </span>
        <div className="scroll-indicator" style={{
          width: 20, height: 32,
          border: "1px solid var(--border-mid)",
          borderRadius: 10, position: "relative",
        }}>
          <div style={{
            width: 4, height: 8,
            background: "var(--gradient)",
            borderRadius: 2, margin: "4px auto 0",
            animation: "scroll-dot 1.6s ease-in-out infinite",
          }} />
        </div>
      </div>

      <style>{`
        @keyframes hero-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-in-up { animation: fade-in-up 0.6s cubic-bezier(0.16,1,0.3,1) both; }
        @keyframes scroll-dot {
          0%,100% { opacity: 1; transform: translateY(0); }
          50%     { opacity: 0.3; transform: translateY(8px); }
        }
      `}</style>
    </section>
  )
}
