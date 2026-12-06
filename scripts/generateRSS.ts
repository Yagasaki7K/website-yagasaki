import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { Feed } from "feed";

const SITE_URL = "https://yagasaki.vercel.app";
const ARTICLES_DIR = path.join(process.cwd(), "articles");
const OUTPUT_PATH = path.join(process.cwd(), "public", "rss.xml");

type Article = {
    slug: string;
    title: string;
    date: Date;
    excerpt?: string;
    content: string;
    tags: string[];
};

function requiredString(value: unknown, field: string, filename: string): string {
    if (typeof value !== "string" || value.trim() === "") {
        throw new Error(`Invalid frontmatter in articles/${filename}: missing or empty required field "${field}"`);
    }

    return value;
}

async function getArticles(): Promise<Article[]> {
    const files = await fs.readdir(ARTICLES_DIR);
    const articles: Article[] = [];

    for (const filename of files.filter((file) => file.endsWith(".md"))) {
        const slug = filename.replace(/\.md$/, "");
        const markdown = await fs.readFile(path.join(ARTICLES_DIR, filename), "utf-8");
        const { data, content } = matter(markdown);
        const title = requiredString(data.title, "title", filename);
        const rawDate = requiredString(data.date, "date", filename);
        const date = new Date(rawDate);

        if (Number.isNaN(date.getTime())) {
            throw new Error(`Invalid frontmatter in articles/${filename}: field "date" must be a valid date (received "${rawDate}")`);
        }

        articles.push({
            slug,
            title,
            date,
            excerpt: typeof data.excerpt === "string" ? data.excerpt : undefined,
            content,
            tags: Array.isArray(data.tags) ? data.tags.filter((tag): tag is string => typeof tag === "string") : [],
        });
    }

    return articles.sort((a, b) => b.date.getTime() - a.date.getTime());
}

const articles = await getArticles();
const currentYear = new Date().getFullYear();
const feed = new Feed({
    title: "yagasaki.vercel.app/Blog",
    description: "I enjoy turning solutions into code. I'm a tech enthusiast and love staying up to date with all the latest cutting-edge features.",
    id: `${SITE_URL}/`,
    link: `${SITE_URL}/`,
    language: "pt-BR",
    image: "https://github.com/Yagasaki7K.png",
    favicon: "https://github.com/Yagasaki7K.png",
    copyright: `© 2014 - ${currentYear} Anderson "Yagasaki" Marlon`,
    updated: articles[0]?.date ?? new Date(),
    generator: "feed",
    feedLinks: {
        rss: `${SITE_URL}/rss.xml`,
    },
    author: {
        name: "Anderson Marlon",
        email: "anderson18.marlon@gmail.com",
        link: SITE_URL,
    },
});

for (const article of articles) {
    const url = `${SITE_URL}/artigo/${article.slug}`;

    feed.addItem({
        title: article.title,
        id: url,
        link: url,
        date: article.date,
        description: article.excerpt,
        content: article.content,
        category: article.tags.map((name) => ({ name })),
        author: [{ name: 'Anderson "Yagasaki" Marlon' }],
        contributor: [{ name: 'Anderson "Yagasaki" Marlon' }],
    });
}

await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
await fs.writeFile(OUTPUT_PATH, feed.rss2(), "utf-8");
console.log(`Generated ${path.relative(process.cwd(), OUTPUT_PATH)} with ${articles.length} articles`);
