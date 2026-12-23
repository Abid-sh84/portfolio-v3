import { ImageResponse } from "next/og";
import { personalInfo } from "@/lib/profile";

export const alt = `${personalInfo.name}, ${personalInfo.title}`;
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
          padding: 80,
          background: "#0A0A0B",
          color: "#EDEDEF",
        }}
      >
        <div style={{ fontSize: 30, color: "#FB923C" }}>
          {`${personalInfo.name} · ${personalInfo.title}`}
        </div>
        <div style={{ fontSize: 72, lineHeight: 1.15, maxWidth: 960 }}>
          {personalInfo.headline}
        </div>
        <div style={{ fontSize: 28, color: "#8F8F98" }}>abids.tech</div>
      </div>
    ),
    size
  );
}
