import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/svg+xml";

export default async function Icon() {
  const source = await readFile(join(process.cwd(), "public/logo.svg"), "utf8");
  const logoPath = source.match(/<path\b[\s\S]*?\/>/)?.[0];

  if (!logoPath) {
    throw new Error("Could not find the logo path for the favicon.");
  }

  const whiteLogoPath = logoPath.replace('fill="#102f65"', 'fill="#ffffff"');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 1254 1254"><rect width="1254" height="1254" rx="240" fill="#102f65"/><g transform="translate(72 72) scale(0.885)" fill="#ffffff">${whiteLogoPath}</g></svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": contentType,
    },
  });
}
