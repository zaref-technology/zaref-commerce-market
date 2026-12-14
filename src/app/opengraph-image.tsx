import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { socialImage } from "@/config/pages";

const image = socialImage("/");
export const alt = image.alt;
export const size = { width: image.width, height: image.height };
export const contentType = image.type;

// Keep the shared preview URL stable while serving the approved card at build time.
export default async function OpenGraphImage() {
  const card = await readFile(join(process.cwd(), "src/assets/zaref-commerce.jpg"));
  return new Response(card, { headers: { "Content-Type": contentType } });
}
