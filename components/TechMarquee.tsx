"use client"

const TECH_STACK = [
  { name: "Next.js",    icon: "▲" },
  { name: "React",      icon: "⚛" },
  { name: "Node.js",    icon: "⬡" },
  { name: "TypeScript", icon: "TS" },
  { name: "Python",     icon: "🐍" },
  { name: "Flutter",    icon: "◆" },
  { name: "AWS",        icon: "☁" },
  { name: "Docker",     icon: "🐳" },
  { name: "MongoDB",    icon: "🍃" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "GraphQL",    icon: "◉" },
  { name: "AI / ML",    icon: "🤖" },
  { name: "Stripe",     icon: "S" },
  { name: "Firebase",   icon: "🔥" },
  { name: "Redis",      icon: "⬛" },
  { name: "Tailwind",   icon: "🌊" },
]

// Double it for seamless infinite scroll
const DOUBLE = [...TECH_STACK, ...TECH_STACK]

export default function TechMarquee() {
  return (
    <section style={{
      background: "var(--surface)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      overflow: "hidden",
      padding: ".6rem 0",
    }}>
      {/* Forward row */}
      <div style={{ overflow: "hidden", padding: ".4rem 0" }}>
        <div className="marquee-track">
          {DOUBLE.map((t, i) => (
            <div key={i} className="tech-chip" style={{ marginRight: "0.5rem" }}>
              <span style={{ color: "var(--cyan)", fontSize: ".85rem", fontWeight: 700 }}>{t.icon}</span>
              {t.name}
            </div>
          ))}
        </div>
      </div>

      {/* Reverse row */}
      <div style={{ overflow: "hidden", padding: ".4rem 0" }}>
        <div className="marquee-track-rev">
          {[...DOUBLE].reverse().map((t, i) => (
            <div key={i} className="tech-chip" style={{ marginRight: "0.5rem", opacity: 0.7 }}>
              <span style={{ color: "var(--blue-light)", fontSize: ".85rem", fontWeight: 700 }}>{t.icon}</span>
              {t.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
