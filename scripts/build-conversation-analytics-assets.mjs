import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = path.resolve("docs/evidence/conversation-analytics-2026-10-31");
const output = path.resolve("public/images/blog/whatsapp-conversation-analytics-sunset-november-2026");
const logo = await readFile("public/logo.svg");
const jobs = [
  { file: "hero-square.png", name: "cover-editorial-2026-10-watermarked.webp", width: 1200, height: 630, mark: [1060, 502, 88] },
  { file: "hero-square.png", name: "cover-hero-square-editorial-2026-10-watermarked.webp", width: 1000, height: 1000, mark: [862, 860, 80] },
  { file: "body-wide.png", name: "reporting-migration-editorial-2026-10-watermarked.webp", width: 1440, height: 810, mark: [1302, 681, 88] },
  { file: "body-mobile.png", name: "reporting-migration-mobile-editorial-2026-10-watermarked.webp", width: 900, height: 1125, mark: [774, 998, 76] },
];

async function watermark(size) {
  const { data, info } = await sharp(logo).resize(size, size).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) data[i] = Math.round(data[i] * 0.28);
  return sharp(data, { raw: info }).blur(0.6).png().toBuffer();
}

for (const job of jobs) {
  const [left, top, size] = job.mark;
  const base = await sharp(path.join(source, job.file)).resize(job.width, job.height, { fit: "cover" }).webp({ quality: 84, effort: 6 }).toBuffer();
  const destination = path.join(output, job.name);
  await sharp(base).composite([{ input: await watermark(size), left, top }]).webp({ quality: 82, effort: 6 }).toFile(destination);
  const metadata = await sharp(destination).metadata();
  const bytes = (await stat(destination)).size;
  if (metadata.width !== job.width || metadata.height !== job.height || bytes >= 200_000) throw new Error(`Invalid ${destination}: ${bytes} bytes`);
  process.stdout.write(`${destination} ${metadata.width}x${metadata.height} ${bytes} bytes\n`);
}
