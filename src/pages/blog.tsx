import fs from "fs";
import path from "path";
import calculateReadingTime from "@/utils/calculateReadingTime";
import { useState, useMemo } from "react";
import Link from "next/link";
import Head from "next/head";
import Footer from "@/components/Footer";
import HomeDetails from "@/components/HomeDetails";
import formatDate from "@/utils/formatDate";
import Navigation from "@/components/Navigation";
import { PostProps } from "@/types/PostProps";
import { Frontmatter } from "@/types/Frontmatter";

function parseFrontmatter(markdown: string): { data: Partial<Frontmatter>; content: string } {
    if (!markdown.startsWith("---")) {
        return { data: {}, content: markdown };
    }

    const end = markdown.indexOf("\n---", 3);
    if (end === -1) {
        return { data: {}, content: markdown };
    }

    const frontmatterBlock = markdown.slice(3, end).trim();
    const content = markdown.slice(end + 4).trimStart();
    const data: Record<string, string | string[]> = {};

    for (const line of frontmatterBlock.split("\n")) {
        const [rawKey, ...rawValueParts] = line.split(":");
        if (!rawKey || rawValueParts.length === 0) continue;

        const key = rawKey.trim();
        const rawValue = rawValueParts.join(":").trim();

        if (rawValue.startsWith("[") && rawValue.endsWith("]")) {
            data[key] = rawValue
                .slice(1, -1)
                .split(",")
                .map((value) => value.trim().replace(/^\"|\"$/g, "").replace(/^'|'$/g, ""))
                .filter(Boolean);
            continue;
        }

        data[key] = rawValue.replace(/^\"|\"$/g, "").replace(/^'|'$/g, "");
    }

    return { data: data as Partial<Frontmatter>, content };
}

const REQUIRED_FRONTMATTER_FIELDS = ["title", "image", "date", "excerpt"] as const;

function validateFrontmatter(frontmatter: Partial<Frontmatter>, slug: string, filename: string): Frontmatter {
    const missingFields = REQUIRED_FRONTMATTER_FIELDS.filter((field) => {
        const value = frontmatter[field];
        return typeof value !== "string" || value.trim() === "";
    });

    if (missingFields.length > 0) {
        throw new Error(`Invalid frontmatter in articles/${filename}: missing or empty required field(s): ${missingFields.join(", ")}`);
    }

    const date = new Date(frontmatter.date!);
    if (Number.isNaN(date.getTime())) {
        throw new Error(`Invalid frontmatter in articles/${filename}: field "date" must be a valid date (received "${frontmatter.date}")`);
    }

    return {
        slug: frontmatter.slug ?? slug,
        title: frontmatter.title!,
        image: frontmatter.image!,
        authors: frontmatter.authors ?? [],
        tags: Array.isArray(frontmatter.tags) ? frontmatter.tags.filter((tag): tag is string => typeof tag === "string") : [],
        date: frontmatter.date!,
        excerpt: frontmatter.excerpt!,
    };
}

export async function getStaticProps() {
    const articlesDir = path.join(process.cwd(), "articles");
    const files = fs.readdirSync(articlesDir).filter((filename) => filename.endsWith(".md"));

    const posts = files.map((filename) => {
        const slug = filename.replace(/\.md$/, "");
        const markdownWithMeta = fs.readFileSync(path.join(articlesDir, filename), "utf-8");
        const { data: rawFrontmatter, content: markdownContent } = parseFrontmatter(markdownWithMeta);
        const frontmatter = validateFrontmatter(rawFrontmatter, slug, filename);
        const readingTime = calculateReadingTime(markdownContent);

        return {
            slug,
            frontmatter,
            readingTime,
            content: markdownContent,
            date: frontmatter.date,
        };
    });

    posts.sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());

    return {
        props: { posts },
    };
}

export default function Search({ posts }: { posts: PostProps[] }) {
    const [search, setSearch] = useState("");

    // Memoize filteredPosts to avoid re-calculating on every render unless `posts` or `search` changes
    const filteredPosts = useMemo(() => {
        const searchTerm = search.toLowerCase();
        return posts.filter((post) => {
            const title = post.frontmatter?.title?.toLowerCase() || "";
            const excerpt = post.frontmatter?.excerpt?.toLowerCase() || "";
            const tags = post.frontmatter.tags?.join(" ").toLowerCase() || "";
            const content = post.content?.toLowerCase() || "";
            return title.includes(searchTerm) || excerpt.includes(searchTerm) || tags.includes(searchTerm) || content.includes(searchTerm);
        });
    }, [posts, search]);

    return (
        <>
            <Head>
                <title>Blog - Anderson Marlon</title>
                <link rel="icon" type="image/png" href="/campinasfighters.png" />
            </Head>

            <Navigation />
            <HomeDetails>
                <div className="blogSearch">
                    <h1 className="title">Blog</h1>
                    <input type="text" className="search" placeholder="Pesquisar..." value={search} onChange={(e) => setSearch(e.target.value)} />

                    <div className="article">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map((post) => {
                                return (
                                    <Link href={`/artigo/${post.slug}`} key={post.slug}>
                                        <div className="content">
                                            <p className="title">{post.frontmatter?.title}</p>
                                            <p className="description">{post.frontmatter?.excerpt}</p>
                                            <p className="small">
                                                {formatDate(post.frontmatter?.date)} • {post.frontmatter.tags?.[0] ?? ""} • {post.readingTime} min de leitura
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })
                        ) : (
                            <p>No articles found for your search.</p>
                        )}
                    </div>
                </div>
            </HomeDetails>
            <Footer />
        </>
    );
}
