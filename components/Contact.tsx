"use client"

import { useEffect, useRef, useState } from "react"

const CONTACT_ITEMS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: "Email",
    value: "hello@axletechnology.in",
    href: "mailto:hello@axletechnology.in",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.48 2 2 0 0 1 3.58 2.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: "WhatsApp / Call",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Location",
    value: "Chennai, Tamil Nadu, India",
    href: null,
  },
]

const PROJECT_TYPES = [
  "Web Application", "Mobile App", "AI / Automation",
  "Cloud & DevOps", "UI/UX Design", "Other",
]

const BUDGETS = [
  "Under ₹5L", "₹5L – ₹15L", "₹15L – ₹50L", "₹50L+", "Let's discuss",
]

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({
    name: "", email: "", company: "",
    projectType: "", budget: "", message: "",
  })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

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
    ref.current?.querySelectorAll(".reveal, .reveal-left").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    // Simulate submission — replace with real API call
    await new Promise(r => setTimeout(r, 1400))
    setSending(false)
    setSent(true)
  }

  const inputStyle = (field: string) => ({
    width: "100%",
    background: focusedField === field ? "rgba(26,108,244,0.06)" : "var(--surface)",
    border: `1px solid ${focusedField === field ? "rgba(26,108,244,0.5)" : "var(--border)"}`,
    borderRadius: 8,
    padding: ".85rem 1rem",
    color: "var(--white)",
    fontSize: ".9rem",
    fontFamily: "inherit",
    outline: "none",
    transition: "border-color .2s, background .2s",
    boxSizing: "border-box" as const,
  })

  return (
    <section id="contact" ref={ref} style={{
      background: "var(--surface)",
      padding: "8rem 2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Accent */}
      <div style={{
        position: "absolute", bottom: "10%", left: "-5%",
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(18,213,232,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div className="section-label reveal" style={{ justifyContent: "center", marginBottom: "1rem" }}>Contact</div>
          <h2 className="reveal delay-100" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 700, letterSpacing: "-0.03em",
            lineHeight: 1.05, marginBottom: "1rem",
          }}>
            Let's build something{" "}
            <span className="gradient-text-static">extraordinary.</span>
          </h2>
          <p className="reveal delay-200" style={{
            color: "var(--muted)", fontSize: "1.05rem",
            maxWidth: 500, lineHeight: 1.7, margin: "0 auto",
          }}>
            Tell us about your project. We'll get back to you within 24 hours with a clear next step.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.6fr",
          gap: "3rem",
          alignItems: "start",
        }}>

          {/* Left — Founder card + contact info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

            {/* Founder card */}
            <div className="reveal-left" style={{
              background: "var(--card)",
              border: "1px solid var(--border-mid)",
              borderRadius: 12,
              padding: "2rem",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", inset: 0,
                background: "radial-gradient(ellipse at 20% 20%, rgba(26,108,244,0.08) 0%, transparent 60%)",
                pointerEvents: "none",
              }} />

              <div style={{ position: "relative", zIndex: 1 }}>
                {/* Avatar */}
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--blue), var(--cyan))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.4rem", fontWeight: 700, color: "#fff",
                  marginBottom: "1.25rem",
                  boxShadow: "0 0 30px rgba(26,108,244,0.3)",
                }}>
                  A
                </div>

                <div style={{ marginBottom: ".25rem" }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: ".4rem",
                    background: "rgba(18,213,232,0.1)",
                    border: "1px solid rgba(18,213,232,0.2)",
                    color: "var(--cyan)", fontSize: ".65rem", fontWeight: 700,
                    letterSpacing: 1.5, textTransform: "uppercase",
                    padding: ".2rem .65rem", borderRadius: 999,
                    marginBottom: ".75rem",
                  }}>
                    <span style={{
                      width: 5, height: 5, borderRadius: "50%",
                      background: "var(--cyan)",
                      animation: "pulse-ring 2s ease-out infinite",
                    }} />
                    Available for projects
                  </span>
                </div>

                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.3rem", fontWeight: 700,
                  letterSpacing: "-0.02em", marginBottom: ".25rem",
                }}>
                  Abishekraj A
                </h3>
                <div style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: "1.25rem" }}>
                  Founder & Lead Engineer · Axle Technology
                </div>
                <p style={{ color: "var(--white-60)", fontSize: ".88rem", lineHeight: 1.7 }}>
                  I personally oversee every project. When you message us, you're talking to the person who'll architect and deliver your product.
                </p>
              </div>

              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: "linear-gradient(90deg, var(--blue)80, var(--cyan)80, transparent)",
              }} />
            </div>

            {/* Contact items */}
            <div className="reveal-left delay-100" style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              overflow: "hidden",
            }}>
              {CONTACT_ITEMS.map((item, i) => (
                <div key={item.label} style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  padding: "1.25rem 1.5rem",
                  borderBottom: i < CONTACT_ITEMS.length - 1 ? "1px solid var(--border)" : "none",
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 8,
                    background: "rgba(26,108,244,0.1)",
                    border: "1px solid rgba(26,108,244,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--blue-light)", flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: ".7rem", color: "var(--muted)", fontWeight: 600, letterSpacing: .5, marginBottom: ".2rem" }}>
                      {item.label}
                    </div>
                    {item.href ? (
                      <a href={item.href} style={{ color: "var(--white-85)", fontSize: ".88rem", textDecoration: "none" }}>
                        {item.value}
                      </a>
                    ) : (
                      <span style={{ color: "var(--white-85)", fontSize: ".88rem" }}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Response time */}
            <div className="reveal-left delay-200" style={{
              background: "rgba(18,213,232,0.05)",
              border: "1px solid rgba(18,213,232,0.12)",
              borderRadius: 8, padding: "1rem 1.25rem",
              display: "flex", alignItems: "center", gap: ".75rem",
            }}>
              <span style={{ fontSize: "1.2rem" }}>⚡</span>
              <div style={{ fontSize: ".82rem", color: "var(--white-60)", lineHeight: 1.5 }}>
                <strong style={{ color: "var(--cyan)" }}>Avg. response: &lt;4 hours</strong>
                <br />We reply fast because we actually want your project.
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="reveal" style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "2.5rem",
            position: "relative",
          }}>
            {sent ? (
              <div style={{
                textAlign: "center",
                padding: "4rem 2rem",
                display: "flex", flexDirection: "column",
                alignItems: "center", gap: "1.5rem",
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: "rgba(18,213,232,0.12)",
                  border: "1px solid rgba(18,213,232,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.75rem",
                }}>
                  ✓
                </div>
                <div>
                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem", fontWeight: 700,
                    letterSpacing: "-0.02em", marginBottom: ".5rem",
                  }}>
                    Message sent!
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.7 }}>
                    Abishekraj will review your project details and get back to you within 24 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: ".75rem", color: "var(--muted)", fontWeight: 600, letterSpacing: .5, marginBottom: ".4rem" }}>
                      Your Name *
                    </label>
                    <input
                      name="name" required
                      value={form.name} onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="John Smith"
                      style={inputStyle("name")}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: ".75rem", color: "var(--muted)", fontWeight: 600, letterSpacing: .5, marginBottom: ".4rem" }}>
                      Email Address *
                    </label>
                    <input
                      name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="john@company.com"
                      style={inputStyle("email")}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: ".75rem", color: "var(--muted)", fontWeight: 600, letterSpacing: .5, marginBottom: ".4rem" }}>
                    Company / Startup Name
                  </label>
                  <input
                    name="company"
                    value={form.company} onChange={handleChange}
                    onFocus={() => setFocusedField("company")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your company"
                    style={inputStyle("company")}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: ".75rem", color: "var(--muted)", fontWeight: 600, letterSpacing: .5, marginBottom: ".4rem" }}>
                      Project Type
                    </label>
                    <select
                      name="projectType"
                      value={form.projectType} onChange={handleChange}
                      onFocus={() => setFocusedField("projectType")}
                      onBlur={() => setFocusedField(null)}
                      style={{ ...inputStyle("projectType"), cursor: "pointer" }}
                    >
                      <option value="">Select type</option>
                      {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: ".75rem", color: "var(--muted)", fontWeight: 600, letterSpacing: .5, marginBottom: ".4rem" }}>
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={form.budget} onChange={handleChange}
                      onFocus={() => setFocusedField("budget")}
                      onBlur={() => setFocusedField(null)}
                      style={{ ...inputStyle("budget"), cursor: "pointer" }}
                    >
                      <option value="">Select budget</option>
                      {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: ".75rem", color: "var(--muted)", fontWeight: 600, letterSpacing: .5, marginBottom: ".4rem" }}>
                    Tell us about your project *
                  </label>
                  <textarea
                    name="message" required rows={5}
                    value={form.message} onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Describe your idea, goals, and any technical details. The more context, the better."
                    style={{ ...inputStyle("message"), resize: "vertical", minHeight: 120 }}
                  />
                </div>

                <button
                  type="submit" disabled={sending}
                  className="btn-primary shine"
                  style={{
                    padding: "1rem", borderRadius: 8,
                    fontSize: "1rem", width: "100%",
                    opacity: sending ? 0.7 : 1,
                    cursor: sending ? "not-allowed" : "pointer",
                  }}
                >
                  <span>{sending ? "Sending..." : "Send Message →"}</span>
                </button>

                <p style={{ fontSize: ".75rem", color: "var(--muted)", textAlign: "center", lineHeight: 1.5 }}>
                  By submitting, you agree to be contacted about your project. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
