"use client"

import { useEffect, useRef, useState } from "react"

const STATS = [
  { end: 2,    suffix: " mo",  label: "Average Delivery", sub: "From kickoff to production launch" },
  { end: 50,   suffix: "+",    label: "Projects Delivered", sub: "Across web, mobile & AI systems" },
  { end: 100,  suffix: "%",    label: "Client Satisfaction", sub: "We don't ship until it's perfect" },
  { end: 24,   suffix: "/7",   label: "Ongoing Support", sub: "Post-launch monitoring & maintenance" },
]

function useCountUp(end: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease out cubic
      setCount(Math.floor(eased * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [end, duration, start])
  return count
}

function StatCard({ stat, animate }: { stat: typeof STATS[0]; animate: boolean }) {
  const count = useCountUp(stat.end, 1200, animate)
  return (
    <div className="stat-card reveal" style={{ padding: "2.5rem 2rem" }}>
      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="stat-num">
          {count}{stat.suffix}
        </div>
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.1rem", fontWeight: 600,
          marginTop: ".75rem", marginBottom: ".4rem",
          letterSpacing: "-0.01em",
        }}>
          {stat.label}
        </div>
        <div style={{ color: "var(--muted)", fontSize: ".85rem", lineHeight: 1.5 }}>
          {stat.sub}
        </div>
      </div>
    </div>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          setAnimate(true)
          e.target.classList.add("visible")
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.2 }
    )
    const cards = ref.current?.querySelectorAll(".reveal, .stat-card")
    cards?.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{
      background: "var(--surface)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      padding: "6rem 2rem",
      overflow: "hidden",
      position: "relative",
    }}>
      {/* Accent orb */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 600, height: 300,
        background: "radial-gradient(ellipse, rgba(18,213,232,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div className="section-label reveal" style={{ justifyContent: "center", marginBottom: "1rem" }}>
            By the Numbers
          </div>
          <h2 className="reveal delay-100" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}>
            Results that speak for themselves
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}>
          {STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  )
}
