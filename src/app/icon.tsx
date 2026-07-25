import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#e1442a",
          border: "2px solid #efe6d3",
          borderRadius: 6,
          color: "#efe6d3",
          fontSize: 18,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        V
      </div>
    ),
    { ...size }
  );
}
