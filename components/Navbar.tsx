"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "1rem 3rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(5,12,14,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <a href="#hero" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "1.2rem", fontWeight: 700,
          color: "var(--teal)", letterSpacing: "1px",
        }}>BK<span style={{ color: "var(--pink)" }}>.</span></span>
      </a>

      {/* Desktop Links */}
      <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", alignItems: "center" }}
          className="nav-desktop">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} style={{
              color: "var(--muted)", textDecoration: "none", fontSize: "0.88rem",
              fontWeight: 500, letterSpacing: "1px", textTransform: "uppercase",
              transition: "color 0.2s", fontFamily: "'Space Mono', monospace",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--teal)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
            >{l.label}</a>
          </li>
        ))}
        <li>
          <a href="mailto:bisham495@gmail.com" style={{
            background: "transparent",
            border: "1px solid var(--teal)",
            color: "var(--teal)", padding: "0.45rem 1.2rem",
            borderRadius: "4px", fontSize: "0.82rem",
            fontFamily: "'Space Mono', monospace",
            textDecoration: "none", letterSpacing: "1px",
            textTransform: "uppercase", transition: "all 0.2s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "var(--teal)";
            e.currentTarget.style.color = "#050c0e";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--teal)";
          }}
          >Hire Me</a>
        </li>
      </ul>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
