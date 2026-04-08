"use client";

const degrees = [
  {
    emoji: "🎓",
    title: "MSc Data Science",
    university: "Università degli Studi di Napoli Federico II",
    location: "Naples, Italy",
    year: "2027 (expected)",
    color: "#818cf8",
  },
  {
    emoji: "🎓",
    title: "BSc Software Engineering",
    university: "Sir Syed University of Engineering & Technology",
    location: "Karachi, Pakistan",
    year: "2024",
    color: "#00d4b4",
  },
];

const certs = [
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", tag: "CLOUD", color: "#fb923c", emoji: "☁️" },
  { title: "IBM Data Engineering Professional Certificate", issuer: "IBM / Coursera", tag: "DATA ENG", color: "#818cf8", emoji: "🗄️" },
  { title: "Meta Front-End Developer Certificate", issuer: "Meta / Coursera", tag: "FRONTEND", color: "#3b82f6", emoji: "🔷" },
  { title: "React.js – The Complete Guide", issuer: "Udemy · Maximilian Schwarzmüller", tag: "REACT", color: "#00d4b4", emoji: "⚛️" },
  { title: "React Native – The Practical Guide", issuer: "Udemy · Maximilian Schwarzmüller", tag: "MOBILE", color: "#34d399", emoji: "📱" },
  { title: "Next.js & React – The Complete Guide", issuer: "Udemy · Maximilian Schwarzmüller", tag: "NEXT.JS", color: "#f0f0f0", emoji: "▲" },
  { title: "Python for Data Science & ML Bootcamp", issuer: "Udemy · Jose Portilla", tag: "DATA SCI", color: "#ffd166", emoji: "🐍" },
  { title: "Deep Learning Specialization", issuer: "DeepLearning.AI · Andrew Ng", tag: "ML / AI", color: "#a78bfa", emoji: "🧠" },
  { title: "Google Project Management Certificate", issuer: "Google / Coursera", tag: "PM", color: "#f472b6", emoji: "📋" },
  { title: "TypeScript – The Complete Developer's Guide", issuer: "Udemy · Stephen Grider", tag: "TYPESCRIPT", color: "#22d3ee", emoji: "🔷" },
  { title: "Node.js, Express & MongoDB Bootcamp", issuer: "Udemy · Jonas Schmedtmann", tag: "BACKEND", color: "#4ade80", emoji: "🌿" },
  { title: "SQL & Database Design Certification", issuer: "Codecademy / freeCodeCamp", tag: "DATABASE", color: "#f97316", emoji: "🗃️" },
];

export default function Certifications() {
  return (
    <section id="certifications" style={{
      padding: "7rem 3rem",
      maxWidth: "1300px", margin: "0 auto",
    }}>
      <div style={{ marginBottom: "4rem" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          fontFamily: "'Space Mono', monospace", fontSize: "0.75rem",
          letterSpacing: "3px", textTransform: "uppercase", color: "var(--teal)",
          marginBottom: "1rem",
        }}>
          <span style={{ display: "block", width: "32px", height: "2px", background: "var(--teal)" }} />
          Credentials
        </div>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "2px",
          color: "var(--text)", marginBottom: "0.8rem",
        }}>Academia & Certs</h2>
        <p style={{ color: "var(--muted)", maxWidth: "520px", lineHeight: 1.8 }}>
          Academic background and industry-recognized credentials spanning frontend, mobile, data engineering, ML, cloud, and project management.
        </p>
      </div>

      {/* Degree Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "1.2rem",
        marginBottom: "3rem",
      }}>
        {degrees.map((deg) => (
          <div key={deg.title}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "1.6rem",
              transition: "transform 0.2s, border-color 0.2s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
              (e.currentTarget as HTMLDivElement).style.borderColor = deg.color + "44";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
            }}
          >
            <div style={{ fontSize: "1.6rem", marginBottom: "0.8rem" }}>{deg.emoji}</div>
            <p style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginBottom: "4px" }}>{deg.title}</p>
            <p style={{ fontStyle: "italic", fontSize: "0.85rem", color: "var(--text)", opacity: 0.8, marginBottom: "6px" }}>{deg.university}</p>
            <p style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "0.5px",
            }}>{deg.location} · {deg.year}</p>
          </div>
        ))}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1.2rem",
      }}>
        {certs.map((cert) => (
          <div key={cert.title}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "1.4rem",
              display: "flex", alignItems: "flex-start", gap: "1rem",
              transition: "transform 0.2s, border-color 0.2s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
              (e.currentTarget as HTMLDivElement).style.borderColor = cert.color + "44";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
            }}
          >
            <div style={{
              width: "42px", height: "42px", flexShrink: 0,
              borderRadius: "10px",
              background: cert.color + "18",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.2rem",
            }}>{cert.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                <span style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.6rem", letterSpacing: "1.5px",
                  color: cert.color, fontWeight: 700,
                  border: `1px solid ${cert.color}44`,
                  borderRadius: "3px", padding: "1px 6px",
                }}>{cert.tag}</span>
              </div>
              <p style={{
                fontSize: "0.88rem", fontWeight: 600,
                color: "var(--text)", lineHeight: 1.4, marginBottom: "4px",
              }}>{cert.title}</p>
              <p style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.72rem", color: "var(--muted)",
              }}>{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #certifications { padding: 5rem 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
