import { ImageResponse } from "next/og";
import { personalInfo } from "@/lib/profile";
import { hero } from "@/lib/site";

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
        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, lineHeight: 1.15 }}>
          {hero.lines.map((line) => <div key={line}>{line}</div>)}
        </div>
        <div style={{ fontSize: 28, color: "#8F8F98" }}>abidshaikh.dev</div>
      </div>
    ),
    size
  );
}
