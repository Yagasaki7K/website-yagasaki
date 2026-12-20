import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { generateDepthMap } from "img-auto-parallax-build";

// Single photo pipeline for the gallery. Run it after dropping new photos
// into public/photos:
//
//   bun run photos              rename + optimize + thumbs + depth maps
//   bun run photos 61           same, but depth map only for photo 61
//   bun run photos --force      regenerate existing depth maps
//
// Steps, in order:
//   1. Rename new photos in public/photos following the existing numbering
//      (non-numeric names become the next numbers, oldest first).
//   2. Regenerate the gallery images from the originals in public/photos:
//      - public/photos-optimized/*.webp  full version for the opened photo
//        (modal): long side up to 2560px, WebP quality 90.
//      - public/photos-thumbs/*.webp     preview version for the grid:
//        long side up to 800px, WebP quality 88.
//      - public/photos-manifest.json     output dimensions per photo, read by
//        getStaticProps in src/pages/photos.tsx.
//   3. Precompile grayscale depth maps (<photo>.depth.png, near = bright)
//      next to the full-size photos in public/photos-optimized, for use with
//      <img-auto-parallax src-depth>. Visitors then run no depth model in
//      the browser; the component only renders the parallax/focus layers
//      with WebGL.
//
// Quality notes: an older script capped at 1600px/q80 and next/image
// re-compressed on top of that (default q75), stacking two lossy generations
// and serving downscaled variants in the preview and the modal. The gallery
// now serves these files directly (no next/image re-encoding), so step 2 is
// the single compression generation. Keep quality high there.
//
// The depth-map CLI (`img-auto-parallax-build precompute`) only matches
// JPEG/PNG inputs, so step 3 feeds the Node API a PNG decoded from each WebP
// (lossless, EXIF rotation already baked in by step 2). Step 2 wipes
// photos-optimized, so depth maps are regenerated after it.
const PHOTOS_DIR = path.join(process.cwd(), "public", "photos");
const FULL_DIR = path.join(process.cwd(), "public", "photos-optimized");
const THUMB_DIR = path.join(process.cwd(), "public", "photos-thumbs");
const MANIFEST_PATH = path.join(process.cwd(), "public", "photos-manifest.json");
const VALID_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

const FULL_MAX = 2560;
const FULL_QUALITY = 90;
const THUMB_MAX = 800;
const THUMB_QUALITY = 88;

const DEPTH_MODEL = "depth-anything";
const DEPTH_RESOLUTION = 518;
const DEPTH_LEVELS = 128;

const args = process.argv.slice(2);
const forceDepthMaps = args.includes("--force");
const onlyDepthBase = args.find((arg) => !arg.startsWith("--"));

interface PhotoFile {
    name: string;
    fullPath: string;
    createdAt: number;
}

// ---------------------------------------------------------------------------
// Step 1: rename new photos following the existing numbering
// ---------------------------------------------------------------------------

async function removeZoneIdentifiers(): Promise<number> {
    const entries = await fs.readdir(PHOTOS_DIR);
    let removed = 0;

    for (const entry of entries) {
        if (!entry.endsWith(":Zone.Identifier")) {
            continue;
        }

        const fullPath = path.join(PHOTOS_DIR, entry);

        try {
            await fs.unlink(fullPath);
            console.log(`   🧹 Removido: ${entry}`);
            removed++;
        } catch (err) {
            console.warn(`   ⚠️  Não foi possível remover ${entry}:`, err);
        }
    }

    return removed;
}

async function getPhotos(): Promise<PhotoFile[]> {
    const entries = await fs.readdir(PHOTOS_DIR);

    const photos: PhotoFile[] = [];

    for (const entry of entries) {
        if (entry.endsWith(":Zone.Identifier")) {
            continue;
        }

        const ext = path.extname(entry).toLowerCase();

        if (!VALID_EXTENSIONS.has(ext)) {
            continue;
        }

        const fullPath = path.join(PHOTOS_DIR, entry);
        const stat = await fs.stat(fullPath);

        const createdAt =
            stat.birthtimeMs > 0 && stat.birthtimeMs !== stat.mtimeMs
                ? stat.birthtimeMs
                : stat.mtimeMs;

        photos.push({
            name: entry,
            fullPath,
            createdAt,
        });
    }

    return photos;
}

function isNumericName(name: string): boolean {
    const base = path.basename(name, path.extname(name));
    return /^\d+$/.test(base);
}

function getNumericValue(name: string): number {
    const base = path.basename(name, path.extname(name));
    return Number.parseInt(base, 10);
}

async function renamePhotos(): Promise<void> {
    console.log("🔍 Analisando fotos...");

    const removed = await removeZoneIdentifiers();

    if (removed > 0) {
        console.log(`🧹 ${removed} arquivo(s) Zone.Identifier removido(s).\n`);
    }

    const photos = await getPhotos();

    if (photos.length === 0) {
        console.log("⚠️  Nenhuma foto encontrada.");
        return;
    }

    const numericPhotos = photos.filter((p) => isNumericName(p.name));
    const nonNumericPhotos = photos.filter((p) => !isNumericName(p.name));

    if (nonNumericPhotos.length === 0) {
        console.log("✅ Nenhuma foto para renomear.");
        return;
    }

    const maxNumeric = numericPhotos.reduce((max, p) => {
        const value = getNumericValue(p.name);
        return value > max ? value : max;
    }, 0);

    nonNumericPhotos.sort((a, b) => a.createdAt - b.createdAt);

    console.log(`📸 ${nonNumericPhotos.length} foto(s) para renomear.`);
    console.log(`🔢 Último número existente: ${maxNumeric}`);

    let nextNumber = maxNumeric + 1;

    for (const photo of nonNumericPhotos) {
        const ext = path.extname(photo.name).toLowerCase();
        const newName = `${nextNumber}${ext}`;
        const newPath = path.join(PHOTOS_DIR, newName);

        if (photo.fullPath === newPath) {
            continue;
        }

        await fs.rename(photo.fullPath, newPath);

        const date = new Date(photo.createdAt).toLocaleString("pt-BR");

        console.log(`   ✅ ${photo.name} → ${newName} (${date})`);

        nextNumber++;
    }

    console.log(`\n✅ Renomeação concluída. Próximo número: ${nextNumber}`);
}

// ---------------------------------------------------------------------------
// Step 2: optimized full images, thumbs and manifest
// ---------------------------------------------------------------------------

async function compressPhotos(): Promise<void> {
    await fs.rm(FULL_DIR, { recursive: true, force: true });
    await fs.rm(THUMB_DIR, { recursive: true, force: true });
    await fs.mkdir(FULL_DIR, { recursive: true });
    await fs.mkdir(THUMB_DIR, { recursive: true });

    const files = (await fs.readdir(PHOTOS_DIR)).filter((file) => VALID_EXTENSIONS.has(path.extname(file).toLowerCase())).sort();
    let beforeBytes = 0;
    let fullBytes = 0;
    let thumbBytes = 0;
    const manifest: Record<string, { fullWidth: number; fullHeight: number; thumbWidth: number; thumbHeight: number }> = {};

    for (const file of files) {
        const inputPath = path.join(PHOTOS_DIR, file);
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
}

// ---------------------------------------------------------------------------
// Step 3: parallax depth maps
// ---------------------------------------------------------------------------

async function generateDepthMaps(): Promise<void> {
    const files = (await fs.readdir(FULL_DIR))
        .filter((file) => file.endsWith(".webp"))
        .filter((file) => !onlyDepthBase || path.basename(file, ".webp") === onlyDepthBase)
        .sort((a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10));

    const startedAt = Date.now();
    let generated = 0;
    let skipped = 0;
    let totalBytes = 0;

    for (const [index, file] of files.entries()) {
        const base = path.basename(file, ".webp");
        const outputPath = path.join(FULL_DIR, `${base}.depth.png`);

        if (!forceDepthMaps) {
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
        const map = await generateDepthMap(pngBytes, { model: DEPTH_MODEL, resolution: DEPTH_RESOLUTION, levels: DEPTH_LEVELS });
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
}

// ---------------------------------------------------------------------------

async function main() {
    await renamePhotos();
    await compressPhotos();
    await generateDepthMaps();
}

main().catch((err) => {
    console.error("💥 Erro:", err);
    process.exit(1);
});
