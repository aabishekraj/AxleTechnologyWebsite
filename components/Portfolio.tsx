"use client"

import { useEffect, useRef } from "react"

const PROJECTS = [
  {
    id: "01",
    name: "Trident",
    category: "E-Commerce Platform",
    desc: "A premium dark-themed sneaker store with full admin dashboard, order management, wishlist, collections, and secure checkout. Built production-ready in under 8 weeks.",
    tags: ["Next.js 15", "TypeScript", "MongoDB", "Admin Panel", "Auth"],
    accent: "var(--cyan)",
    accentBg: "rgba(18,213,232,0.06)",
    accentBorder: "rgba(18,213,232,0.15)",
    stat1: { val: "8 wks", label: "Delivery" },
    stat2: { val: "100%", label: "Production" },
    link: "https://github.com/aabishekraj/trident",
    live: null,
    featured: true,
    gradient: "linear-gradient(135deg, rgba(18,213,232,0.12) 0%, rgba(26,108,244,0.08) 100%)",
  },
  {
    id: "02",
    name: "NexaFlow",
    category: "SaaS Dashboard",
    desc: "Real-time analytics platform with multi-tenant architecture, role-based access control, and interactive data visualisation. Handles 50k+ events/day.",
    tags: ["React", "Node.js", "PostgreSQL", "Charts", "Multi-tenant"],
    accent: "var(--blue-light)",
    accentBg: "rgba(26,108,244,0.08)",
    accentBorder: "rgba(26,108,244,0.2)",
    stat1: { val: "50k+", label: "Events/day" },
    stat2: { val: "99.9%", label: "Uptime" },
    link: null,
    live: null,
    featured: false,
    gradient: "linear-gradient(135deg, rgba(26,108,244,0.12) 0%, rgba(18,213,232,0.04) 100%)",
  },
  {
    id: "03",
    name: "PulseAI",
    category: "AI Automation",
    desc: "Intelligent document processing pipeline powered by LLMs. Extracts, classifies, and routes 10,000+ documents per hour with 97% accuracy across enterprise clients.",
    tags: ["Python", "LLMs", "FastAPI", "AWS Lambda", "ML Pipeline"],
    accent: "var(--cyan)",
    accentBg: "rgba(18,213,232,0.06)",
    accentBorder: "rgba(18,213,232,0.15)",
    stat1: { val: "97%", label: "Accuracy" },
    stat2: { val: "10k+", label: "Docs/hr" },
    link: null,
    live: null,
    featured: false,
    gradient: "linear-gradient(135deg, rgba(18,213,232,0.08) 0%, rgba(26,108,244,0.06) 100%)",
  },
]

export default function Portfolio() {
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
    ref.current?.querySelectorAll(".reveal, .reveal-left, .reveal-scale").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="work" ref={ref} style={{
      background: "var(--surface)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Accent */}
      <div style={{
        position: "absolute", top: "20%", right: "-8%",
        width: 600, height: 600,
        background: "radial-gradient(circle, rgba(26,108,244,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "5rem", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <div className="section-label reveal" style={{ marginBottom: "1rem" }}>Our Work</div>
            <h2 className="reveal delay-100" style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 700, letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}>
              Products we've{" "}
              <br />
              <span className="gradient-text-static">shipped to production.</span>
            </h2>
          </div>
          <p className="reveal delay-200" style={{
            color: "var(--muted)", fontSize: ".95rem",
            maxWidth: 300, lineHeight: 1.7,
          }}>
            Every project delivered on time, on spec, and built to last. No exceptions.
          </p>
        </div>

        {/* Featured project */}
        {PROJECTS.filter(p => p.featured).map(project => (
          <div key={project.id} className="reveal" style={{
            background: "var(--card)",
            border: `1px solid ${project.accentBorder}`,
            borderRadius: 12,
            padding: "3rem",
            marginBottom: "1.5rem",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* BG gradient */}
            <div style={{
              position: "absolute", inset: 0,
              background: project.gradient,
              pointerEvents: "none",
            }} />

            {/* Featured badge */}
            <div style={{
              position: "absolute", top: "1.5rem", right: "1.5rem",
              background: `${project.accent}18`,
              border: `1px solid ${project.accentBorder}`,
              color: project.accent,
              fontSize: ".65rem", fontWeight: 700,
              letterSpacing: 1.5, textTransform: "uppercase",
              padding: ".25rem .75rem", borderRadius: 4,
            }}>
              Featured Project
            </div>

            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap" }}>
                <span style={{
                  fontFamily: "var(--font-display)",
                  fontSize: ".75rem", fontWeight: 700,
                  color: "var(--muted)", letterSpacing: 2, textTransform: "uppercase",
                }}>
                  {project.id} — {project.category}
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "3rem", alignItems: "start", flexWrap: "wrap" }}>
                <div>
                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    fontWeight: 700, letterSpacing: "-0.03em",
                    marginBottom: "1.25rem",
                    color: "var(--white)",
                  }}>
                    {project.name}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.75, maxWidth: 600, marginBottom: "2rem" }}>
                    {project.desc}
                  </p>

                  <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
                    {project.tags.map(t => (
                      <span key={t} style={{
                        background: project.accentBg,
                        border: `1px solid ${project.accentBorder}`,
                        color: project.accent,
                        fontSize: ".7rem", fontWeight: 600,
                        padding: ".25rem .7rem", borderRadius: 4,
                        letterSpacing: .5,
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary shine"
                        style={{
                          display: "inline-flex", alignItems: "center", gap: ".5rem",
                          padding: ".75rem 1.75rem", borderRadius: 8,
                          fontSize: ".9rem", textDecoration: "none",
                        }}
                      >
                        <span>View on GitHub →</span>
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost shine"
                        style={{
                          display: "inline-flex", alignItems: "center", gap: ".5rem",
                          padding: ".75rem 1.75rem", borderRadius: 8,
                          fontSize: ".9rem", textDecoration: "none",
                        }}
                      >
                        <span>Live Site ↗</span>
                      </a>
                    )}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", minWidth: 140 }}>
                  {[project.stat1, project.stat2].map(stat => (
                    <div key={stat.label} style={{
                      background: "rgba(0,0,0,0.3)",
                      border: `1px solid ${project.accentBorder}`,
                      padding: "1.25rem 1.5rem",
                      borderRadius: 8,
                      textAlign: "center",
                    }}>
                      <div style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.75rem", fontWeight: 700,
                        color: project.accent, letterSpacing: "-0.02em",
                      }}>
                        {stat.val}
                      </div>
                      <div style={{ fontSize: ".72rem", color: "var(--muted)", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginTop: ".25rem" }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom accent line */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
              background: `linear-gradient(90deg, ${project.accent}80, transparent)`,
            }} />
          </div>
        ))}

        {/* Other projects grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
          gap: "1.5rem",
        }}>
          {PROJECTS.filter(p => !p.featured).map((project, i) => (
            <div key={project.id} className={`reveal delay-${(i + 1) * 100}`} style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "2.5rem",
              position: "relative",
              overflow: "hidden",
              transition: "border-color .3s, transform .3s",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = project.accentBorder
                ;(e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"
                ;(e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"
              }}
            >
              <div style={{
                position: "absolute", inset: 0,
                background: project.gradient, opacity: 0,
                transition: "opacity .3s",
                pointerEvents: "none",
              }} className="portfolio-bg" />

              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                  <span style={{
                    fontFamily: "var(--font-display)",
                    fontSize: ".7rem", fontWeight: 700,
                    color: "var(--muted)", letterSpacing: 2, textTransform: "uppercase",
                  }}>
                    {project.id} — {project.category}
                  </span>
                  <div style={{ display: "flex", gap: ".5rem" }}>
                    <span style={{
                      background: project.accentBg,
                      border: `1px solid ${project.accentBorder}`,
                      color: project.accent,
                      fontSize: ".65rem", fontWeight: 700, letterSpacing: 1,
                      padding: ".2rem .6rem", borderRadius: 4, textTransform: "uppercase",
                    }}>
                      {project.stat1.val} {project.stat1.label}
                    </span>
                  </div>
                </div>

                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem", fontWeight: 700,
                  letterSpacing: "-0.02em", marginBottom: ".75rem",
                }}>
                  {project.name}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                  {project.desc}
                </p>

                <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap" }}>
                  {project.tags.map(t => (
                    <span key={t} style={{
                      background: project.accentBg,
                      border: `1px solid ${project.accentBorder}`,
                      color: project.accent,
                      fontSize: ".68rem", fontWeight: 600,
                      padding: ".2rem .55rem", borderRadius: 4,
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, ${project.accent}50, transparent)`,
              }} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal delay-300" style={{
          marginTop: "4rem", textAlign: "center",
        }}>
          <p style={{ color: "var(--muted)", marginBottom: "1.5rem", fontSize: ".95rem" }}>
            Want to see your project here?
          </p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary shine"
            style={{ padding: ".9rem 2.5rem", borderRadius: 8, fontSize: "1rem" }}
          >
            <span>Start Your Project →</span>
          </button>
        </div>
      </div>
    </section>
  )
}
