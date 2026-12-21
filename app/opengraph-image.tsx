import { ImageResponse } from "next/og";

export const alt =
  "Hassan Mohamed — Senior Frontend and Headless CMS Engineer in Dubai";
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
          padding: "72px 80px",
          color: "#e8f4ff",
          backgroundColor: "#07111f",
          backgroundImage:
            "radial-gradient(ellipse at 85% 10%, rgba(156,205,255,0.18), transparent 45%)",
          border: "1px solid rgba(156,205,255,0.3)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#9ccdff",
            fontSize: 24,
            letterSpacing: 5,
          }}
        >
          HASSAN MOHAMED
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#9ccdff",
              fontSize: 58,
              lineHeight: 1.1,
              fontWeight: 500,
            }}
          >
            <span>Senior Frontend &amp;</span>
            <span>Headless CMS Engineer</span>
          </div>
          <div style={{ color: "#9caec2", fontSize: 28 }}>
            Building scalable digital experiences · Dubai, UAE
          </div>
        </div>
        <div
          style={{
            width: 84,
            height: 6,
            backgroundColor: "#9ccdff",
          }}
        />
      </div>
    ),
    size,
  );
}
