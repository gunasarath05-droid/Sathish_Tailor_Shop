// Makes the small WebP copies the site shows, from public/photos/<name>.jpg.
// Runs by itself after fetch-photos.mjs, before `npm run dev` and `npm run build`.
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const list = JSON.parse(await readFile("src/data/photos.json", "utf8"));
const save = (img, out) => img.webp({ quality: 74, effort: 5 }).toFile(`public/photos/${out}.webp`);

await Promise.all(list.map(async ({ name, w }) => {
  const src = await readFile(`public/photos/${name}.jpg`);
  // same widths as src/components/Photo.tsx
  await Promise.all([480, 680, ...(w > 1200 ? [1100] : []), w].map((width) => save(sharp(src).rotate().resize({ width }), `${name}-${width}`)));
  // phones hold the hero upright: send only the middle part
  if (name === "hero") await save(sharp(src).rotate().resize({ width: 900, height: 1400, fit: "cover" }), "hero-tall");
}));
console.log("photos ready  ", list.length);
