import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const alt = `${portfolioConfig.personal.name} — ${portfolioConfig.personal.role}`;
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
          background: "linear-gradient(135deg, #04060a 0%, #0b1220 55%, #110d20 100%)",
          padding: "64px",
          color: "#f4f7fb",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                border: "2px solid #22d3ee",
                background: "#0a0f18",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#22d3ee",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              AR
            </div>
            <div style={{ fontSize: "22px", color: "#9aa7bd" }}>
              Developer Portfolio
            </div>
          </div>

          <div
            style={{
              borderRadius: "999px",
              border: "1px solid rgba(34, 211, 238, 0.4)",
              background: "rgba(34, 211, 238, 0.1)",
              color: "#67e8f9",
              padding: "10px 20px",
              fontSize: "18px",
            }}
          >
            Available for Internships
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            {portfolioConfig.personal.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#67e8f9",
            }}
          >
            {portfolioConfig.personal.role}
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#9aa7bd",
              maxWidth: "900px",
              lineHeight: 1.45,
            }}
          >
            {portfolioConfig.personal.heroDescription}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            fontSize: "18px",
            color: "#cbd5e1",
          }}
        >
          {["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "DevHire"].map(
            (item) => (
              <div
                key={item}
                style={{
                  borderRadius: "10px",
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  background: "rgba(15, 23, 42, 0.8)",
                  padding: "8px 18px",
                }}
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
