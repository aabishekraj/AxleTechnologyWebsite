"use client"

import { useEffect, useRef } from "react"

const INCLUSIONS = [
  "Full requirements & architecture planning",
  "UI/UX design + interactive prototypes",
  "Agile development with daily updates",
  "Automated & manual QA testing",
  "Production deployment & monitoring",
  "30-day post-launch support",
  "Complete documentation handover",
  "8-week delivery guarantee",
]

const MODELS = [
  {
    name: "Fixed Price",
    icon: "◆",
    desc: "You know what you want. We scope it, quote it, and deliver it — fixed cost, zero surprises.",
    best: "MVPs, defined-scope apps",
    color: "var(--cyan)",
  },
  {
    name: "Time & Materials",
    icon: "◉",
    desc: "Flexible engagement for evolving products. Pay for exactly what gets built, sprint by sprint.",
    best: "Startups, iterative builds",
    color: "var(--blue-light)",
  },
  {
    name: "Dedicated Team",
    icon: "▲",
    desc: "Your own embedded team of engineers, designers, and PMs — fully integrated with your workflow.",
    best: "Scale-ups, long-term products",
    color: "var(--cyan)",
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
    ref.current?.querySelectorAll(".reveal, .reveal-scale").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="pricing" ref={ref} style={{
      background: "var(--bg)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Accent orbs */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 800, height: 400,
        background: "radial-gradient(ellipse, rgba(26,108,244,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: 0, right: "10%",
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(18,213,232,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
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
          marginBottom: "5rem",
        }}>
          {MODELS.map((m, i) => (
            <div key={m.name} className={`reveal-scale delay-${(i + 1) * 100}`} style={{
              background: "var(--card)",
              padding: "2.5rem 2rem",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{ marginBottom: "1.5rem" }}>
                <span style={{
                  fontSize: "1.5rem", color: m.color,
                  display: "block", marginBottom: ".75rem",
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
                background: `${m.color}12`,
                border: `1px solid ${m.color}25`,
                color: m.color, fontSize: ".7rem", fontWeight: 700,
                padding: ".25rem .75rem", borderRadius: 4,
                letterSpacing: .5, textTransform: "uppercase",
              }}>
                Best for: {m.best}
              </div>
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, ${m.color}60, transparent)`,
              }} />
            </div>
          ))}
        </div>

        {/* Main CTA card */}
        <div className="reveal" style={{
          background: "var(--card)",
          border: "1px solid var(--border-mid)",
          borderRadius: 16,
          padding: "4rem 3rem",
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}>
          {/* Animated border */}
          <div style={{
            position: "absolute", inset: -1,
            borderRadius: 16,
            background: "linear-gradient(90deg, var(--blue), var(--cyan), var(--blue))",
            backgroundSize: "200% 100%",
            animation: "border-rotate 3s linear infinite",
            zIndex: -1,
            opacity: 0.5,
          }} />

          {/* BG glow */}
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 30% 50%, rgba(26,108,244,0.08) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: ".5rem",
              background: "rgba(18,213,232,0.1)", border: "1px solid rgba(18,213,232,0.2)",
              color: "var(--cyan)", fontSize: ".7rem", fontWeight: 700,
              letterSpacing: 1.5, textTransform: "uppercase",
              padding: ".3rem .9rem", borderRadius: 999, marginBottom: "1.5rem",
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "var(--cyan)",
                animation: "pulse-ring 2s ease-out infinite",
                display: "inline-block",
              }} />
              Talk to the Founder
            </div>

            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 700, letterSpacing: "-0.03em",
              lineHeight: 1.1, marginBottom: "1rem",
            }}>
              Speak directly with{" "}
              <span className="gradient-text-static">Abishekraj A</span>
            </h3>
            <p style={{ color: "var(--muted)", fontSize: ".95rem", lineHeight: 1.7, marginBottom: "2rem" }}>
              No sales calls. No account managers. You'll discuss your project directly
              with the founder — transparent pricing, real timelines, zero fluff.
            </p>

            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary shine"
              style={{ padding: "1rem 2.5rem", borderRadius: 8, fontSize: "1rem" }}
            >
              <span>Get a Custom Quote →</span>
            </button>
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              fontSize: ".72rem", color: "var(--cyan)", fontWeight: 700,
              letterSpacing: 1.5, textTransform: "uppercase", marginBottom: "1.25rem",
            }}>
              What's always included
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: ".65rem" }}>
              {INCLUSIONS.map(item => (
                <div key={item} style={{
                  display: "flex", alignItems: "center", gap: ".75rem",
                  fontSize: ".88rem", color: "var(--white-85)",
                }}>
                  <span style={{
                    width: 18, height: 18, borderRadius: "50%",
                    background: "rgba(18,213,232,0.12)",
                    border: "1px solid rgba(18,213,232,0.25)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, fontSize: ".6rem", color: "var(--cyan)",
                  }}>
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #pricing .reveal > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  )
}
