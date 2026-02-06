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
            gap: "24px",
            padding: "80px",
          }}
        >
          <div
            style={{
              fontSize: 72,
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
              fontSize: 36,
              color: "#e0e7ff",
              textAlign: "center",
              fontWeight: 500,
            }}
          >
            Full-Stack Software Developer
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#a5b4fc",
              textAlign: "center",
              maxWidth: "800px",
              lineHeight: 1.5,
            }}
          >
            3+ years building scalable SaaS & FinTech applications with React, Next.js, TypeScript, Python, Go, AWS
          </div>
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "32px",
            }}
          >
            {["React", "Next.js", "TypeScript", "Python", "Go", "AWS"].map((tech) => (
              <div
                key={tech}
                style={{
                  padding: "12px 24px",
                  background: "rgba(99, 102, 241, 0.2)",
                  border: "2px solid rgba(99, 102, 241, 0.3)",
                  borderRadius: "12px",
                  color: "#c7d2fe",
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
