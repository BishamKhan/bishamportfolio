"use client";

const techStack = [
  {
    category: "Frontend",
    color: "#00d4b4",
    items: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 93 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Redux Toolkit", level: 87 },
    ],
  },
  {
    category: "Mobile",
    color: "#ff3ea5",
    items: [
      { name: "React Native", level: 90 },
      { name: "Kotlin (Android)", level: 72 },
      { name: "Mobile Perf Opt.", level: 85 },
      { name: "Cross-platform", level: 88 },
    ],
  },
  {
    category: "Backend & APIs",
    color: "#ffd166",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 83 },
      { name: "REST APIs", level: 92 },
      { name: "MongoDB", level: 80 },
      { name: "OAuth 2.0", level: 82 },
      { name: "Stripe API", level: 85 },
    ],
  },
  {
    category: "Data Engineering",
    color: "#a78bfa",
    items: [
      { name: "Python", level: 85 },
      { name: "Pandas / NumPy", level: 82 },
      { name: "Scikit-learn", level: 78 },
      { name: "ETL Pipelines", level: 75 },
      { name: "PCA / Clustering", level: 76 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    category: "Project Management",
    color: "#34d399",
    items: [
      { name: "Agile / Scrum", level: 93 },
      { name: "JIRA", level: 90 },
      { name: "Sprint Planning", level: 92 },
      { name: "SOW Drafting", level: 88 },
      { name: "Stakeholder Mgmt", level: 90 },
      { name: "Risk Mitigation", level: 85 },
    ],
  },
  {
    category: "Tools & DevOps",
    color: "#fb923c",
    items: [
      { name: "Git / GitHub", level: 92 },
      { name: "Figma", level: 80 },
      { name: "CI/CD", level: 78 },
      { name: "Docker", level: 70 },
      { name: "shadcn/ui", level: 88 },
      { name: "Ant Design", level: 85 },
    ],
  },
];

const tagsRow1 = [
  "JavaScript", "TypeScript", "React.js", "Next.js", "React Native",
  "Node.js", "Express.js", "Python", "MongoDB", "Redux",
  "Tailwind CSS", "MUI", "REST APIs", "OAuth 2.0", "Stripe", "Figma",
  "shadcn/ui", "GraphQL", "Webpack", "Sockets",
];

const tagsRow2 = [
  "Git", "Docker", "JIRA", "Agile", "Scrum",
  "Pandas", "NumPy", "Scikit-learn", "SQL", "SQLite", "PostgreSQL",
  "AWS", "GitHub", "Power BI", "CI/CD", "Kotlin",
  "Angular", "Java", "C++", "HTML/CSS",
];

export default function Skills() {
  return (
    <section id="skills" style={{
      padding: "7rem 3rem",
      maxWidth: "1300px", margin: "0 auto",
    }}>
      {/* Header */}
      <div style={{ marginBottom: "4rem" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          fontFamily: "'Space Mono', monospace", fontSize: "0.75rem",
          letterSpacing: "3px", textTransform: "uppercase", color: "var(--teal)",
          marginBottom: "1rem",
        }}>
          <span style={{ display: "block", width: "32px", height: "2px", background: "var(--teal)" }} />
          Tools & Technologies
        </div>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "2px",
          color: "var(--text)", marginBottom: "0.8rem",
        }}>My Tech Stack</h2>
        <p style={{ color: "var(--muted)", maxWidth: "520px", lineHeight: 1.8 }}>
          A full-spectrum stack refined across 3+ years of production development in web, mobile, data, and management.
        </p>
      </div>

      {/* Cards grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "1.5rem",
        marginBottom: "4rem",
      }}>
        {techStack.map((cat) => (
          <div key={cat.category} style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            padding: "1.8rem",
            transition: "transform 0.25s, border-color 0.25s",
            cursor: "default",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
            (e.currentTarget as HTMLDivElement).style.borderColor = cat.color + "44";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
            (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
          }}
          >
            {/* Category header */}
            <div style={{
              display: "flex", alignItems: "center", gap: "10px",
              marginBottom: "1.5rem",
            }}>
              <span style={{
                display: "block", width: "10px", height: "10px",
                borderRadius: "3px", background: cat.color, flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.78rem", letterSpacing: "2px",
                textTransform: "uppercase", color: cat.color, fontWeight: 700,
              }}>{cat.category}</span>
            </div>

            {/* Skill bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {cat.items.map((item) => (
                <div key={item.name}>
                  <div style={{
                    display: "flex", justifyContent: "space-between",
                    marginBottom: "5px",
                  }}>
                    <span style={{ fontSize: "0.85rem", color: "var(--text)" }}>{item.name}</span>
                    <span style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.72rem", color: "var(--muted)",
                    }}>{item.level}%</span>
                  </div>
                  <div style={{
                    height: "3px", background: "rgba(255,255,255,0.06)",
                    borderRadius: "3px", overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%", width: `${item.level}%`,
                      background: `linear-gradient(90deg, ${cat.color}88, ${cat.color})`,
                      borderRadius: "3px",
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Scrolling tag marquee */}
      <div style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "2rem 0",
        overflow: "hidden",
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: "0.72rem",
          letterSpacing: "2px", color: "var(--muted)",
          textTransform: "uppercase", marginBottom: "1.4rem",
          paddingLeft: "2rem",
        }}>// all technologies</div>

        {/* Row 1 — scrolls left */}
        <div style={{ overflow: "hidden", marginBottom: "10px" }}>
          <div className="marquee-track marquee-left">
            {[...tagsRow1, ...tagsRow1].map((tag, i) => (
              <span key={i} className="marquee-tag" style={{
                color: i % 4 === 0 ? "var(--teal)" : i % 4 === 1 ? "var(--pink)" : i % 4 === 2 ? "var(--yellow)" : "#a78bfa",
                borderColor: i % 4 === 0 ? "rgba(0,212,180,0.3)" : i % 4 === 1 ? "rgba(255,62,165,0.3)" : i % 4 === 2 ? "rgba(255,209,102,0.3)" : "rgba(167,139,250,0.3)",
              }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div style={{ overflow: "hidden" }}>
          <div className="marquee-track marquee-right">
            {[...tagsRow2, ...tagsRow2].map((tag, i) => (
              <span key={i} className="marquee-tag" style={{
                color: i % 4 === 0 ? "#34d399" : i % 4 === 1 ? "var(--teal)" : i % 4 === 2 ? "#a78bfa" : "var(--yellow)",
                borderColor: i % 4 === 0 ? "rgba(52,211,153,0.3)" : i % 4 === 1 ? "rgba(0,212,180,0.3)" : i % 4 === 2 ? "rgba(167,139,250,0.3)" : "rgba(255,209,102,0.3)",
              }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .marquee-track {
          display: flex;
          gap: 10px;
          width: max-content;
          padding: 4px 0;
        }
        .marquee-left {
          animation: scroll-left 30s linear infinite;
        }
        .marquee-right {
          animation: scroll-right 28s linear infinite;
        }
        .marquee-tag {
          font-family: 'Space Mono', monospace;
          font-size: 0.78rem;
          padding: 5px 14px;
          border-radius: 4px;
          border: 1px solid;
          background: rgba(255,255,255,0.02);
          white-space: nowrap;
          flex-shrink: 0;
        }
        @keyframes scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @media (max-width: 768px) {
          #skills { padding: 5rem 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
