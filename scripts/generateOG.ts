import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { parseArticle } from "../src/utils/frontmatter";

const ARTICLES_DIR = path.join(process.cwd(), "articles");
const OUTPUT_DIR = path.join(process.cwd(), "public", "og");
const GLOBAL_OUTPUT = path.join(process.cwd(), "public", "og-image.jpg");

function escapeXml(value: string): string {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function wrapTitle(title: string): string[] {
    const normalized = title.replace(/\s+/g, " ").trim();
    const maxChars = normalized.length > 72 ? 22 : 26;
    const lines: string[] = [];
    let current = "";

    for (const word of normalized.split(" ")) {
        const next = current ? `${current} ${word}` : word;
        if (next.length <= maxChars || !current) {
            current = next;
        } else {
            lines.push(current);
            current = word;
        }
        if (lines.length === 4) break;
    }

    if (current && lines.length < 4) lines.push(current);
    if (lines.length === 4 && current && normalized.length > lines.join(" ").length) {
        lines[3] = `${lines[3].replace(/…$/, "").trimEnd()}…`;
    }

    return lines;
}

async function createCard(title: string, outputPath: string): Promise<void> {
    const lines = wrapTitle(title);
    const fontSize = lines.length <= 2 ? 64 : lines.length === 3 ? 56 : 48;
    const lineHeight = Math.round(fontSize * 1.18);
    const startY = Math.round(315 - ((lines.length - 1) * lineHeight) / 2);
    const titleSvg = lines.map((line, index) => `<text x="80" y="${startY + index * lineHeight}" font-family="Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="700" fill="#424541">${escapeXml(line)}</text>`).join("");

    const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#ede9e4"/>
  <rect x="80" y="96" width="72" height="10" fill="#00d492"/>
  <text x="80" y="150" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" letter-spacing="4" fill="#636363">ANDERSON MARLON</text>
  ${titleSvg}
  <text x="80" y="556" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#636363">yagasaki.vercel.app</text>
</svg>`;

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile(outputPath);
}

await fs.mkdir(OUTPUT_DIR, { recursive: true });
const files = (await fs.readdir(ARTICLES_DIR)).filter((file) => file.endsWith(".md")).sort();
let generated = 0;

for (const filename of files) {
    const slug = filename.replace(/\.md$/, "");
    const markdown = await fs.readFile(path.join(ARTICLES_DIR, filename), "utf-8");
    const { frontmatter } = parseArticle(markdown, slug, filename);
    await createCard(frontmatter.title, path.join(OUTPUT_DIR, `${slug}.jpg`));
    generated += 1;
}

await createCard("Anderson Marlon", GLOBAL_OUTPUT);
console.log(`Generated ${generated} article OG images (1200x630) and ${path.relative(process.cwd(), GLOBAL_OUTPUT)}`);
