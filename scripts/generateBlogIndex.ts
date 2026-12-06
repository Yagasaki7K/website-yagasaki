import fs from "node:fs/promises";
import path from "node:path";
import { parseArticle } from "../src/utils/frontmatter";
import toPlainText from "../src/utils/toPlainText";
import calculateReadingTime from "../src/utils/calculateReadingTime";

const ARTICLES_DIR = path.join(process.cwd(), "articles");
const OUTPUT_PATH = path.join(process.cwd(), "public", "blog-index.json");

const files = (await fs.readdir(ARTICLES_DIR)).filter((file) => file.endsWith(".md"));
const entries = [];

for (const filename of files) {
    const slug = filename.replace(/\.md$/, "");
    const markdown = await fs.readFile(path.join(ARTICLES_DIR, filename), "utf-8");
    const { frontmatter, content } = parseArticle(markdown, slug, filename);
    const plainContent = toPlainText(content);

    entries.push({
        slug,
        title: frontmatter.title,
        excerpt: frontmatter.excerpt,
        tags: frontmatter.tags ?? [],
        date: frontmatter.date,
        readingTime: calculateReadingTime(plainContent),
        searchText: plainContent.toLowerCase(),
    });
}

entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
await fs.writeFile(OUTPUT_PATH, JSON.stringify(entries), "utf-8");
console.log(`Generated ${path.relative(process.cwd(), OUTPUT_PATH)} with ${entries.length} articles`);
