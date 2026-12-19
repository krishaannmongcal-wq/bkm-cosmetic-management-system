"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("BKM Cosmetic application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#fbf3f7", color: "#392d36", fontFamily: "Arial, sans-serif" }}>
        <main style={{ width: "100%", maxWidth: 620, padding: 28, borderRadius: 18, background: "#fff", boxShadow: "0 12px 36px rgba(120,70,95,.12)" }}>
          <div style={{ color: "#b85d83", fontSize: 12, fontWeight: 800, letterSpacing: 2 }}>BKM COSMETIC</div>
          <h1 style={{ margin: "12px 0 8px" }}>The page encountered an error</h1>
          <p style={{ color: "#756875", lineHeight: 1.6 }}>The application stopped while loading this page. Use Try again once. If it happens again, share the error details below so the exact cause can be corrected.</p>
          <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", padding: 14, borderRadius: 10, background: "#fff5f8", color: "#8e3154", fontSize: 12 }}>{error?.message || "No error message was provided by the browser."}{error?.digest ? "\nError reference: " + error.digest : ""}{error?.stack ? "\n\nStack trace:\n" + error.stack : ""}</pre>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
            <button onClick={() => reset()} style={{ border: 0, borderRadius: 10, padding: "12px 18px", background: "#b85d83", color: "#fff", fontWeight: 700 }}>Try again</button>
            <a href="/" style={{ border: "1px solid #ead5e1", borderRadius: 10, padding: "12px 18px", color: "#70465b", textDecoration: "none" }}>Back to sign in</a>
          </div>
        </main>
      </body>
    </html>
  );
}
