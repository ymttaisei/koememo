import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = siteConfig.descriptionJa;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
          padding: "60px",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, marginBottom: 20 }}>
          {siteConfig.nameJa}
        </div>
        <div
          style={{
            fontSize: 32,
            opacity: 0.7,
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          {siteConfig.descriptionJa}
        </div>
      </div>
    ),
    { ...size },
  );
}
