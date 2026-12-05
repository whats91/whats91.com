import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const evidence = path.resolve("docs/evidence/calling-quality-2026-11-22");
const output = path.resolve("public/images/blog/whatsapp-calling-quality-rating-november-2026");
await mkdir(evidence, { recursive: true });
await mkdir(output, { recursive: true });
const logo = await readFile("public/logo.svg");
const assets = [
  { source: "hero-source.png", name: "cover-editorial-2026-11-watermarked.webp", width: 1200, height: 630, mark: 88 },
  { source: "hero-source.png", name: "cover-hero-square-editorial-2026-11-watermarked.webp", width: 1000, height: 1000, mark: 80 },
  { source: "body-source.png", name: "quality-monitor-editorial-2026-11-watermarked.webp", width: 1440, height: 810, mark: 88 },
  { source: "body-mobile-source.png", name: "quality-monitor-mobile-editorial-2026-11-watermarked.webp", width: 900, height: 1125, mark: 76 },
];
async function watermark(size) {
  const { data, info } = await sharp(logo).resize(size, size).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) data[i] = Math.round(data[i] * 0.28);
  return sharp(data, { raw: info }).blur(0.6).png().toBuffer();
}
for (const item of assets) {
  const base = await sharp(path.join(evidence, item.source))
    .resize(item.width, item.height, { fit: "cover", background: "#E7F9EA" })
    .webp({ quality: 84, effort: 6 }).toBuffer();
  const destination = path.join(output, item.name);
  await sharp(base).composite([{ input: await watermark(item.mark), left: item.width - item.mark - 52, top: item.height - item.mark - 40 }])
    .webp({ quality: 82, effort: 6 }).toFile(destination);
  const metadata = await sharp(destination).metadata();
  const bytes = (await stat(destination)).size;
  if (metadata.width !== item.width || metadata.height !== item.height || bytes >= 200_000) {
    throw new Error(`Invalid asset ${destination}: ${metadata.width}x${metadata.height}, ${bytes} bytes`);
  }
  process.stdout.write(`${destination} ${metadata.width}x${metadata.height} ${bytes} bytes\n`);
}
