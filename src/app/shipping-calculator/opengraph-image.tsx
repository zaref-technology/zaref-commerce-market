import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ZAREF Commerce free shipping calculator for India Post Parcel and Speed Post by PIN code and weight";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ShippingImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/zaref-logo-light.png"));
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      color: "white", backgroundImage: "linear-gradient(125deg, #030813 5%, #0c2451 60%, #1344a8 100%)",
    }}>
      <div style={{ display: "flex", margin: "48px 66px 0", alignItems: "center", justifyContent: "space-between" }}>
        <img alt="ZAREF Commerce" width={228} height={72} src={`data:image/png;base64,${logo.toString("base64")}`} />
        <div style={{ display: "flex", fontSize: 25, color: "#d9e6ff" }}>zarefcommerce.in</div>
      </div>
      <div style={{ display: "flex", margin: "46px 0 0 72px", fontSize: 23, color: "#87f2cc", letterSpacing: 4 }}>FREE TOOL FOR INDIA</div>
      <div style={{ display: "flex", margin: "12px 0 0 68px", fontSize: 85, lineHeight: 1.1, letterSpacing: -4 }}>Shipping cost calculator</div>
      <div style={{ display: "flex", margin: "22px 0 0 72px", fontSize: 32, color: "#d2e2ff", letterSpacing: -0.6 }}>Compare India Post Parcel and Speed Post by PIN code and weight.</div>
      <svg width={1200} height={222} viewBox="0 0 1200 222" fill="none" style={{ position: "absolute", bottom: 0 }}>
        <path fill="#76acff" opacity=".13" d="M0 222V58h54v44h42v40h92V86h35V52h47V21h52v77h27V77h62v54h87v30h211v-50h56V65h36v27h28V37h67v63h38V72h60v74h108V82h31V41h37v181Z" />
        <g stroke="#89b8ff" strokeWidth="2" opacity=".45">
          <path d="M0 165V95h49v70m149 0V98h36v67m0 0V55h48v110m-39-110V44h30v11m-15-11V19m24 146v-42h49v42m26 0V88h42v77m0-38h33v38m306 0v-49h46v49m0 0V87l42-24v102m0-46h27v46m34 0V94h78v71m-69-71c0-20 18-28 30-47 12 19 30 27 30 47m-30-47V29m-12 136v-30a12 12 0 0 1 24 0v30m176 0V88h44v77m0-33h22" />
          <path strokeWidth="7" strokeDasharray="6 10" d="M248 66v89m18-89v89m103-57v57m17-57v57m412-57v57m15-65v65m345-57v57m16-57v57" />
        </g>
        <path d="M0 166H1200" stroke="#7097d4" opacity=".35" strokeWidth="2" />
        <path d="M124 166H1076" stroke="#bddeff" strokeDasharray="9 17" strokeLinecap="round" strokeWidth="4" />
        {[124, 1076].map((x) => (
          <g key={x} transform={`translate(${x} 166)`}>
            <circle r="22" fill="#82efcb" opacity=".23" />
            <circle r="10" fill="#82efcb" />
            <path d="M0-34C-9-44-35-68-35-91a35 35 0 1 1 70 0c0 23-26 47-35 57Z" fill="#0c2551" stroke="#82efcb" strokeWidth="6" />
            <circle cy="-91" r="12" stroke="#82efcb" strokeWidth="6" />
          </g>
        ))}
        <g transform="translate(508 26)">
          <path d="M-50 40H-15m-59 25h47m-15 25h27" stroke="#92beff" strokeLinecap="round" strokeWidth="6" />
          <rect width="143" height="109" rx="13" fill="#125df5" stroke="#99c6ff" strokeWidth="4" />
          <path d="M43 39l29-16 29 16v32L72 87 43 71Zm0 0 29 16 29-16M72 55v32M58 31l29 16" stroke="white" strokeWidth="5" strokeLinejoin="round" />
          <path d="M147 31h37q10 0 16 10l21 34v42h-74Z" fill="#e0efff" />
          <path d="M162 44h24l18 30h-42Z" fill="#174991" />
          <path d="M4 115h215" stroke="#9bc7ff" strokeWidth="10" strokeLinecap="round" />
          {[43, 179].map((x) => (
            <g key={x}>
              <circle cx={x} cy="120" r="22" fill="#0c1c3b" stroke="#b6d5ff" strokeWidth="4" />
              <circle cx={x} cy="120" r="8" fill="white" />
            </g>
          ))}
        </g>
      </svg>
    </div>,
    size,
  );
}
