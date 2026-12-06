import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const INPUT_DIR = path.join(process.cwd(), "public", "photos");
const OUTPUT_DIR = path.join(process.cwd(), "public", "photos-optimized");
const VALID_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

await fs.mkdir(OUTPUT_DIR, { recursive: true });

const files = (await fs.readdir(INPUT_DIR)).filter((file) => VALID_EXTENSIONS.has(path.extname(file).toLowerCase())).sort();
let beforeBytes = 0;
let afterBytes = 0;

for (const file of files) {
    const inputPath = path.join(INPUT_DIR, file);
    const outputPath = path.join(OUTPUT_DIR, `${path.basename(file, path.extname(file))}.webp`);
    const inputStat = await fs.stat(inputPath);
    beforeBytes += inputStat.size;

    await sharp(inputPath)
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 80, effort: 4 })
        .toFile(outputPath);

    afterBytes += (await fs.stat(outputPath)).size;
}

console.log(`Compressed ${files.length} photos: ${(beforeBytes / 1024 / 1024).toFixed(2)} MB -> ${(afterBytes / 1024 / 1024).toFixed(2)} MB`);
