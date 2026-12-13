// Run with node scripts/optimize-images.mjs after changing source photos or covers.
import { readdir } from "node:fs/promises";
import sharp from "sharp";

const covers = "public/images/audiobooks";
const photos = "public/images/design";
async function encode(file, quality, widths = []) {
  const base = file.slice(0, file.lastIndexOf("."));
  await sharp(file).avif({ quality, effort: 6 }).toFile(base + ".avif");
  for (const width of widths) {
    await sharp(file).resize({ width }).avif({ quality, effort: 6 })
      .toFile(base + "-" + width + ".avif");
  }
}

for (const name of await readdir(covers)) {
  if (name.endsWith("-book.jpg")) await encode(covers + "/" + name, 48, [144, 256]);
}
for (const name of ["hero", "about-portrait", "faq-portrait", "portrait"]) {
  await encode(photos + "/" + name + ".webp", 62, name === "portrait" ? [480, 800] : []);
}
