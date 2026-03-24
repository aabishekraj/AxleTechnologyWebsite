"use client"

import { useEffect, useRef } from "react"

const SERVICES = [
  {
    icon: "🌐",
    title: "Web Applications",
    desc: "Full-stack, scalable web platforms — from MVPs to enterprise-grade systems. Built with modern frameworks, optimised for performance and SEO.",
    tags: ["Next.js", "React", "Node.js", "REST / GraphQL"],
    accent: "blue",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    desc: "Cross-platform iOS and Android apps with native-level performance. Beautiful UIs, offline support, and seamless backend integration.",
    tags: ["Flutter", "React Native", "iOS", "Android"],
    accent: "cyan",
  },
  {
    icon: "🤖",
    title: "AI & Automation",
    desc: "Intelligent systems that think and act. LLM integrations, computer vision, data pipelines, and workflow automation that actually works.",
    tags: ["Python", "LLMs", "OpenAI", "ML Pipelines"],
    accent: "blue",
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    desc: "Rock-solid infrastructure on AWS, GCP or Azure. CI/CD pipelines, containerised deployments, auto-scaling, and 99.99% uptime targets.",
    tags: ["AWS", "Docker", "Kubernetes", "Terraform"],
    accent: "cyan",
  },
  {
    icon: "🎨",
    title: "UI / UX Design",
    desc: "Research-driven design that converts. We create interfaces users love — wireframes, prototypes, and pixel-perfect production design.",
    tags: ["Figma", "Prototyping", "User Research", "Design Systems"],
    accent: "blue",
  },
  {
    icon: "📊",
    title: "Project Management",
    desc: "We own the entire delivery lifecycle. Daily stand-ups, transparent progress dashboards, and a 2-month production-ready guarantee.",
    tags: ["Agile / Scrum", "2-Month Delivery", "Daily Updates", "Post-Launch Support"],
    accent: "cyan",
  },
]

export default function Services() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible")
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12 }
    )
    ref.current?.querySelectorAll(".reveal, .reveal-scale").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="services" ref={ref} style={{
      background: "var(--bg)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background accent */}
      <div style={{
        position: "absolute", top: "10%", right: "-5%",
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(26,108,244,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <div className="section-label reveal" style={{ marginBottom: "1rem" }}>
            What We Build
          </div>
          <h2 className="reveal delay-100" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            maxWidth: 600,
          }}>
            Every type of project.{" "}
            <span className="gradient-text-static">No exceptions.</span>
          </h2>
          <p className="reveal delay-200" style={{
            color: "var(--muted)", fontSize: "1.05rem",
            maxWidth: 520, lineHeight: 1.7, marginTop: "1rem",
          }}>
            You bring the idea, we handle everything else — from architecture to deployment.
            If it can be built, we build it.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}>
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className={`service-card reveal-scale delay-${(i % 3) * 100 + 100}`}
              style={{ padding: "2.25rem" }}
            >
              <div className="service-icon" style={{ marginBottom: "1.5rem" }}>
                {s.icon}
              </div>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem", fontWeight: 700,
                marginBottom: ".75rem", letterSpacing: "-0.02em",
              }}>
                {s.title}
              </h3>
              <p style={{
                color: "var(--muted)", fontSize: ".9rem",
                lineHeight: 1.7, marginBottom: "1.5rem",
              }}>
                {s.desc}
              </p>
              <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap" }}>
                {s.tags.map(t => (
                  <span key={t} style={{
                    background: s.accent === "cyan" ? "rgba(18,213,232,0.07)" : "rgba(26,108,244,0.1)",
                    border: `1px solid ${s.accent === "cyan" ? "rgba(18,213,232,0.15)" : "rgba(26,108,244,0.2)"}`,
                    color: s.accent === "cyan" ? "var(--cyan-light)" : "var(--blue-light)",
                    fontSize: ".7rem", fontWeight: 600,
                    padding: ".2rem .6rem", borderRadius: 4,
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
