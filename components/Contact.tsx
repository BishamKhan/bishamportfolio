"use client";

export default function Contact() {
  return (
    <section id="contact" style={{
      padding: "7rem 3rem",
      maxWidth: "1300px", margin: "0 auto",
      textAlign: "center", position: "relative",
    }}>
      {/* BG glow */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,212,180,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          fontFamily: "'Space Mono', monospace", fontSize: "0.75rem",
          letterSpacing: "3px", textTransform: "uppercase", color: "var(--teal)",
          marginBottom: "1rem",
        }}>
          <span style={{ display: "block", width: "32px", height: "2px", background: "var(--teal)" }} />
          Get In Touch
          <span style={{ display: "block", width: "32px", height: "2px", background: "var(--teal)" }} />
        </div>

        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "2px",
          color: "var(--text)", marginBottom: "1.2rem",
        }}>Let&apos;s Build Something</h2>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "2px",
          color: "var(--pink)", marginBottom: "2rem",
        }}>Together</h2>

        <p style={{
          color: "var(--muted)", maxWidth: "520px", margin: "0 auto 3rem",
          lineHeight: 1.8, fontSize: "1rem",
        }}>
          Looking for a full-stack developer, React Native engineer, or technical project manager?
          I&apos;m open to full-time roles, freelance projects, and collaborations.
        </p>

        {/* Main CTA */}
        <a href="mailto:bisham495@gmail.com" style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          background: "var(--teal)", color: "#050c0e",
          padding: "1rem 2.5rem", borderRadius: "6px",
          fontFamily: "'Space Mono', monospace", fontSize: "0.88rem",
          fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase",
          textDecoration: "none", marginBottom: "3rem",
          boxShadow: "0 0 40px rgba(0,212,180,0.2)",
          transition: "transform 0.2s, opacity 0.2s",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.opacity = "0.9";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.opacity = "1";
        }}
        >
          ✉ bisham495@gmail.com
        </a>

        {/* Social row */}
        <div style={{
          display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap",
        }}>
          {[
            { label: "LinkedIn", href: "https://www.linkedin.com/in/bisham-khan-201965200" },
            { label: "GitHub", href: "https://github.com/BishamKhan" },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
              border: "1px solid var(--border)", borderRadius: "6px",
              padding: "0.65rem 1.5rem", textDecoration: "none",
              color: "var(--muted)", fontSize: "0.85rem",
              fontFamily: "'Space Mono', monospace",
              letterSpacing: "1px", transition: "all 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "var(--teal)";
              e.currentTarget.style.color = "var(--teal)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--muted)";
            }}
            >{s.label}</a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact { padding: 5rem 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
