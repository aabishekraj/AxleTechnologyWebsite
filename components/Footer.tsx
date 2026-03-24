"use client"

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
]

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/aabishekraj",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
  },
  {
    name: "X / Twitter",
    href: "https://twitter.com",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
]

export default function Footer() {
  function scrollTo(id: string) {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer style={{
      background: "var(--bg)",
      borderTop: "1px solid var(--border)",
      padding: "5rem 2rem 3rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Top gradient line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(90deg, transparent, var(--blue)60, var(--cyan)60, transparent)",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Main footer content */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr",
          gap: "4rem",
          paddingBottom: "4rem",
          borderBottom: "1px solid var(--border)",
        }}>

          {/* Brand column */}
          <div>
            {/* Logo */}
            <div style={{
              display: "flex", alignItems: "center", gap: "0.65rem",
              marginBottom: "1.5rem",
            }}>
              <div style={{
                width: 36, height: 36,
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                background: "linear-gradient(135deg, var(--blue), var(--cyan))",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <span style={{ color: "#fff", fontWeight: 900, fontSize: ".75rem", fontFamily: "var(--font-display)" }}>
                  AX
                </span>
              </div>
              <span style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.1rem", fontWeight: 700,
                letterSpacing: "-0.02em",
              }}>
                Axle Technology
              </span>
            </div>

            <p style={{
              color: "var(--muted)", fontSize: ".88rem",
              lineHeight: 1.75, maxWidth: 320, marginBottom: "2rem",
            }}>
              We build production-ready digital products in under 2 months. Web apps, mobile, AI systems — whatever you need, exactly how you need it.
            </p>

            {/* Social links */}
            <div style={{ display: "flex", gap: ".75rem" }}>
              {SOCIAL_LINKS.map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.name}
                  style={{
                    width: 38, height: 38, borderRadius: 8,
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--muted)",
                    textDecoration: "none",
                    transition: "border-color .2s, color .2s, background .2s",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.borderColor = "rgba(26,108,244,0.4)"
                    el.style.color = "var(--blue-light)"
                    el.style.background = "rgba(26,108,244,0.08)"
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.borderColor = "var(--border)"
                    el.style.color = "var(--muted)"
                    el.style.background = "var(--card)"
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav column */}
          <div>
            <div style={{
              fontSize: ".7rem", color: "var(--cyan)", fontWeight: 700,
              letterSpacing: 1.5, textTransform: "uppercase", marginBottom: "1.5rem",
            }}>
              Navigation
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
              {NAV_LINKS.map(link => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    textAlign: "left", padding: 0,
                    color: "var(--muted)", fontSize: ".88rem",
                    fontFamily: "inherit",
                    transition: "color .2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--white)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact column */}
          <div>
            <div style={{
              fontSize: ".7rem", color: "var(--cyan)", fontWeight: 700,
              letterSpacing: 1.5, textTransform: "uppercase", marginBottom: "1.5rem",
            }}>
              Get In Touch
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <div style={{ fontSize: ".7rem", color: "var(--muted)", marginBottom: ".25rem" }}>Email</div>
                <a href="mailto:hello@axletechnology.in" style={{ color: "var(--white-85)", fontSize: ".88rem", textDecoration: "none" }}>
                  hello@axletechnology.in
                </a>
              </div>
              <div>
                <div style={{ fontSize: ".7rem", color: "var(--muted)", marginBottom: ".25rem" }}>Location</div>
                <span style={{ color: "var(--white-85)", fontSize: ".88rem" }}>Chennai, Tamil Nadu, India</span>
              </div>
              <div>
                <div style={{ fontSize: ".7rem", color: "var(--muted)", marginBottom: ".5rem" }}>Ready to start?</div>
                <button
                  onClick={() => scrollTo("#contact")}
                  className="btn-primary shine"
                  style={{ padding: ".65rem 1.5rem", borderRadius: 8, fontSize: ".85rem" }}
                >
                  <span>Start a Project →</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: "2rem", flexWrap: "wrap", gap: "1rem",
        }}>
          <div style={{ fontSize: ".78rem", color: "var(--muted)" }}>
            © {new Date().getFullYear()} Axle Technology. All rights reserved.
            {" "}Founded by{" "}
            <span style={{ color: "var(--white-60)" }}>Abishekraj A</span>.
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: ".5rem",
            fontSize: ".75rem", color: "var(--muted)",
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "var(--cyan)",
              animation: "pulse-ring 2s ease-out infinite",
              display: "inline-block",
            }} />
            Built with Next.js · Deployed on Vercel
          </div>
        </div>
      </div>
    </footer>
  )
}
