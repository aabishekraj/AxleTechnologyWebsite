"use client"

import { useEffect, useRef } from "react"

const STEPS = [
  {
    num: "01",
    phase: "Discovery",
    duration: "Week 1–2",
    title: "Deep-Dive Discovery",
    desc: "We spend the first two weeks understanding your business, users, and technical requirements inside-out. No assumptions — only clarity.",
    points: ["Requirements gathering", "Technical architecture planning", "Feasibility & scope definition", "Project roadmap sign-off"],
    color: "var(--blue)",
  },
  {
    num: "02",
    phase: "Design",
    duration: "Week 2–3",
    title: "Design & Prototyping",
    desc: "Wireframes, high-fidelity mockups, and interactive prototypes. You see exactly what you're getting before a single line of code is written.",
    points: ["UX wireframes & flows", "High-fidelity UI design", "Interactive prototypes", "Client approval checkpoint"],
    color: "var(--cyan)",
  },
  {
    num: "03",
    phase: "Build",
    duration: "Week 3–7",
    title: "Agile Development",
    desc: "Rapid sprints with daily updates. Your product takes shape fast — feature by feature, with full transparency throughout.",
    points: ["2-week agile sprints", "Daily progress updates", "Continuous integration", "Staging environment previews"],
    color: "var(--blue-light)",
  },
  {
    num: "04",
    phase: "QA & Testing",
    duration: "Week 7–8",
    title: "Rigorous Quality Assurance",
    desc: "Performance testing, security audits, cross-device QA. We find bugs before your users do — and fix them.",
    points: ["Automated & manual testing", "Performance benchmarking", "Security vulnerability scan", "Cross-browser / device QA"],
    color: "var(--cyan-light)",
  },
  {
    num: "05",
    phase: "Launch",
    duration: "Week 8",
    title: "Production Deployment",
    desc: "Zero-downtime deployment to production. Monitoring configured, docs delivered, and your team fully onboarded.",
    points: ["Production-ready deployment", "Monitoring & alerting setup", "Full documentation handover", "6 months FREE post-launch support"],
    color: "var(--blue)",
  },
]

export default function Process() {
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
    ref.current?.querySelectorAll(".reveal, .reveal-left, .reveal-scale, .process-line, .line-draw").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="process" ref={ref} style={{
      background: "var(--bg)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Accent */}
      <div style={{
        position: "absolute", bottom: "0", left: "-5%",
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(18,213,232,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "5rem", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <div className="section-label reveal" style={{ marginBottom: "1rem" }}>Our Process</div>
            <h2 className="reveal delay-100" style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 700, letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}>
              From idea to launch.{" "}
              <br />
              <span className="gradient-text-static">In 2 months.</span>
            </h2>
          </div>
          <div className="reveal delay-200" style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            padding: "1.25rem 2rem",
            borderRadius: 8,
            maxWidth: 280,
          }}>
            <div style={{ fontSize: ".72rem", color: "var(--cyan)", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: ".4rem" }}>
              Guarantee
            </div>
            <div style={{ fontSize: ".9rem", color: "var(--white-85)", lineHeight: 1.6 }}>
              Production-ready in <strong style={{ color: "var(--white)" }}>8 weeks</strong> or we work for free until it is — plus <strong style={{ color: "var(--cyan-light)" }}>6 months FREE</strong> post-launch support.
            </div>
          </div>
        </div>

        {/* Steps */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: 31, top: 0, bottom: 0,
            width: 1,
            background: "linear-gradient(to bottom, var(--border) 0%, var(--border-mid) 50%, var(--border) 100%)",
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {STEPS.map((step, i) => (
              <div key={step.num} className={`reveal delay-${(i % 4) * 100 + 100}`} style={{
                display: "flex", gap: "2.5rem",
                paddingBottom: i < STEPS.length - 1 ? "3.5rem" : 0,
              }}>

                {/* Step dot */}
                <div style={{
                  flexShrink: 0, width: 64,
                  display: "flex", justifyContent: "center",
                }}>
                  <div className="pulse-ring" style={{
                    width: 48, height: 48,
                    background: "var(--card)",
                    border: `2px solid ${step.color}`,
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-display)",
                    fontSize: ".8rem", fontWeight: 700,
                    color: step.color,
                    flexShrink: 0,
                    position: "relative", zIndex: 1,
                    boxShadow: `0 0 20px ${step.color}30`,
                  }}>
                    {step.num}
                  </div>
                </div>

                {/* Content */}
                <div style={{
                  flex: 1,
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  padding: "2rem",
                  borderRadius: 8,
                  position: "relative",
                  overflow: "hidden",
                }}>
                  {/* Big number watermark */}
                  <div className="process-num">{step.num}</div>

                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                    <div>
                      <span style={{
                        display: "inline-block",
                        background: `${step.color}18`,
                        border: `1px solid ${step.color}30`,
                        color: step.color,
                        fontSize: ".7rem", fontWeight: 700,
                        letterSpacing: 1, textTransform: "uppercase",
                        padding: ".25rem .7rem", borderRadius: 4,
                        marginBottom: ".6rem",
                      }}>
                        {step.phase}
                      </span>
                      <h3 style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.35rem", fontWeight: 700,
                        letterSpacing: "-0.02em",
                      }}>
                        {step.title}
                      </h3>
                    </div>
                    <span style={{
                      color: "var(--muted)", fontSize: ".8rem",
                      fontWeight: 600, whiteSpace: "nowrap",
                    }}>
                      📅 {step.duration}
                    </span>
                  </div>

                  <p style={{ color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                    {step.desc}
                  </p>

                  <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                    {step.points.map(pt => (
                      <span key={pt} style={{
                        display: "flex", alignItems: "center", gap: ".3rem",
                        fontSize: ".78rem", color: "var(--white-60)",
                      }}>
                        <span style={{ color: step.color, fontSize: ".7rem" }}>✓</span>
                        {pt}
                      </span>
                    ))}
                  </div>

                  {/* Bottom gradient line */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                    background: `linear-gradient(90deg, ${step.color}60, transparent)`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
