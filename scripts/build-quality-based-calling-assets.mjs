import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const evidence = path.resolve("docs/evidence/quality-based-calling-2026-11-09");
const output = path.resolve("public/images/blog/whatsapp-quality-based-business-calling-november-2026");
const logo = await readFile("public/logo.svg");
const assets = [
  { source: "cover-source.png", name: "cover-editorial-2026-11-watermarked.webp", width: 1200, height: 630, mark: 88 },
  { source: "hero-square-source.png", name: "cover-hero-square-editorial-2026-11-watermarked.webp", width: 1000, height: 1000, mark: 80 },
  { source: "body-wide-source.png", name: "calling-checks-editorial-2026-11-watermarked.webp", width: 1440, height: 810, mark: 88 },
  { source: "body-mobile-source.png", name: "calling-checks-mobile-editorial-2026-11-watermarked.webp", width: 900, height: 1125, mark: 76 },
];

async function watermark(size) {
  const { data, info } = await sharp(logo).resize(size, size).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) data[i] = Math.round(data[i] * 0.28);
  return sharp(data, { raw: info }).blur(0.6).png().toBuffer();
}

for (const item of assets) {
  const base = await sharp(path.join(evidence, item.source))
    .resize(item.width, item.height, { fit: item.fit ?? "cover", background: "#E7F9EA" })
    .webp({ quality: 84, effort: 6 })
    .toBuffer();
  const destination = path.join(output, item.name);
  await sharp(base).composite([{
    input: await watermark(item.mark),
    left: item.width - item.mark - 52,
    top: item.height - item.mark - 40,
  }]).webp({ quality: 82, effort: 6 }).toFile(destination);
  const metadata = await sharp(destination).metadata();
  const bytes = (await stat(destination)).size;
  if (metadata.width !== item.width || metadata.height !== item.height || bytes >= 200_000) {
    throw new Error(`Invalid asset ${destination}: ${metadata.width}x${metadata.height}, ${bytes} bytes`);
  }
  process.stdout.write(`${destination} ${metadata.width}x${metadata.height} ${bytes} bytes\n`);
}
