import { ImageResponse } from "next/og";
import { person } from "@/lib/data";

export const alt = `${person.name}, ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#16228a", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 40, color: "#ffc531" }}>{person.name}</div>
        <div style={{ display: "flex", fontSize: 86, lineHeight: 1.05, marginTop: 24, maxWidth: 900 }}>I turn raw data into decisions.</div>
        <div style={{ display: "flex", fontSize: 34, marginTop: 40, color: "#c9d1ff" }}>{person.role}. Open to work.</div>
      </div>
    ),
    size,
  );
}
