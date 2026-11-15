import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f766e",
          borderRadius: 7,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="5" cy="19" r="2.3" fill="white" />
          <circle cx="19" cy="5" r="2.3" fill="white" />
          <path
            d="M6.8 17.2 17.2 6.8"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="0.5 3.4"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
