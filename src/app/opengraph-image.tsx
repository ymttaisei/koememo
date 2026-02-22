import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "KoeMemo — 喋るだけで、考えがまとまる。";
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              backgroundColor: "#e11d48",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
            }}
          >
            🎙️
          </div>
          <div style={{ fontSize: 56, fontWeight: 700 }}>KoeMemo</div>
        </div>
        <div
          style={{
            fontSize: 36,
            opacity: 0.9,
            textAlign: "center",
            maxWidth: 800,
            marginBottom: "16px",
          }}
        >
          喋るだけで、考えがまとまる。
        </div>
        <div
          style={{
            fontSize: 24,
            opacity: 0.5,
            textAlign: "center",
          }}
        >
          声メモAIサービス
        </div>
      </div>
    ),
    { ...size },
  );
}
