export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "2rem 3rem",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexWrap: "wrap", gap: "1rem",
    }}>
      <span style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "0.78rem", color: "var(--muted)",
      }}>
        © 2025 <span style={{ color: "var(--teal)" }}>Bisham Khan</span> · Naples, Italy
      </span>
      <span style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "1px",
      }}>
        Built with <span style={{ color: "var(--pink)" }}>Next.js</span> · TypeScript
      </span>
    </footer>
  );
}
