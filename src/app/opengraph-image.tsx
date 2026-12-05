import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 80% 20%, #3b2a8a 0%, #111633 40%, #080B1F 75%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
              background: "linear-gradient(135deg,#8B5CF6,#2563EB 60%,#22D3EE)",
            }}
          >
            ZM
          </div>
          <div style={{ fontSize: 26, color: "#a5b0d6", letterSpacing: 6, textTransform: "uppercase" }}>{profile.tagline}</div>
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 40, lineHeight: 1 }}>{profile.name}</div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            marginTop: 18,
            backgroundImage: "linear-gradient(90deg,#8B5CF6,#22D3EE,#EC4899)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {profile.title}
        </div>
        <div style={{ fontSize: 28, marginTop: 30, color: "#a5b0d6" }}>{`React, Next.js, Python, Node.js and Shopify. Based in ${profile.location}`}</div>
      </div>
    ),
    size,
  );
}
