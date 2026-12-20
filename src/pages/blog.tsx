import fs from "fs";
import path from "path";
import calculateReadingTime from "@/utils/calculateReadingTime";
import { parseArticle } from "@/utils/frontmatter";
import toPlainText from "@/utils/toPlainText";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { generateNextSeo } from "next-seo/pages";
import Head from "next/head";
import Footer from "@/components/Footer";
import HomeDetails from "@/components/HomeDetails";
import formatDate from "@/utils/formatDate";
import Navigation from "@/components/Navigation";
import { PostProps } from "@/types/PostProps";

const PAGE_SIZE = 20;
const SITE_URL = "https://yagasaki.vercel.app";

type BlogIndexEntry = {
    slug: string;
    title: string;
    excerpt: string;
    tags?: string[];
    date: string;
    readingTime: number;
    searchText: string;
};

export async function getStaticProps() {
    const articlesDir = path.join(process.cwd(), "articles");
    const files = fs.readdirSync(articlesDir).filter((filename) => filename.endsWith(".md"));

    const posts = files.map((filename) => {
        const slug = filename.replace(/\.md$/, "");
        const markdownWithMeta = fs.readFileSync(path.join(articlesDir, filename), "utf-8");
        const { frontmatter, content } = parseArticle(markdownWithMeta, slug, filename);
        const readingTime = calculateReadingTime(toPlainText(content));

        return {
            slug,
            frontmatter,
            readingTime,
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
    const [page, setPage] = useState(1);
    const [searchIndex, setSearchIndex] = useState<BlogIndexEntry[] | null>(null);

    useEffect(() => {
        if (!search.trim() || searchIndex) return;

        let cancelled = false;
        fetch("/blog-index.json")
            .then((response) => response.json())
            .then((data: BlogIndexEntry[]) => {
                if (!cancelled) setSearchIndex(Array.isArray(data) ? data : []);
            })
            .catch(() => {
                if (!cancelled) setSearchIndex([]);
            });

        return () => {
            cancelled = true;
        };
    }, [search, searchIndex]);

    const filteredPosts = useMemo(() => {
        const searchTerm = search.trim().toLowerCase();
        if (!searchTerm) return posts;

        if (searchIndex) {
            return searchIndex
                .filter((entry) => {
                    return (
                        entry.title.toLowerCase().includes(searchTerm) ||
                        entry.excerpt.toLowerCase().includes(searchTerm) ||
                        entry.tags?.join(" ").toLowerCase().includes(searchTerm) ||
                        entry.searchText.includes(searchTerm)
                    );
                })
                .map((entry) => {
                    const post = posts.find((item) => item.slug === entry.slug);
                    return (
                        post ?? {
                            slug: entry.slug,
                            date: entry.date,
                            readingTime: entry.readingTime,
                            frontmatter: {
                                slug: entry.slug,
                                title: entry.title,
                                image: "",
                                tags: entry.tags ?? [],
                                date: entry.date,
                                excerpt: entry.excerpt,
                            },
                        }
                    );
                });
        }

        return posts.filter((post) => {
            const title = post.frontmatter?.title?.toLowerCase() || "";
            const excerpt = post.frontmatter?.excerpt?.toLowerCase() || "";
            const tags = post.frontmatter.tags?.join(" ").toLowerCase() || "";
            return title.includes(searchTerm) || excerpt.includes(searchTerm) || tags.includes(searchTerm);
        });
    }, [posts, search, searchIndex]);

    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));

    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [page, totalPages]);

    const visiblePosts = filteredPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <>
            <Head>{generateNextSeo({
                title: "Blog",
                description: "Artigos sobre engenharia de software, IA, segurança e projetos de Anderson Marlon.",
                canonical: `${SITE_URL}/blog`,
                openGraph: {
                                    url: `${SITE_URL}/blog`,
                                    title: "Blog - Anderson Marlon",
                                    description: "Artigos sobre engenharia de software, IA, segurança e projetos de Anderson Marlon.",
                                    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Blog - Anderson Marlon", type: "image/jpeg" }],
                                    siteName: "Anderson Marlon",
                                    type: "website",
                                },
                twitter: { handle: "@yagasaki7k", site: "@yagasaki7k", cardType: "summary_large_image" }
            })}</Head>

            <Navigation />
            <HomeDetails>
                <div className="blogSearch">
                    <h1 className="title">Blog</h1>
                    <label className="sr-only" htmlFor="blog-search">
                        Pesquisar artigos
                    </label>
                    <input
                        id="blog-search"
                        type="search"
                        className="search"
                        placeholder="Pesquisar..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                    />
                    {search.trim() && !searchIndex ? <p className="small">Carregando busca completa...</p> : null}

                    <div className="article">
                        {visiblePosts.length > 0 ? (
                            visiblePosts.map((post) => {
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

                    {totalPages > 1 ? (
                        <nav className="pagination" aria-label="Blog pages">
                            <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page <= 1}>
                                Previous
                            </button>
                            <span aria-live="polite">
                                Page {page} of {totalPages}
                            </span>
                            <button type="button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={page >= totalPages}>
                                Next
                            </button>
                        </nav>
                    ) : null}
                </div>
            </HomeDetails>
            <Footer />
        </>
    );
}
