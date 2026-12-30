import { ImageResponse } from "next/og";

export const alt = "paste — developer code sharing";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f0f0f",
          color: "#f5f5f5",
          padding: "72px",
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        {/* Subtle border frame */}
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "20px",
            display: "flex",
          }}
        />

        {/* Brand mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              backgroundColor: "#141414",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            &gt;_
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#a1a1aa",
              letterSpacing: "-0.02em",
            }}
          >
            paste.himanshugunwant.com
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.04em",
              color: "#ffffff",
            }}
          >
            Minimal code sharing for developers.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#a1a1aa",
              lineHeight: 1.4,
            }}
          >
            Syntax highlighting · Revision diffing · Argon2id encryption · Collections
          </div>
        </div>

        {/* Footer badges */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "18px", color: "#71717a" }}>
          <span>Fast</span>
          <span>·</span>
          <span>Private by default</span>
          <span>·</span>
          <span>Built by Himanshu Gunwant</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
