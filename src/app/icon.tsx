import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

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
          background: "#04060a",
          borderRadius: 8,
          border: "1px solid rgba(34, 211, 238, 0.45)",
          color: "#22d3ee",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        AR
      </div>
    ),
    {
      ...size,
    }
  );
}
