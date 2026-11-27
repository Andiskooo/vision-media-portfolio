import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#111",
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
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: "#0f9d8f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "28px",
              fontWeight: 900,
            }}
          >
            V
          </div>
          <div style={{ color: "#fff", fontSize: "28px", letterSpacing: "4px" }}>
            VISION MEDIA
          </div>
        </div>
        <div style={{ color: "#fff", fontSize: "84px", lineHeight: 1.05 }}>
          Ads that feel real,
        </div>
        <div style={{ color: "#0f9d8f", fontSize: "84px", lineHeight: 1.05 }}>
          made in days.
        </div>
      </div>
    ),
    { ...size },
  );
}
