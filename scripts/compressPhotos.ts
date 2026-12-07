import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Regenerates the gallery images from the originals in public/photos:
//
// - public/photos-optimized/*.webp  full version for the opened photo (modal):
//   long side up to 2560px, WebP quality 90.
// - public/photos-thumbs/*.webp     preview version for the grid:
//   long side up to 800px, WebP quality 88.
// - public/photos-manifest.json     output dimensions per photo, read by
//   getStaticProps in src/pages/photos.tsx.
//
// Quality notes: the previous script capped at 1600px/q80 and next/image
// re-compressed on top of that (default q75), stacking two lossy generations
// and serving downscaled variants in the preview and the modal. The gallery
// now serves these files directly (no next/image re-encoding), so this script
// is the single compression generation. Keep quality high here.
//
// After running this, regenerate the parallax depth maps:
//   bun run depthmaps
const INPUT_DIR = path.join(process.cwd(), "public", "photos");
const FULL_DIR = path.join(process.cwd(), "public", "photos-optimized");
const THUMB_DIR = path.join(process.cwd(), "public", "photos-thumbs");
const MANIFEST_PATH = path.join(process.cwd(), "public", "photos-manifest.json");
const VALID_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

const FULL_MAX = 2560;
const FULL_QUALITY = 90;
const THUMB_MAX = 800;
const THUMB_QUALITY = 88;

await fs.rm(FULL_DIR, { recursive: true, force: true });
await fs.rm(THUMB_DIR, { recursive: true, force: true });
await fs.mkdir(FULL_DIR, { recursive: true });
await fs.mkdir(THUMB_DIR, { recursive: true });

const files = (await fs.readdir(INPUT_DIR)).filter((file) => VALID_EXTENSIONS.has(path.extname(file).toLowerCase())).sort();
let beforeBytes = 0;
let fullBytes = 0;
let thumbBytes = 0;
const manifest: Record<string, { fullWidth: number; fullHeight: number; thumbWidth: number; thumbHeight: number }> = {};

for (const file of files) {
    const inputPath = path.join(INPUT_DIR, file);
    const base = path.basename(file, path.extname(file));
    const fullOutputPath = path.join(FULL_DIR, `${base}.webp`);
    const thumbOutputPath = path.join(THUMB_DIR, `${base}.webp`);
    beforeBytes += (await fs.stat(inputPath)).size;

    const fullMeta = await sharp(inputPath)
        .rotate()
        .resize({ width: FULL_MAX, height: FULL_MAX, fit: "inside", withoutEnlargement: true })
        .webp({ quality: FULL_QUALITY, effort: 4 })
        .toFile(fullOutputPath)
        .then(() => sharp(fullOutputPath).metadata());

    const thumbMeta = await sharp(inputPath)
        .rotate()
        .resize({ width: THUMB_MAX, height: THUMB_MAX, fit: "inside", withoutEnlargement: true })
        .webp({ quality: THUMB_QUALITY, effort: 4 })
        .toFile(thumbOutputPath)
        .then(() => sharp(thumbOutputPath).metadata());

    fullBytes += (await fs.stat(fullOutputPath)).size;
    thumbBytes += (await fs.stat(thumbOutputPath)).size;
    manifest[base] = {
        fullWidth: fullMeta.width ?? FULL_MAX,
        fullHeight: fullMeta.height ?? FULL_MAX,
        thumbWidth: thumbMeta.width ?? THUMB_MAX,
        thumbHeight: thumbMeta.height ?? THUMB_MAX,
    };
}

await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");

const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;
console.log(`Compressed ${files.length} photos: originals ${mb(beforeBytes)} -> full ${mb(fullBytes)} + thumbs ${mb(thumbBytes)}`);
console.log(`Manifest written to ${path.relative(process.cwd(), MANIFEST_PATH)}`);
