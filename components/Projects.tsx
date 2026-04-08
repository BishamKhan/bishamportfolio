"use client";
import { useState } from "react";

const projects = [
  {
    num: "01",
    title: "QistBazaar – Installment Shopping App",
    category: "E-COMMERCE · MOBILE",
    desc: "A multi-vendor installment-based e-commerce mobile app featuring 50+ UI screens, real-time Redux state, cart, checkout, and order management supporting 1,000+ product records. Reduced screen load time by 1.8s.",
    stack: ["React Native", "Redux Toolkit", "Node.js", "Express.js", "REST API"],
    github:"https://play.google.com/store/apps/details?id=com.tech.qistbazar&hl=en",
    color: "#00d4b4",
    metrics: ["50+ screens", "1.8s load reduction", "30% startup boost"],
  },
  {
    num: "02",
    title: "Clikkle – HR Management Dashboard",
    category: "HR SAAS · WEB",
    desc: "Full-featured HR platform for 100–500 employee orgs covering attendance, performance metrics, and automated subscription billing via Stripe API. RBAC with dynamic routing doubled navigation efficiency.",
    stack: ["React.js", "Python", "Stripe API", "RBAC", "Node.js"],
    github:"https://clikkle.com/",
    color: "#ff3ea5",
    metrics: ["90% billing automation", "2x nav efficiency", "500 employees"],
  },
  {
    num: "03",
    title: "App.Majai – AI Ad Generation Platform",
    category: "AI PLATFORM · FULL-STACK",
    desc: "AI-powered advertisement creation with real-time preview and direct publishing to 5+ social platforms via OAuth 2.0. Engineered a sub-10s design-to-export pipeline, reducing ad creation time by 80%.",
    stack: ["Next.js", "Python", "Google API", "Facebook API", "OAuth 2.0"],
    github:"https://ai-ads-management-crm.vercel.app/",
    color: "#ffd166",
    metrics: ["80% time reduction", "5+ platforms", "sub-10s pipeline"],
  },
  {
    num: "04",
    title: "MarketHub – Multi-Vendor Marketplace",
    category: "MARKETPLACE · FULL-STACK",
    desc: "A full-stack multi-vendor marketplace built with Next.js 15 and TypeScript. Responsive product grids, vendor dashboards, cart, Stripe checkout, and real-time inventory management.",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "shadcn/ui", "MongoDB"],
    color: "#a78bfa",
    github: "https://market-hub-frontend-ten.vercel.app/",
    metrics: ["Multi-vendor", "Stripe checkout", "Real-time inventory"],
  },
  {
    num: "05",
    title: "ChatApp – Real-Time Chat Application",
    category: "REAL-TIME · FULL-STACK",
    desc: "Feature-rich real-time chat application with WebSocket-based messaging, private and group chats, file sharing, typing indicators, online presence detection, and JWT-based authentication.",
    stack: ["Next.js", "Node.js", "Socket.io", "MongoDB", "JWT"],
    color: "#34d399",
    github: "https://github.com/BishamKhan",
    metrics: ["Real-time messaging", "Group & private chats", "File sharing"],
  },
  {
    num: "06",
    title: "Enterprise SSR Dashboard",
    category: "ENTERPRISE · WEB",
    desc: "Large-scale enterprise web application with server-side rendering, advanced data filtering, pagination, and search. Improved load performance by 70% and query processing time by 40% across high-traffic views.",
    stack: ["Next.js", "React.js", "TypeScript", "SSR/SSG", "REST API"],
    color: "#fb923c",
    metrics: ["70% perf gain", "40% query reduction", "High-traffic"],
  },
  {
    num: "07",
    title: "Statistical Learning & EDA Toolkit",
    category: "DATA SCIENCE · ML",
    desc: "Comprehensive EDA and statistical modeling toolkit covering probability distributions, CLT, PCA, K-Means clustering, and regularization methods: Lasso, Ridge, and Elastic Net with visual analysis.",
    stack: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn"],
    color: "#818cf8",
    github: "https://github.com/BishamKhan",
    metrics: ["PCA & clustering", "Ridge/Lasso/Elastic Net", "Visual dashboards"],
  },
  {
    num: "08",
    title: "Subscription Billing Automation",
    category: "FINTECH · FULL-STACK",
    desc: "Automated subscription management system with Stripe integration, webhook handling, retry logic, and payment failure recovery. Reduced manual billing processing by 90% and eliminated payment errors.",
    stack: ["React.js", "Node.js", "Stripe API", "Webhooks", "MongoDB"],
    color: "#f472b6",
    metrics: ["90% automation", "Zero payment errors", "Webhook handlers"],
  },
  {
    num: "09",
    title: "OAuth 2.0 Auth & RBAC System",
    category: "SECURITY · FULL-STACK",
    desc: "Production-ready authentication and role-based access control system with OAuth 2.0, JWT, secure token refresh, multi-tenant support, and permission-based dynamic routing for enterprise applications.",
    stack: ["Node.js", "Express.js", "OAuth 2.0", "JWT", "MongoDB"],
    color: "#22d3ee",
    github: "https://github.com/BishamKhan",
    metrics: ["Multi-tenant", "JWT refresh", "Permission routing"],
  },
  {
    num: "10",
    title: "CI/CD Pipeline & Component Library",
    category: "DEVOPS · TOOLING",
    desc: "Modular reusable UI component library with automated testing, Storybook documentation, and GitHub Actions CI/CD pipeline. Reduced new feature development time by 35% and layout defects by 50%.",
    stack: ["React.js", "GitHub Actions", "Jest", "Storybook", "Figma"],
    color: "#4ade80",
    github: "https://github.com/BishamKhan",
    metrics: ["35% faster dev", "50% fewer defects", "Automated CI/CD"],
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" style={{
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
          Portfolio
        </div>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "2px",
          color: "var(--text)", marginBottom: "0.8rem",
        }}>Featured Projects</h2>
        <p style={{ color: "var(--muted)", maxWidth: "520px", lineHeight: 1.8 }}>
          Production-grade projects across mobile apps, SaaS platforms, AI tools, and data science.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
        gap: "1.5rem",
      }}>
        {projects.map((p, i) => (
          <div
            key={p.num}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: "var(--card)",
              border: `1px solid ${hovered === i ? p.color + "44" : "var(--border)"}`,
              borderRadius: "16px",
              padding: "2rem",
              position: "relative", overflow: "hidden",
              transition: "transform 0.25s, border-color 0.25s",
              transform: hovered === i ? "translateY(-5px)" : "translateY(0)",
              display: "flex", flexDirection: "column",
              cursor: "default",
            }}
          >
            {/* Top accent bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "2px",
              background: `linear-gradient(90deg, ${p.color}00, ${p.color}, ${p.color}00)`,
              opacity: hovered === i ? 1 : 0.4,
              transition: "opacity 0.25s",
            }} />

            {/* Num + category */}
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", marginBottom: "1rem",
            }}>
              <span style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.72rem",
                letterSpacing: "2px", color: p.color, fontWeight: 700,
              }}>{p.num}</span>
              <span style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.65rem",
                letterSpacing: "1.5px", color: "var(--muted)",
                border: "1px solid var(--border)", borderRadius: "4px",
                padding: "2px 8px",
              }}>{p.category}</span>
            </div>

            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1.05rem", fontWeight: 700,
              color: "var(--text)", marginBottom: "0.7rem", lineHeight: 1.3,
            }}>{p.title}</h3>

            <p style={{
              fontSize: "0.86rem", color: "var(--muted)",
              lineHeight: 1.7, marginBottom: "1.2rem", flex: 1,
            }}>{p.desc}</p>

            {/* Metrics */}
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "1rem" }}>
              {p.metrics.map((m) => (
                <span key={m} style={{
                  fontSize: "0.72rem", padding: "3px 8px",
                  borderRadius: "4px",
                  background: p.color + "14",
                  color: p.color,
                  fontFamily: "'Space Mono', monospace",
                }}>{m}</span>
              ))}
            </div>

            {/* Stack */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1.2rem" }}>
              {p.stack.map((s) => (
                <span key={s} style={{
                  fontSize: "0.75rem", padding: "3px 9px", borderRadius: "4px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "var(--muted)",
                  fontFamily: "'Space Mono', monospace",
                }}>{s}</span>
              ))}
            </div>

            {/* Links */}
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                fontSize: "0.8rem", color: p.color, textDecoration: "none",
                fontFamily: "'Space Mono', monospace",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >↗ View</a>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects { padding: 5rem 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
