import sharp from "sharp"; import fs from "node:fs"; import path from "node:path";
const dir = process.argv[2];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".jpg"))) {
  const src = path.join(dir, f), out = src.replace(/\.jpg$/, ".webp");
  await sharp(src).webp({ quality: 82, effort: 6 }).toFile(out);
  const a = await sharp(src).metadata(), b = await sharp(out).metadata();
  if (a.width !== b.width || a.height !== b.height) throw new Error("size changed: " + f);
  fs.unlinkSync(src);
}
