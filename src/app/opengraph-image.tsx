import { ImageResponse } from "next/og";

export const alt =
  "Daksh Saini — Full-Stack Developer building software that solves real-world problems";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#101522",
          color: "#ffffff",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -170,
            right: -110,
            width: 540,
            height: 540,
            borderRadius: 999,
            backgroundColor: "#7546E8",
            opacity: 0.24,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -40,
            right: 90,
            width: 300,
            height: 300,
            borderRadius: 999,
            border: "1px solid rgba(167,139,250,0.28)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -210,
            left: -140,
            width: 460,
            height: 460,
            borderRadius: 999,
            backgroundColor: "#A78BFA",
            opacity: 0.1,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: 3,
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>DAKSH SAINI</span>
          <span>PORTFOLIO / 2026</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <span
            style={{
              fontSize: 20,
              letterSpacing: 3,
              color: "#A78BFA",
              marginBottom: 22,
            }}
          >
            FULL-STACK DEVELOPER · SOFTWARE ENGINEER
          </span>
          <span
            style={{
              fontSize: 62,
              lineHeight: 1.08,
              letterSpacing: -2,
              fontWeight: 600,
            }}
          >
            Building software that solves real-world problems.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 18,
            color: "rgba(255,255,255,0.6)",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 26,
          }}
        >
          <span>React</span>
          <span style={{ color: "#7546E8" }}>·</span>
          <span>Node.js</span>
          <span style={{ color: "#7546E8" }}>·</span>
          <span>PostgreSQL</span>
          <span style={{ color: "#7546E8" }}>·</span>
          <span>Laravel</span>
          <span style={{ color: "#7546E8" }}>·</span>
          <span>Gemini API</span>
          <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.35)" }}>
            Driven by curiosity, defined by execution.
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
