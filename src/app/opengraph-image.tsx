import { renderOgImage, ogSize } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "Lean Market, agence de transformation numerique";
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return renderOgImage();
}
