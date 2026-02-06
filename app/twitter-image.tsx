import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Pravallika Annapareddy - Full-Stack Software Developer"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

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
          backgroundColor: "#0a0d1f",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(99, 102, 241, 0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
            padding: "60px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
              backgroundClip: "text",
              color: "transparent",
              textAlign: "center",
              letterSpacing: "-0.02em",
            }}
          >
            Pravallika Annapareddy
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#e0e7ff",
              textAlign: "center",
              fontWeight: 500,
            }}
          >
            Full-Stack Software Developer
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#a5b4fc",
              textAlign: "center",
              maxWidth: "700px",
              lineHeight: 1.4,
            }}
          >
            Building scalable SaaS & FinTech applications
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
