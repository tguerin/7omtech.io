// Compresses the scenery of the Solitaire page, once, from the lossless files of finish_tables.py:
//   node scripts/compress-tables.mjs <folder of PNG files>
// AVIF in 10 bits keeps dark skies smooth at a small size. WebP is only for browsers without AVIF.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
const OUT = path.resolve("public/games/solitaire/tables");
await mkdir(OUT, { recursive: true });
const files = (await readdir(from)).filter((file) => file.endsWith(".png"));
await Promise.all(files.flatMap((file) => {
  const image = sharp(path.join(from, file));
  const target = path.join(OUT, path.parse(file).name);
  return [
    image.clone().avif({ quality: 65, effort: 5, bitdepth: 10 }).toFile(`${target}.avif`),
    image.clone().webp({ quality: 80, effort: 6 }).toFile(`${target}.webp`),
  ];
}));
console.log(`${files.length} tables written to ${OUT}`);
