import sharp from "sharp"; import fs from "node:fs"; import path from "node:path";
const [src, dst] = process.argv.slice(2);
for (const f of fs.readdirSync(src)) {
  const out = path.join(dst, f.replace(/\.(jpe?g|png)$/i, f.startsWith("logo") ? ".png" : ".jpg"));
  const img = sharp(path.join(src, f)).rotate();
  if (f.startsWith("logo")) {
    await img.resize(512).png().toFile(path.join(dst, "logo.png"));
    await sharp(path.join(src, f)).resize(96).png().toFile(path.join(dst, "logo-sm.png"));
  } else {
    const w = f.startsWith("hod") ? 900 : 2400;
    await img.resize({ width: w, withoutEnlargement: true }).jpeg({ quality: 86, mozjpeg: true }).toFile(out);
  }
  const m = await sharp(path.join(src, f)).metadata(); console.log(f, m.width + "x" + m.height);
}
