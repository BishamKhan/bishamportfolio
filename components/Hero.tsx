"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const statusLines = [
  { key: "studying", value: '"MSc Data Science, Federico II"', color: "#ffd166" },
  { key: "stack", value: '["React", "Next.js", "React Native"]', color: "#ffd166" },
  { key: "prev_role", value: '"TPM @ DigiTrends"', color: "#ffd166" },
  { key: "location", value: '"Naples, Italy"', color: "#ffd166" },
  { key: "status", value: '"building things"', color: "#ffd166" },
];

const tags = ["+ FULL-STACK", "/", "MOBILE DEV", "/", "REACT NATIVE", "/", "DATA ENGINEERING", "/", "NEXT.JS"];

function TerminalCard() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [typed, setTyped] = useState("");
  const fullCmd = "cat status.json";

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(fullCmd.slice(0, i));
      if (i >= fullCmd.length) {
        clearInterval(t);
        let line = 0;
        const lt = setInterval(() => {
          line++;
          setVisibleLines(line);
          if (line >= statusLines.length + 2) clearInterval(lt);
        }, 180);
      }
    }, 60);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      background: "var(--bg3)",
      border: "1px solid var(--border)",
      borderRadius: "12px",
      overflow: "hidden",
      fontFamily: "'Space Mono', monospace",
      fontSize: "0.82rem",
      minWidth: "340px",
      maxWidth: "420px",
      width: "100%",
    }}>
      {/* Terminal header */}
      <div style={{
        display: "flex", alignItems: "center", gap: "7px",
        padding: "10px 16px",
        borderBottom: "1px solid var(--border)",
        background: "rgba(0,0,0,0.3)",
      }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", display: "block" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e", display: "block" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", display: "block" }} />
        <span style={{ marginLeft: "auto", color: "var(--muted)", fontSize: "0.75rem" }}>status.json</span>
      </div>
      {/* Terminal body */}
      <div style={{ padding: "1.2rem 1.4rem", lineHeight: 1.8 }}>
        <div style={{ color: "var(--teal)" }}>
          $ <span style={{ color: "var(--text)" }}>{typed}</span>
          <span style={{ borderRight: "2px solid var(--teal)", animation: "blink 1s infinite" }}>&nbsp;</span>
        </div>
        {visibleLines >= 1 && (
          <div style={{ color: "var(--muted)", marginTop: "4px" }}>{"{"}</div>
        )}
        {statusLines.map((line, i) =>
          visibleLines >= i + 2 ? (
            <div key={line.key} style={{ paddingLeft: "1.2rem" }}>
              <span style={{ color: "var(--teal)" }}>&quot;{line.key}&quot;</span>
              <span style={{ color: "var(--muted)" }}>: </span>
              <span style={{ color: line.color }}>{line.value}</span>
              {i < statusLines.length - 1 && <span style={{ color: "var(--muted)" }}>,</span>}
            </div>
          ) : null
        )}
        {visibleLines >= statusLines.length + 2 && (
          <>
            <div style={{ color: "var(--muted)" }}>{"}"}</div>
            <div style={{ color: "var(--teal)", marginTop: "4px" }}>$ <span style={{ borderRight: "2px solid var(--teal)", animation: "blink 1s infinite" }}>&nbsp;</span></div>
          </>
        )}
      </div>
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "7rem 3rem 4rem",
      position: "relative", overflow: "hidden",
      maxWidth: "1300px", margin: "0 auto",
    }}>
      {/* BG glow */}
      <div style={{
        position: "fixed", inset: 0, zIndex: -1,
        background: `radial-gradient(ellipse 55% 50% at 15% 50%, rgba(0,212,180,0.07) 0%, transparent 65%),
                     radial-gradient(ellipse 40% 40% at 85% 50%, rgba(255,62,165,0.05) 0%, transparent 60%)`,
        pointerEvents: "none",
      }} />
      {/* Grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: -1,
        backgroundImage: `linear-gradient(rgba(0,212,180,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,212,180,0.03) 1px, transparent 1px)`,
        backgroundSize: "50px 50px",
        pointerEvents: "none",
      }} />

      <div style={{ display: "flex", gap: "4rem", alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* LEFT COLUMN */}
        <div style={{ flex: "1 1 520px", minWidth: 0 }}>
          {/* Avatar */}
          <div style={{
            width: 110, height: 110, borderRadius: "22px",
            border: "2px solid var(--teal)",
            overflow: "hidden", marginBottom: "1.5rem",
            background: "var(--bg3)",
            boxShadow: "0 0 30px rgba(0,212,180,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
          }}>
            {/* Replace with your actual image at /public/avatar.jpg */}
            <div style={{
              width: "100%", height: "100%",
              background: "linear-gradient(135deg, rgba(0,212,180,0.2), rgba(255,62,165,0.2))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Space Mono', monospace", fontSize: "2rem",
              color: "var(--teal)", fontWeight: 700,
            }}>BK</div>
            {/* Uncomment below and add your photo at /public/avatar.jpg */}
            <Image src="/avatar2.png" alt="Bisham Khan" fill style={{ objectFit: "cover" }} />
          </div>

          {/* Tags bar */}
          <div style={{
            display: "inline-flex", alignItems: "center", flexWrap: "wrap", gap: "6px",
            background: "rgba(0,212,180,0.06)", border: "1px solid var(--border)",
            borderRadius: "6px", padding: "0.4rem 1rem",
            marginBottom: "2rem",
          }}>
            {tags.map((t, i) => (
              <span key={i} style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.72rem", letterSpacing: "1.5px",
                color: t === "/" ? "var(--muted)" : "var(--teal)",
                fontWeight: t === "/" ? 400 : 700,
              }}>{t}</span>
            ))}
          </div>

          {/* Name */}
          <div>
            <h1 style={{
              fontFamily: "'Bungee', sans-serif",
              fontSize: "clamp(4rem, 9.5vw, 7.5rem)",
              lineHeight: 1, letterSpacing: "1px",
              color: "var(--text)",
              textShadow: "0 0 40px rgba(0,212,180,0.18), 4px 4px 0px rgba(0,212,180,0.12)",
            }}>
              Bisham
            </h1>
            <h1 style={{
              fontFamily: "'Bungee', sans-serif",
              fontSize: "clamp(4rem, 9.5vw, 7.5rem)",
              lineHeight: 1, letterSpacing: "1px",
              color: "var(--pink)",
              textShadow: "0 0 40px rgba(255,62,165,0.35), 4px 4px 0px rgba(255,62,165,0.15)",
              marginBottom: "1.8rem",
            }}>
              Khan
            </h1>
          </div>

          {/* Tagline */}
          <p style={{
            color: "var(--muted)", fontSize: "1rem", lineHeight: 1.85,
            maxWidth: "520px", marginBottom: "2.5rem",
            fontStyle: "italic",
          }}>
            MSc Data Science at Federico II, Naples. BSc Software Engineering. I build
            scalable web apps, ship React Native products, manage agile teams, and write data pipelines.
          </p>

          {/* Stats */}
          <div style={{
            display: "flex", gap: "2.5rem", flexWrap: "wrap",
            marginBottom: "2.5rem",
            paddingTop: "1.5rem", borderTop: "1px solid var(--border)",
          }}>
            {[
              { num: "5+", label: "YRS EXPERIENCE" },
              { num: "10+", label: "PROJECTS" },
              { num: "70%", label: "PERF GAINS" },
              { num: "4", label: "COMPANIES" },
            ].map((s) => (
              <div key={s.label}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "2.4rem", color: "var(--teal)",
                  letterSpacing: "1px", lineHeight: 1,
                }}>{s.num}</div>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.65rem", color: "var(--muted)",
                  letterSpacing: "2px", marginTop: "4px",
                }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="#contact" style={{
              background: "var(--teal)", color: "#050c0e",
              padding: "0.75rem 2rem", borderRadius: "4px",
              fontFamily: "'Space Mono', monospace", fontSize: "0.82rem",
              fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase",
              textDecoration: "none", transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >Get in Touch</a>
            <a href="#projects" style={{
              background: "transparent",
              border: "1px solid rgba(232,244,241,0.2)",
              color: "var(--text)",
              padding: "0.75rem 2rem", borderRadius: "4px",
              fontFamily: "'Space Mono', monospace", fontSize: "0.82rem",
              letterSpacing: "2px", textTransform: "uppercase",
              textDecoration: "none", transition: "border-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--teal)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(232,244,241,0.2)"}
            >View Projects</a>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", alignItems: "flex-start" }}>
          {/* Location badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(0,212,180,0.06)", border: "1px solid var(--border)",
            borderRadius: "50px", padding: "0.5rem 1.2rem",
            fontFamily: "'Space Mono', monospace", fontSize: "0.82rem",
            color: "var(--text)",
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "block", animation: "pulse 2s infinite" }} />
            Naples, Italy
          </div>

          {/* Terminal card */}
          <TerminalCard />

          {/* Social links */}
          <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/bisham-khan-201965200", icon: "in" },
              { label: "GitHub", href: "https://github.com/BishamKhan", icon: "gh" },
              { label: "Email", href: "mailto:bisham495@gmail.com", icon: "✉" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
                display: "flex", alignItems: "center", gap: "6px",
                border: "1px solid var(--border)", borderRadius: "6px",
                padding: "0.5rem 1rem", textDecoration: "none",
                color: "var(--muted)", fontSize: "0.82rem",
                fontFamily: "'Space Mono', monospace",
                transition: "all 0.2s",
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
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @media (max-width: 900px) {
          #hero { padding: 7rem 1.5rem 4rem !important; }
        }
      `}</style>
    </section>
  );
}
