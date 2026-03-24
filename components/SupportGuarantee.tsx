"use client"

import { useEffect, useRef } from "react"

const PILLARS = [
  {
    icon: "🎓",
    title: "Knowledge Transfer",
    short: "KT",
    desc: "Full onboarding sessions, walkthrough videos, and complete documentation so your team owns the system confidently.",
    detail: "Code walkthroughs · Architecture docs · Runbooks · Team handoff sessions",
    color: "var(--purple)",
    colorRgb: "139,92,246",
    gradient: "linear-gradient(135deg, rgba(139,92,246,0.18) 0%, rgba(139,92,246,0.04) 100%)",
  },
  {
    icon: "🔧",
    title: "Network Enhancement",
    short: "NET",
    desc: "Infrastructure tuning, performance optimisation, and scaling support — included at no cost for 6 months post-launch.",
    detail: "Load balancing · CDN tuning · Database optimisation · Infra scaling",
    color: "var(--pink)",
    colorRgb: "236,72,153",
    gradient: "linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(236,72,153,0.04) 100%)",
  },
  {
    icon: "🛡️",
    title: "Crash Support",
    short: "SOS",
    desc: "Emergency response for production incidents. We jump on it fast — no billing, no questions, no delays for 6 months.",
    detail: "24/7 incident response · Hotfixes · Rollback support · Root-cause analysis",
    color: "var(--teal)",
    colorRgb: "6,182,212",
    gradient: "linear-gradient(135deg, rgba(6,182,212,0.15) 0%, rgba(6,182,212,0.04) 100%)",
  },
]

export default function SupportGuarantee() {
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
    <section ref={ref} id="support" style={{
      background: "var(--bg)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* ── Background orbs ─────────────────────────────── */}
      <div style={{
        position: "absolute", top: "20%", left: "-10%",
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
        filter: "blur(80px)", pointerEvents: "none",
        animation: "orb-drift-1 22s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "-5%",
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
        filter: "blur(80px)", pointerEvents: "none",
        animation: "orb-drift-2 18s ease-in-out infinite 3s",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* ── Header ──────────────────────────────────────── */}
        <div style={{ textAlign: "center", marginBottom: "5.5rem" }}>
          {/* Eyebrow badge */}
          <div className="reveal" style={{
            display: "inline-flex", alignItems: "center", gap: ".75rem",
            background: "rgba(139,92,246,0.1)",
            border: "1px solid rgba(139,92,246,0.25)",
            borderRadius: 999,
            padding: ".4rem 1.25rem .4rem .75rem",
            marginBottom: "2rem",
          }}>
            <span style={{
              background: "var(--gradient)",
              borderRadius: 999,
              padding: ".25rem .75rem",
              fontSize: ".65rem", fontWeight: 800,
              color: "#fff", letterSpacing: 1.5, textTransform: "uppercase",
            }}>
              FREE
            </span>
            <span style={{ color: "var(--purple-light)", fontSize: ".8rem", fontWeight: 600 }}>
              6 Months Post-Launch Support — No Cost, No Conditions
            </span>
          </div>

          <h2 className="reveal delay-100" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            marginBottom: "1.5rem",
          }}>
            We don't disappear{" "}
            <br />
            <span className="gradient-text">after go-live.</span>
          </h2>

          <p className="reveal delay-200" style={{
            color: "var(--muted)", fontSize: "1.05rem",
            maxWidth: 580, lineHeight: 1.75, margin: "0 auto",
          }}>
            Every project includes <strong style={{ color: "var(--white-85)" }}>6 months of free, full-scope support</strong> after delivery.
            Knowledge transfer, network tuning, crash response — covered, at zero cost.
            New features or changes beyond scope are billed separately.
          </p>
        </div>

        {/* ── Three pillars ────────────────────────────────── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "1.5rem",
          marginBottom: "5rem",
        }}>
          {PILLARS.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`reveal-scale delay-${(i + 1) * 100} support-card`}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = `rgba(${pillar.colorRgb},0.35)`
                el.style.boxShadow = `0 24px 60px rgba(${pillar.colorRgb},0.12), 0 0 0 1px rgba(${pillar.colorRgb},0.15)`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = "var(--border)"
                el.style.boxShadow = ""
              }}
            >
              {/* Inner gradient bg */}
              <div style={{
                position: "absolute", inset: 0,
                background: pillar.gradient,
                borderRadius: "inherit",
                pointerEvents: "none",
                opacity: 0.6,
              }} />

              <div style={{ position: "relative", zIndex: 1, padding: "2.5rem" }}>
                {/* Icon + badge row */}
                <div style={{
                  display: "flex", alignItems: "flex-start", justifyContent: "space-between",
                  marginBottom: "1.75rem",
                }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 18,
                    background: `rgba(${pillar.colorRgb},0.12)`,
                    border: `1px solid rgba(${pillar.colorRgb},0.25)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.9rem",
                    animation: `float-y ${4.5 + i * 0.5}s ease-in-out infinite ${i * 0.8}s`,
                  }}>
                    {pillar.icon}
                  </div>
                  <span style={{
                    background: `rgba(${pillar.colorRgb},0.15)`,
                    border: `1px solid rgba(${pillar.colorRgb},0.3)`,
                    color: pillar.color,
                    fontSize: ".65rem", fontWeight: 800,
                    letterSpacing: 2, textTransform: "uppercase",
                    padding: ".3rem .8rem", borderRadius: 6,
                    fontFamily: "var(--font-display)",
                  }}>
                    {pillar.short}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem", fontWeight: 700,
                  letterSpacing: "-0.02em", marginBottom: ".85rem",
                }}>
                  {pillar.title}
                </h3>

                {/* Desc */}
                <p style={{
                  color: "var(--muted)", fontSize: ".9rem",
                  lineHeight: 1.7, marginBottom: "1.5rem",
                }}>
                  {pillar.desc}
                </p>

                {/* Detail items */}
                <div style={{
                  display: "flex", flexWrap: "wrap", gap: ".4rem",
                }}>
                  {pillar.detail.split(" · ").map(d => (
                    <span key={d} style={{
                      background: `rgba(${pillar.colorRgb},0.08)`,
                      border: `1px solid rgba(${pillar.colorRgb},0.18)`,
                      color: pillar.color,
                      fontSize: ".7rem", fontWeight: 600,
                      padding: ".25rem .65rem", borderRadius: 6,
                      letterSpacing: 0.3,
                    }}>
                      {d}
                    </span>
                  ))}
                </div>

                {/* Bottom accent bar */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(90deg, ${pillar.color}90, transparent)`,
                  borderRadius: "0 0 16px 16px",
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* ── Timeline bar ─────────────────────────────────── */}
        <div className="reveal delay-300" style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          padding: "2.5rem 3rem",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* BG gradient */}
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.07) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              fontSize: ".7rem", color: "var(--purple-light)", fontWeight: 700,
              letterSpacing: 2, textTransform: "uppercase", marginBottom: "2rem",
              display: "flex", alignItems: "center", gap: ".5rem",
            }}>
              <span style={{ display: "block", width: 16, height: 1, background: "var(--gradient)" }} />
              Support Timeline
            </div>

            {/* Track */}
            <div style={{ position: "relative", paddingBottom: "3.5rem" }}>
              {/* Background track */}
              <div style={{
                position: "absolute", top: 20, left: 0, right: 0, height: 3,
                background: "var(--border)",
                borderRadius: 2,
              }} />
              {/* Filled progress (6 months portion) */}
              <div style={{
                position: "absolute", top: 20, left: 0, width: "62%", height: 3,
                background: "var(--gradient)",
                borderRadius: 2,
                boxShadow: "0 0 12px rgba(139,92,246,0.5)",
              }} />

              {/* Milestones */}
              <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
                {[
                  { label: "Project Kickoff", sub: "Day 0", color: "var(--purple)", active: true },
                  { label: "Go-Live", sub: "Week 8", color: "var(--pink)", active: true },
                  { label: "Free Support Ends", sub: "6 Months", color: "var(--teal)", active: true },
                  { label: "Extended (Paid)", sub: "Ongoing", color: "var(--muted)", active: false },
                ].map((m, i) => (
                  <div key={m.label} style={{ textAlign: "center", maxWidth: 120 }}>
                    {/* Dot */}
                    <div style={{
                      width: 20, height: 20, borderRadius: "50%",
                      background: m.active ? m.color : "var(--card)",
                      border: `2px solid ${m.active ? m.color : "var(--border-mid)"}`,
                      boxShadow: m.active ? `0 0 16px ${m.color}60` : "none",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 1.25rem",
                      position: "relative", zIndex: 1,
                      animation: m.active ? "pulse-ring 2.5s ease-out infinite" : "none",
                    }} />
                    <div style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700, fontSize: ".8rem",
                      color: m.active ? "var(--white)" : "var(--muted)",
                      marginBottom: ".2rem",
                    }}>
                      {m.label}
                    </div>
                    <div style={{
                      fontSize: ".72rem",
                      color: m.active ? m.color : "var(--muted)",
                      fontWeight: 600,
                    }}>
                      {m.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fine print + badge */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              flexWrap: "wrap", gap: "1rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid var(--border)",
            }}>
              <p style={{ color: "var(--muted)", fontSize: ".82rem", lineHeight: 1.65, maxWidth: 560 }}>
                <strong style={{ color: "var(--white-85)" }}>What's included for free:</strong>{" "}
                Knowledge transfer, crash response, network optimisation, and general support queries.{" "}
                <span style={{ color: "var(--muted)" }}>
                  New features, major enhancements, or scope changes are billed at our standard rate after mutual agreement.
                </span>
              </p>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: ".6rem",
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.25)",
                borderRadius: 8, padding: ".75rem 1.25rem",
                whiteSpace: "nowrap",
              }}>
                <span style={{ fontSize: "1.1rem" }}>✅</span>
                <div>
                  <div style={{ color: "var(--green)", fontWeight: 700, fontSize: ".85rem" }}>Guarantee Included</div>
                  <div style={{ color: "var(--muted)", fontSize: ".72rem" }}>In every project contract</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
