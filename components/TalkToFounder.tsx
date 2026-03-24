"use client"

import { useEffect, useRef, useState } from "react"

const PROOF_POINTS = [
  { icon: "⚡", label: "< 4 hrs", sub: "avg. response" },
  { icon: "🏗️", label: "50+", sub: "projects shipped" },
  { icon: "🛡️", label: "6 months", sub: "free support" },
  { icon: "🌟", label: "100%", sub: "satisfaction" },
]

const DIFFERENTIATORS = [
  {
    icon: "🎯",
    title: "Direct architect access",
    desc: "Discuss technical architecture with the person who designs and builds your system — no hand-offs.",
  },
  {
    icon: "💡",
    title: "Honest scoping & pricing",
    desc: "Get real timelines and transparent quotes. No inflated numbers. No surprises at invoice.",
  },
  {
    icon: "🚀",
    title: "Decisions in hours, not weeks",
    desc: "Skip the approval chains and account managers. You talk to the decision-maker directly.",
  },
]

// Deterministic particles — no Math.random() to avoid SSR mismatch
const PARTICLES = [
  { id: 0,  left: 5,   delay: 0,   dur: 8,  size: 3, color: "#8B5CF6", alt: false },
  { id: 1,  left: 12,  delay: 1.2, dur: 7,  size: 2, color: "#EC4899", alt: true  },
  { id: 2,  left: 19,  delay: 0.5, dur: 9,  size: 4, color: "#06B6D4", alt: false },
  { id: 3,  left: 26,  delay: 2.3, dur: 6,  size: 2, color: "#10B981", alt: true  },
  { id: 4,  left: 33,  delay: 0.8, dur: 11, size: 3, color: "#F59E0B", alt: false },
  { id: 5,  left: 40,  delay: 3.1, dur: 8,  size: 2, color: "#8B5CF6", alt: true  },
  { id: 6,  left: 47,  delay: 1.7, dur: 7,  size: 4, color: "#EC4899", alt: false },
  { id: 7,  left: 54,  delay: 0.3, dur: 10, size: 2, color: "#06B6D4", alt: true  },
  { id: 8,  left: 61,  delay: 2.8, dur: 9,  size: 3, color: "#10B981", alt: false },
  { id: 9,  left: 68,  delay: 1.4, dur: 6,  size: 2, color: "#8B5CF6", alt: true  },
  { id: 10, left: 75,  delay: 0.6, dur: 12, size: 4, color: "#EC4899", alt: false },
  { id: 11, left: 82,  delay: 3.5, dur: 8,  size: 2, color: "#F59E0B", alt: true  },
  { id: 12, left: 89,  delay: 1.9, dur: 7,  size: 3, color: "#06B6D4", alt: false },
  { id: 13, left: 95,  delay: 0.2, dur: 9,  size: 2, color: "#10B981", alt: true  },
  { id: 14, left: 8,   delay: 4.1, dur: 11, size: 3, color: "#EC4899", alt: false },
  { id: 15, left: 22,  delay: 2.6, dur: 7,  size: 2, color: "#8B5CF6", alt: true  },
  { id: 16, left: 44,  delay: 0.9, dur: 10, size: 4, color: "#F59E0B", alt: false },
  { id: 17, left: 72,  delay: 3.3, dur: 8,  size: 2, color: "#06B6D4", alt: true  },
]

export default function TalkToFounder() {
  const ref = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const [mounted, setMounted] = useState(false)
  const [btnHover, setBtnHover] = useState(false)
  const [sparkles, setSparkles] = useState<{id:number;x:number;y:number}[]>([])
  const sparkleCounter = useRef(0)

  useEffect(() => {
    setMounted(true)
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible")
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    const btn = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.04)`
    btn.style.boxShadow = `0 16px 48px rgba(139,92,246,0.55), 0 0 0 1px rgba(139,92,246,0.4)`
  }

  function handleMouseLeave() {
    if (btnRef.current) {
      btnRef.current.style.transform = ""
      btnRef.current.style.boxShadow = ""
    }
    setBtnHover(false)
  }

  function handleCardMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 12
    card.style.transform = `perspective(600px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-4px)`
  }

  function handleCardMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
    e.currentTarget.style.transform = ""
  }

  function spawnSparkle(e: React.MouseEvent) {
    const id = ++sparkleCounter.current
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setSparkles(prev => [...prev, { id, x, y }])
    setTimeout(() => setSparkles(prev => prev.filter(s => s.id !== id)), 700)
  }

  return (
    <section ref={ref} id="founder" style={{
      background: "var(--surface)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
    }}>
      {/* ── Particle field ─────────────────────────────────── */}
      {mounted && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          {PARTICLES.map(p => (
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

      {/* ── Ambient orbs ───────────────────────────────────── */}
      <div style={{
        position: "absolute", top: "15%", left: "-5%",
        width: 600, height: 600,
        background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
        animation: "orb-drift-1 20s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "-5%",
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
        animation: "orb-drift-2 24s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", top: "50%", right: "30%",
        width: 300, height: 300,
        background: "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
        animation: "orb-drift-3 18s ease-in-out infinite 4s",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* ── Section header ──────────────────────────────── */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div className="section-label reveal" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
            The Axle Difference
          </div>
          <h2 className="reveal delay-100" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            marginBottom: "1.5rem",
          }}>
            No sales teams.{" "}
            <span className="gradient-text">Talk directly to the builder.</span>
          </h2>
          <p className="reveal delay-200" style={{
            color: "var(--muted)", fontSize: "1.05rem",
            maxWidth: 540, lineHeight: 1.75, margin: "0 auto",
          }}>
            When you reach out to Axle Technology, Abishekraj personally reads your message
            and responds. No filters, no account managers, no runaround.
          </p>
        </div>

        {/* ── Two-column main layout ──────────────────────── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3.5rem",
          alignItems: "center",
        }}>

          {/* Left: Differentiators + CTA */}
          <div className="reveal-left">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem", marginBottom: "3rem" }}>
              {DIFFERENTIATORS.map((item, i) => (
                <div key={item.title} className={`reveal delay-${(i + 1) * 100}`} style={{
                  display: "flex", gap: "1.25rem", alignItems: "flex-start",
                  padding: "1.5rem",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
                }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = "var(--border-mid)"
                    el.style.boxShadow = "0 8px 32px rgba(139,92,246,0.12)"
                    el.style.transform = "translateX(6px)"
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = "var(--border)"
                    el.style.boxShadow = ""
                    el.style.transform = ""
                  }}
                >
                  <div style={{
                    width: 48, height: 48, borderRadius: 14,
                    background: "var(--purple-dim)",
                    border: "1px solid var(--border-mid)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.3rem", flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700, marginBottom: ".35rem",
                      fontSize: "1rem", letterSpacing: "-0.01em",
                    }}>
                      {item.title}
                    </div>
                    <div style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.65 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA with magnetic effect + sparkles */}
            <div style={{ position: "relative", display: "inline-block" }}>
              <button
                ref={btnRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onMouseEnter={() => setBtnHover(true)}
                onClick={(e) => {
                  spawnSparkle(e)
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }}
                style={{
                  position: "relative",
                  padding: "1.1rem 3rem",
                  borderRadius: 999,
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  fontFamily: "var(--font-body)",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  background: "var(--gradient)",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  letterSpacing: "0.3px",
                  overflow: "hidden",
                }}
              >
                {btnHover && (
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "var(--gradient-r)",
                    animation: "fade-in-up 0.2s ease forwards",
                  }} />
                )}
                <span style={{ position: "relative", zIndex: 1 }}>Talk to Abishekraj →</span>

                {/* Sparkle elements on click */}
                {sparkles.map(s => (
                  <div key={s.id} style={{
                    position: "absolute",
                    left: s.x, top: s.y,
                    width: 8, height: 8,
                    background: "#fff",
                    borderRadius: "50%",
                    pointerEvents: "none",
                    animation: "sparkle-pop 0.6s ease forwards",
                    zIndex: 2,
                  }} />
                ))}
              </button>

              <div style={{
                marginTop: ".85rem",
                color: "var(--muted)", fontSize: ".82rem",
                display: "flex", alignItems: "center", gap: ".5rem",
              }}>
                <span style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "var(--green)",
                  display: "inline-block",
                  animation: "pulse-ring 2.5s ease-out infinite",
                  boxShadow: "0 0 0 0 rgba(16,185,129,0.5)",
                }} />
                Usually responds within 4 hours
              </div>
            </div>
          </div>

          {/* Right: Founder card with 3D tilt + orbit */}
          <div className="reveal-right delay-200" style={{ position: "relative" }}>
            {/* Glow halo */}
            <div style={{
              position: "absolute", inset: "-30px",
              background: "radial-gradient(ellipse at center, rgba(139,92,246,0.18) 0%, transparent 70%)",
              filter: "blur(30px)",
              pointerEvents: "none",
              animation: "neon-pulse 4s ease-in-out infinite",
            }} />

            {/* Rotating outer ring decoration */}
            <div style={{
              position: "absolute",
              top: "50%", left: "50%",
              width: "110%", height: "110%",
              transform: "translate(-50%, -50%)",
              border: "1px dashed rgba(139,92,246,0.15)",
              borderRadius: "50%",
              animation: "border-rotate 20s linear infinite",
              pointerEvents: "none",
            }} />

            {/* Main card with 3D tilt */}
            <div
              className="holo-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                position: "relative", zIndex: 1,
                background: "var(--card)",
                border: "1px solid var(--border-mid)",
                borderRadius: 22,
                padding: "2.75rem",
                overflow: "hidden",
                transition: "transform 0.1s ease",
                willChange: "transform",
              }}
            >
              {/* Conic gradient animated border */}
              <div style={{
                position: "absolute", inset: -1,
                borderRadius: 22,
                background: "conic-gradient(from 0deg, #8B5CF6, #EC4899, #06B6D4, #10B981, #F59E0B, #8B5CF6)",
                animation: "border-rotate 5s linear infinite",
                zIndex: -1,
                opacity: 0.55,
              }} />
              <div style={{
                position: "absolute", inset: 0,
                borderRadius: 22,
                background: "var(--card)",
                zIndex: 0,
              }} />

              <div style={{ position: "relative", zIndex: 1 }}>
                {/* Avatar row */}
                <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "1.75rem" }}>
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    {/* Orbital ring */}
                    <div style={{
                      position: "absolute",
                      top: "50%", left: "50%",
                      width: 96, height: 96,
                      borderRadius: "50%",
                      border: "1.5px solid rgba(139,92,246,0.35)",
                      animation: "orbit-ring 3s linear infinite",
                    }}>
                      {/* Orbiting dot */}
                      <div style={{
                        position: "absolute", top: -4, left: "50%",
                        transform: "translateX(-50%)",
                        width: 8, height: 8, borderRadius: "50%",
                        background: "var(--pink)",
                        boxShadow: "0 0 10px rgba(236,72,153,0.9), 0 0 20px rgba(236,72,153,0.4)",
                      }} />
                    </div>
                    {/* Second orbit (slower, opposite) */}
                    <div style={{
                      position: "absolute",
                      top: "50%", left: "50%",
                      width: 112, height: 112,
                      borderRadius: "50%",
                      border: "1px solid rgba(6,182,212,0.2)",
                      animation: "orbit-ring-ccw 5s linear infinite",
                    }}>
                      <div style={{
                        position: "absolute", bottom: -3, left: "50%",
                        transform: "translateX(-50%)",
                        width: 6, height: 6, borderRadius: "50%",
                        background: "var(--teal)",
                        boxShadow: "0 0 8px rgba(6,182,212,0.9)",
                      }} />
                    </div>
                    {/* Avatar circle */}
                    <div style={{
                      width: 76, height: 76, borderRadius: "50%",
                      background: "var(--gradient)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.75rem", fontWeight: 800, color: "#fff",
                      boxShadow: "0 0 40px rgba(139,92,246,0.55), 0 0 80px rgba(139,92,246,0.2)",
                      position: "relative", zIndex: 1,
                    }}>
                      A
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.35rem", fontWeight: 700,
                      letterSpacing: "-0.02em", marginBottom: ".2rem",
                    }}>
                      Abishekraj A
                    </div>
                    <div style={{ color: "var(--muted)", fontSize: ".82rem", marginBottom: ".6rem" }}>
                      Founder & Lead Engineer · Axle Technology
                    </div>
                    {/* Online badge */}
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: ".4rem",
                      background: "rgba(16,185,129,0.12)",
                      border: "1px solid rgba(16,185,129,0.25)",
                      color: "var(--green)", fontSize: ".65rem", fontWeight: 700,
                      letterSpacing: 1.2, textTransform: "uppercase",
                      padding: ".2rem .7rem", borderRadius: 999,
                    }}>
                      <span style={{
                        width: 5, height: 5, borderRadius: "50%",
                        background: "var(--green)",
                        display: "inline-block",
                        animation: "pulse-ring 2s ease-out infinite",
                        boxShadow: "0 0 0 0 rgba(16,185,129,0.5)",
                      }} />
                      Available for projects
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div style={{
                  borderLeft: "3px solid",
                  borderImage: "var(--gradient) 1",
                  paddingLeft: "1.25rem",
                  marginBottom: "2rem",
                }}>
                  <p style={{ color: "var(--white-60)", fontSize: ".9rem", lineHeight: 1.75, fontStyle: "italic" }}>
                    "Every project I take on is one I'm personally invested in.
                    You get my direct attention — from first message to launch day and beyond."
                  </p>
                </div>

                {/* Proof stats 2×2 grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".65rem" }}>
                  {PROOF_POINTS.map((p, i) => (
                    <div key={p.label} className={`float-badge${i === 0 ? "" : i === 1 ? "-2" : i === 2 ? "-3" : "-4"}`} style={{
                      background: "rgba(139,92,246,0.08)",
                      border: "1px solid rgba(139,92,246,0.18)",
                      borderRadius: 10,
                      padding: ".75rem .9rem",
                    }}>
                      <div style={{ fontSize: ".85rem", marginBottom: ".2rem" }}>{p.icon}</div>
                      <div style={{
                        fontFamily: "var(--font-display)", fontWeight: 800,
                        fontSize: "1.05rem", color: "var(--purple-light)",
                        letterSpacing: "-0.02em",
                      }}>
                        {p.label}
                      </div>
                      <div style={{ fontSize: ".65rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>
                        {p.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 900px) {
          #founder > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
          #founder > div > div:last-child > div:last-child {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}
