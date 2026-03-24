"use client"

import { useEffect, useRef } from "react"

const INCLUSIONS = [
  "Full requirements & architecture planning",
  "UI/UX design + interactive prototypes",
  "Agile development with daily updates",
  "Automated & manual QA testing",
  "Production deployment & monitoring",
  "6 months FREE post-launch support",
  "Complete documentation handover",
  "8-week delivery guarantee",
]

const MODELS = [
  {
    name: "Fixed Price",
    icon: "◆",
    desc: "You know what you want. We scope it, quote it, and deliver it — fixed cost, zero surprises.",
    best: "MVPs, defined-scope apps",
    color: "var(--purple)",
    colorRgb: "139,92,246",
  },
  {
    name: "Time & Materials",
    icon: "◉",
    desc: "Flexible engagement for evolving products. Pay for exactly what gets built, sprint by sprint.",
    best: "Startups, iterative builds",
    color: "var(--pink)",
    colorRgb: "236,72,153",
  },
  {
    name: "Dedicated Team",
    icon: "▲",
    desc: "Your own embedded team of engineers, designers, and PMs — fully integrated with your workflow.",
    best: "Scale-ups, long-term products",
    color: "var(--teal)",
    colorRgb: "6,182,212",
  },
]

export default function PricingCTA() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible")
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll(".reveal, .reveal-scale, .reveal-blur").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="pricing" ref={ref} style={{
      background: "var(--surface)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
      borderTop: "1px solid var(--border)",
    }}>
      {/* Accent orbs */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 800, height: 400,
        background: "radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(30px)",
      }} />
      <div style={{
        position: "absolute", bottom: 0, right: "10%",
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />
      <div style={{
        position: "absolute", top: 0, left: "5%",
        width: 300, height: 300,
        background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div className="section-label reveal" style={{ justifyContent: "center", marginBottom: "1rem" }}>Pricing</div>
          <h2 className="reveal delay-100" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 700, letterSpacing: "-0.03em",
            lineHeight: 1.05, marginBottom: "1.5rem",
          }}>
            No price lists.{" "}
            <span className="gradient-text-static">Just a conversation.</span>
          </h2>
          <p className="reveal delay-200" style={{
            color: "var(--muted)", fontSize: "1.05rem",
            maxWidth: 560, lineHeight: 1.7, margin: "0 auto",
          }}>
            Every project is different. We discuss scope, timeline, and budget directly —
            no middlemen, no templates, no surprises.
          </p>
        </div>

        {/* Engagement models */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
          borderRadius: 4,
          overflow: "hidden",
          marginBottom: "5rem",
        }}>
          {MODELS.map((m, i) => (
            <div key={m.name} className={`reveal-scale delay-${(i + 1) * 100}`} style={{
              background: "var(--card)",
              padding: "2.5rem 2rem",
              position: "relative",
              overflow: "hidden",
              transition: "background 0.3s",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = "var(--card-hover)"
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = "var(--card)"
              }}
            >
              <div style={{ marginBottom: "1.5rem" }}>
                <span style={{
                  fontSize: "1.6rem", color: m.color,
                  display: "block", marginBottom: ".75rem",
                  animation: `float-y ${4.5 + i * 0.5}s ease-in-out infinite ${i * 0.7}s`,
                }}>
                  {m.icon}
                </span>
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.2rem", fontWeight: 700,
                  letterSpacing: "-0.02em", marginBottom: ".6rem",
                }}>
                  {m.name}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.7 }}>
                  {m.desc}
                </p>
              </div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: ".4rem",
                background: `rgba(${m.colorRgb},0.1)`,
                border: `1px solid rgba(${m.colorRgb},0.25)`,
                color: m.color, fontSize: ".7rem", fontWeight: 700,
                padding: ".25rem .75rem", borderRadius: 6,
                letterSpacing: .5, textTransform: "uppercase",
              }}>
                Best for: {m.best}
              </div>
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, ${m.color}70, transparent)`,
              }} />
            </div>
          ))}
        </div>

        {/* What's included + CTA */}
        <div className="reveal" style={{
          background: "var(--card)",
          border: "1px solid var(--border-mid)",
          borderRadius: 20,
          padding: "4rem 3.5rem",
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}>
          {/* Animated conic border */}
          <div style={{
            position: "absolute", inset: -1,
            borderRadius: 20,
            background: "conic-gradient(from 0deg, transparent 0%, #8B5CF6 30%, #EC4899 50%, #06B6D4 70%, transparent 100%)",
            animation: "border-rotate 5s linear infinite",
            zIndex: -1,
            opacity: 0.5,
          }} />

          {/* BG glow */}
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.08) 0%, transparent 55%)",
            pointerEvents: "none",
          }} />

          {/* Left — CTA */}
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: ".5rem",
              background: "rgba(139,92,246,0.12)",
              border: "1px solid rgba(139,92,246,0.25)",
              color: "var(--purple-light)", fontSize: ".7rem", fontWeight: 700,
              letterSpacing: 1.5, textTransform: "uppercase",
              padding: ".3rem .9rem", borderRadius: 999, marginBottom: "1.5rem",
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "var(--purple)",
                animation: "pulse-ring 2s ease-out infinite",
                display: "inline-block",
                boxShadow: "0 0 0 0 rgba(139,92,246,0.5)",
              }} />
              Ready to start?
            </div>

            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 700, letterSpacing: "-0.03em",
              lineHeight: 1.1, marginBottom: "1rem",
            }}>
              Get a custom quote from{" "}
              <span className="gradient-text-static">Abishekraj directly.</span>
            </h3>
            <p style={{ color: "var(--muted)", fontSize: ".95rem", lineHeight: 1.7, marginBottom: "2rem" }}>
              No sales calls. No account managers. Discuss your project directly
              with the founder — transparent pricing, real timelines, zero fluff.
            </p>

            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary shine"
              style={{ padding: "1.1rem 2.75rem", borderRadius: 999, fontSize: "1rem" }}
            >
              <span>Get a Custom Quote →</span>
            </button>
          </div>

          {/* Right — Inclusions checklist */}
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              fontSize: ".72rem", color: "var(--purple-light)", fontWeight: 700,
              letterSpacing: 1.5, textTransform: "uppercase", marginBottom: "1.5rem",
              display: "flex", alignItems: "center", gap: ".5rem",
            }}>
              <span style={{ display: "block", width: 16, height: 1, background: "var(--gradient)" }} />
              What's always included
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: ".7rem" }}>
              {INCLUSIONS.map((item, i) => (
                <div key={item} style={{
                  display: "flex", alignItems: "center", gap: ".85rem",
                  fontSize: ".9rem", color: "var(--white-85)",
                  padding: ".5rem .75rem",
                  borderRadius: 8,
                  background: item.includes("6 months") ? "rgba(16,185,129,0.08)" : "transparent",
                  border: item.includes("6 months") ? "1px solid rgba(16,185,129,0.2)" : "1px solid transparent",
                  transition: "background 0.2s",
                }}>
                  <span style={{
                    width: 20, height: 20, borderRadius: "50%",
                    background: item.includes("6 months")
                      ? "rgba(16,185,129,0.15)"
                      : "rgba(139,92,246,0.12)",
                    border: `1px solid ${item.includes("6 months") ? "rgba(16,185,129,0.3)" : "rgba(139,92,246,0.25)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, fontSize: ".6rem",
                    color: item.includes("6 months") ? "var(--green)" : "var(--purple-light)",
                  }}>
                    ✓
                  </span>
                  <span style={{
                    color: item.includes("6 months") ? "var(--green-light)" : "var(--white-85)",
                    fontWeight: item.includes("6 months") ? 700 : 400,
                  }}>
                    {item}
                  </span>
                  {item.includes("6 months") && (
                    <span style={{
                      marginLeft: "auto",
                      background: "rgba(16,185,129,0.15)",
                      border: "1px solid rgba(16,185,129,0.25)",
                      color: "var(--green)",
                      fontSize: ".6rem", fontWeight: 800,
                      letterSpacing: 1, textTransform: "uppercase",
                      padding: ".15rem .55rem", borderRadius: 4,
                      whiteSpace: "nowrap",
                    }}>
                      FREE
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #pricing > div > div:last-child[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  )
}
