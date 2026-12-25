import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/utils/seo";

export const alt = `${SITE_NAME}: stock research for Indian investors`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(
    join(process.cwd(), "public/images/logo-dark-cropped.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#141414",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.08) 2px, transparent 2px)",
        backgroundSize: "28px 28px",
        color: "#ffffff",
      }}
    >
      <img src={logoSrc} width={420} height={112} alt="" />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.05,
          }}
        >
          <span>Thousands of stocks.</span>
          <span style={{ color: "#F5B800" }}>We do the sorting.</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "rgba(255,255,255,0.72)",
          }}
        >
          Free charts, sector strength, weekly standouts and alerts for Indian
          stocks.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 24,
          color: "rgba(255,255,255,0.6)",
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            background: "#F5B800",
          }}
        />
        Research tool, not investment advice
      </div>
    </div>,
    size,
  );
}
