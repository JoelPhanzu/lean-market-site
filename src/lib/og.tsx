import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

const TITLE = "Lean Market";
const TAGLINE = "Agence de transformation numérique";

async function loadGoogleFont(family: string, weight: number, text: string) {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family
  )}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(cssUrl)).text();
  const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype|woff2)'\)/);
  if (!match) {
    throw new Error(`Could not find font source for ${family} ${weight}`);
  }
  const fontRes = await fetch(match[1]);
  return fontRes.arrayBuffer();
}

export async function renderOgImage() {
  const markPath = join(
    process.cwd(),
    "public/logo/lean-market-mark-gold.png"
  );
  const markBase64 = readFileSync(markPath).toString("base64");
  const markSrc = `data:image/png;base64,${markBase64}`;

  const [titleFont, taglineFont] = await Promise.all([
    loadGoogleFont("Inter Tight", 700, TITLE),
    loadGoogleFont("Inter", 400, TAGLINE),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#081f42",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: -40,
            right: -40,
            width: 340,
            height: 340,
            backgroundColor: "#f0b400",
            clipPath: "polygon(100% 0, 0% 100%, 100% 100%)",
            display: "flex",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={markSrc}
          width={84}
          height={84 * (463 / 765)}
          alt=""
          style={{ display: "flex" }}
        />
        <div
          style={{
            marginTop: 36,
            fontSize: 68,
            fontFamily: "Inter Tight",
            fontWeight: 700,
            letterSpacing: "-3px",
            color: "#ffffff",
            display: "flex",
          }}
        >
          {TITLE}
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 30,
            fontFamily: "Inter",
            fontWeight: 400,
            color: "rgba(255,255,255,0.72)",
            display: "flex",
            maxWidth: 780,
          }}
        >
          {TAGLINE}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter Tight", data: titleFont, weight: 700, style: "normal" },
        { name: "Inter", data: taglineFont, weight: 400, style: "normal" },
      ],
    }
  );
}
