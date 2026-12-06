import fs from "node:fs/promises";
import path from "node:path";
import { parseArticle } from "../src/utils/frontmatter";

const SITE_URL = "https://yagasaki.vercel.app";
const ARTICLES_DIR = path.join(process.cwd(), "articles");
const OUTPUT_PATH = path.join(process.cwd(), "public", "sitemap.xml");

function escapeXml(value: string): string {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

const staticRoutes = [
    { path: "/", priority: "1.0" },
    { path: "/about", priority: "0.8" },
    { path: "/blog", priority: "0.9" },
    { path: "/photos", priority: "0.7" },
    { path: "/taekwondo", priority: "0.7" },
];

const files = (await fs.readdir(ARTICLES_DIR)).filter((file) => file.endsWith(".md"));
const articleUrls: Array<{ loc: string; lastmod: string }> = [];

for (const filename of files) {
    const slug = filename.replace(/\.md$/, "");
    const markdown = await fs.readFile(path.join(ARTICLES_DIR, filename), "utf-8");
    const { frontmatter } = parseArticle(markdown, slug, filename);
    articleUrls.push({
        loc: `${SITE_URL}/artigo/${frontmatter.slug}`,
        lastmod: new Date(frontmatter.date).toISOString().slice(0, 10),
    });
}

articleUrls.sort((a, b) => b.lastmod.localeCompare(a.lastmod));

const urls = [
    ...staticRoutes.map((route) => ({ loc: `${SITE_URL}${route.path}`, priority: route.priority })),
    ...articleUrls.map((article) => ({ loc: article.loc, lastmod: article.lastmod, priority: "0.8" })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url>\n    <loc>${escapeXml(url.loc)}</loc>${"lastmod" in url ? `\n    <lastmod>${url.lastmod}</lastmod>` : ""}\n    <priority>${url.priority}</priority>\n  </url>`)
    .join("\n")}\n</urlset>\n`;

await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
await fs.writeFile(OUTPUT_PATH, xml, "utf-8");
console.log(`Generated ${path.relative(process.cwd(), OUTPUT_PATH)} with ${urls.length} URLs`);
