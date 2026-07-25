import { ImageResponse } from "next/og";

export const alt = "Vermilion Press — E-Books Bound in Ink & Legend";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "#150e0c",
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 15% 0%, rgba(225,68,42,0.35), transparent 60%), radial-gradient(ellipse 50% 40% at 100% 30%, rgba(201,162,39,0.25), transparent 60%)",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#e1442a",
              border: "2px solid #efe6d3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#efe6d3",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            V
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#efe6d3" }}>
            Vermilion Press
          </div>
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 700,
            color: "#efe6d3",
            maxWidth: 920,
            lineHeight: 1.15,
          }}
        >
          Stories that earn their ink.
        </div>
        <div style={{ fontSize: 26, color: "#cdbfa0", marginTop: 24, fontFamily: "sans-serif" }}>
          Secure enquiry · Instant download · 15% off your first order
        </div>
      </div>
    ),
    { ...size }
  );
}
