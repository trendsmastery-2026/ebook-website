import { ImageResponse } from "next/og";

export const alt = "Inkwell — Premium E-Books for Curious Minds";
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
          background: "linear-gradient(135deg, #eef2ff 0%, #ffffff 60%)",
          fontFamily: "sans-serif",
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
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            I
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#0f172a" }}>
            Inkwell
          </div>
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 700,
            color: "#0f172a",
            maxWidth: 900,
            lineHeight: 1.15,
          }}
        >
          E-books worth staying up late for.
        </div>
        <div style={{ fontSize: 28, color: "#475569", marginTop: 24 }}>
          Secure checkout · Instant download · Read anywhere
        </div>
      </div>
    ),
    { ...size }
  );
}
