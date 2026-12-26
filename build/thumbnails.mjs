import { mkdir, readdir } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import sharp from "sharp";
import { publicRaster, thumbnailPath, widths } from "../worker/thumbnails.ts";

// Resize from original sources only. Generated files belong to this deployment.
const source = resolve("public");
const client = resolve("dist", "client");
let count = 0;
let files = 0;
for (const relative of (await readdir(source, { recursive: true })).sort()) {
  const path = "/" + relative.split(sep).join("/");
  if (!publicRaster(path)) continue;
  const input = join(source, relative);
  const metadata = await sharp(input).metadata();
  if ((metadata.pages ?? 1) > 1) continue;
  const original = metadata.autoOrient.width;
  files++;
  for (const width of widths) {
    if (width >= original) continue;
    const output = join(client, thumbnailPath(path, width));
    await mkdir(dirname(output), { recursive: true });
    const info = await sharp(input)
      .autoOrient()
      .resize({ width, withoutEnlargement: true })
      .jpeg({ quality: 75, force: false })
      .webp({ quality: metadata.format === "png" ? 88 : 75, force: false })
      .avif({ quality: 55, effort: 2, force: false })
      .toFile(output);
    if (info.width !== width || info.height < 1) throw new Error("Unexpected size for " + path);
    count++;
  }
}
console.log("Generated %d thumbnails from %d public images", count, files);
