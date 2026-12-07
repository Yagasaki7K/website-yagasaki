import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { generateDepthMap } from "img-auto-parallax-build";

// Precompiles grayscale depth maps (<photo>.depth.png, near = bright) next to
// the full-size gallery photos in public/photos-optimized, for use with
// <img-auto-parallax src-depth>. Visitors then run no depth model in the
// browser; the component only renders the parallax/focus layers with WebGL.
//
// Usage:
//   bun scripts/generateDepthMaps.ts            all photos in photos-optimized
//   bun scripts/generateDepthMaps.ts 61         only photo 61
//   bun scripts/generateDepthMaps.ts --force    regenerate existing maps
//
// The CLI (`img-auto-parallax-build precompute`) only matches JPEG/PNG
// inputs, so this script feeds the Node API a PNG decoded from each WebP
// (lossless, EXIF rotation already baked in by compressPhotos.ts).
const FULL_DIR = path.join(process.cwd(), "public", "photos-optimized");
const MODEL = "depth-anything";
const RESOLUTION = 518;
const LEVELS = 128;

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyBase = args.find((arg) => !arg.startsWith("--"));

const files = (await fs.readdir(FULL_DIR))
    .filter((file) => file.endsWith(".webp"))
    .filter((file) => !onlyBase || path.basename(file, ".webp") === onlyBase)
    .sort((a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10));

const startedAt = Date.now();
let generated = 0;
let skipped = 0;
let totalBytes = 0;

for (const [index, file] of files.entries()) {
    const base = path.basename(file, ".webp");
    const outputPath = path.join(FULL_DIR, `${base}.depth.png`);

    if (!force) {
        try {
            const existing = await fs.stat(outputPath);
            if (existing.size > 0) {
                skipped++;
                totalBytes += existing.size;
                continue;
            }
        } catch {
            // no map yet, generate below
        }
    }

    const pngBytes = await sharp(path.join(FULL_DIR, file))
        .resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true })
        .png()
        .toBuffer();
    const map = await generateDepthMap(pngBytes, { model: MODEL, resolution: RESOLUTION, levels: LEVELS });
    await fs.writeFile(outputPath, map.png);
    totalBytes += map.png.byteLength;
    generated++;

    if (generated % 10 === 0 || files.length <= 2) {
        console.log(`[${index + 1}/${files.length}] ${outputPath} ${map.width}x${map.height} ${Math.round(map.png.byteLength / 1024)}KB elapsed ${((Date.now() - startedAt) / 1000).toFixed(1)}s`);
    }
}

console.log(
    `Depth maps: ${generated} generated, ${skipped} skipped, ${(totalBytes / 1024 / 1024).toFixed(2)} MB total in ${((Date.now() - startedAt) / 1000).toFixed(1)}s`
);
