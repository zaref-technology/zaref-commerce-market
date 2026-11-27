import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const alt = "ZAREF Commerce — your brand’s online store, and every order behind it";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stages = ["Placed", "Packed", "Dispatched", "Delivered"];

export default async function OpenGraphImage() {
  // The image renderer needs the logo's bytes (or an absolute address), not a path on this site.
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand/zaref-logo-light.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#ededed",
          background: "#000000",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <img src={logo} alt="ZAREF Commerce" width={230} height={70} />
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 900 }}>
          <div style={{ fontSize: 66, lineHeight: 1.06, letterSpacing: -2, color: "#ffffff" }}>Your brand’s online store, and every order behind it</div>
          <div style={{ fontSize: 26, lineHeight: 1.4, color: "#a3a3a3" }}>Storefront, catalogue, stock, GST invoices and cash on delivery for Indian product businesses.</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 10 }}>
            {stages.map((stage, index) => (
              <div key={stage} style={{ display: "flex", flexDirection: "column", gap: 10, width: 130 }}>
                <div style={{ height: 6, borderRadius: 3, background: index <= 1 ? "#6fa0ff" : "#262626", display: "flex" }} />
                <div style={{ fontSize: 17, color: index === 1 ? "#ededed" : "#8a8a8a" }}>{stage}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 20, color: "#8a8a8a" }}>A product by ZAREF · commerce.zaref.in</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
