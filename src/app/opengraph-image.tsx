import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — AI & Automation Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#05070b",
          padding: 72,
          fontFamily: "monospace",
        }}
      >
        {/* top row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              border: "1.5px solid rgba(34,211,238,0.5)",
              background: "rgba(34,211,238,0.07)",
              color: "#22d3ee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ color: "#e6e9ef", fontSize: 26 }}>{site.name}</div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              color: "#98a1b3",
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            AI & Automation Engineer · Agentic Systems · Automation
          </div>
          <div style={{ color: "#f2f4f8", fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 940 }}>
            I engineer AI systems that turn complex workflows into intelligent automation.
          </div>
        </div>

        {/* bottom row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#5c6575", fontSize: 22 }}>
            Agents · RAG · LangGraph · FastAPI · n8n
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#67e8f9", fontSize: 22 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                background: "#34d399",
                display: "flex",
              }}
            />
            Open for engagements
          </div>
        </div>

        {/* accent hairline */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(90deg, #0e7490, #22d3ee, #a78bfa)",
            display: "flex",
          }}
        />
      </div>
    ),
    size
  );
}
