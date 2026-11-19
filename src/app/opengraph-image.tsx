import { ImageResponse } from "next/og";
import logo from "../../public/brand/zaref-logo-light.png";

export const runtime = "edge";
export const alt = "ZAREF Commerce — commerce infrastructure for growing product businesses";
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
          padding: "64px 76px",
          color: "#ffffff",
          background: "linear-gradient(125deg, #06142c 0%, #0b2450 58%, #123e83 100%)",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -130, top: -230, width: 650, height: 650, border: "1px solid rgba(147,197,253,.22)", borderRadius: 400, display: "flex" }} />
        <div style={{ position: "absolute", right: 5, top: -100, width: 450, height: 450, border: "1px solid rgba(147,197,253,.18)", borderRadius: 300, display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logo.src} width="250" height="64" style={{ objectFit: "contain" }} />
          <div style={{ fontSize: 18, letterSpacing: 4, color: "#bfdbfe", fontWeight: 600 }}>COMMERCE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 930, gap: 22 }}>
          <div style={{ fontSize: 19, letterSpacing: 5, color: "#93c5fd", fontWeight: 700 }}>COMMERCE INFRASTRUCTURE</div>
          <div style={{ fontSize: 68, lineHeight: 1.06, letterSpacing: -3, fontWeight: 700 }}>Your storefront.<br />Your operations.<br /><span style={{ color: "#93c5fd" }}>One connected workspace.</span></div>
          <div style={{ fontSize: 25, color: "#dbeafe", lineHeight: 1.4 }}>Built for growing Indian product businesses.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 22, fontSize: 18, color: "#bfdbfe" }}>
          <span>Storefront · Catalogue · Inventory · Orders</span>
          <span>commerce.zaref.in</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
