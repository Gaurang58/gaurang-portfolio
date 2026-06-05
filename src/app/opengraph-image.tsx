import { ImageResponse } from "next/og";

export const alt = "Gaurang Jagtap — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#07090d", color: "#f2f7f8", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8b989e" }}>
          <span>GAURANG JAGTAP</span><span style={{ color: "#39d7ff" }}>GJ.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ color: "#39d7ff", fontSize: 22, letterSpacing: 4 }}>SOFTWARE ENGINEER</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 980, fontWeight: 600 }}>Building reliable full-stack and cloud-native systems.</div>
        </div>
        <div style={{ display: "flex", gap: 32, fontSize: 20, color: "#8b989e" }}>
          <span>FULL-STACK</span><span>·</span><span>CLOUD</span><span>·</span><span>DELIVERY</span>
        </div>
      </div>
    ),
    size,
  );
}
