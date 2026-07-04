import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Norl";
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
          justifyContent: "center",
          alignItems: "flex-start",
          padding: 64,
          background: "linear-gradient(135deg, #111827 0%, #2563eb 100%)",
          color: "white",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ fontSize: 36, opacity: 0.9, marginBottom: 16 }}>Norl</div>
        <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}>
          Create invoices that feel professional from the first glance.
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  );
}
