import fs from "fs";
import path from "path";
import { marked } from "marked";
import { GetStaticPaths, GetStaticProps } from "next";
import ArticleDetails from "@/components/ArticleDetails";
import calculateReadingTime from "@/utils/calculateReadingTime";
import { parseArticle } from "@/utils/frontmatter";
import toPlainText from "@/utils/toPlainText";
import formatDate from "@/utils/formatDate";
import { generateNextSeo } from "next-seo/pages";
import Head from "next/head";
import Script from "next/script";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { PostProps } from "@/types/PostProps";
import { useEffect, useState } from "react";

declare global {
    interface Window {
        hljs?: {
            highlightAll: () => void;
        };
    }
}

export const getStaticPaths: GetStaticPaths = async () => {
    const articlesDirectory = path.join("articles");
    const fileNames = fs.readdirSync(articlesDirectory);
    const paths = fileNames
        .filter((fileName) => fileName.endsWith(".md"))
        .map((fileName) => ({
            params: { slug: fileName.replace(/\.md$/, "") },
        }));

    return {
        paths,
        fallback: false,
    };
};

export const getStaticProps: GetStaticProps<PostProps> = async ({ params }) => {
    const slug = params?.slug as string;
    if (!slug) {
        return { notFound: true };
    }

    const filePath = path.join("articles", `${slug}.md`);
    if (!fs.existsSync(filePath)) {
        return { notFound: true };
    }

    const markdownWithMeta = fs.readFileSync(filePath, "utf-8");
    const { frontmatter: validatedFrontmatter, content } = parseArticle(markdownWithMeta, slug, `${slug}.md`);

    if (!content) {
        console.error(`Content not found for slug: ${slug}`);
        return { notFound: true };
    }

    marked.use({
        renderer: {
            heading({ tokens, depth }) {
                const text = this.parser.parseInline(tokens);
                const plain = text.replace(/<[^>]*>/g, "");
                const id = plain
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .toLowerCase()
                    .replace(/[^a-z0-9\s-]/g, "")
                    .trim()
                    .replace(/\s+/g, "-");
                return `<h${depth} id="${id}">${text}</h${depth}>\n`;
            },
        },
    });
    const renderedContent = await marked(content);

    return {
        props: {
            frontmatter: validatedFrontmatter,
            slug,
            content: renderedContent || "",
            viewCount: 0,
            date: validatedFrontmatter.date ?? "",
            readingTime: calculateReadingTime(toPlainText(content)),
        },
    };
};

export default function PostPage({
    frontmatter,
    content = "",
    readingTime,
    slug: articleSlug,
}: PostProps) {
    const articlePath = `/artigo/${frontmatter?.slug ?? articleSlug ?? ""}`;
    const canonicalUrl = `https://yagasaki.vercel.app${articlePath}`;
    const ogImage = `https://yagasaki.vercel.app/og/${frontmatter?.slug ?? articleSlug ?? ""}.jpg`;

    useEffect(() => {
        if (typeof window !== "undefined" && content) {
            window.hljs?.highlightAll();
        }
    }, [content]);

    const [readingProgress, setReadingProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            setReadingProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
        };
        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
        return () => {
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
        };
    }, []);

    if (
        !frontmatter ||
        !frontmatter.title ||
        !frontmatter.excerpt ||
        !frontmatter.date ||
        !frontmatter.image ||
        !content
    ) {
        return <p>Conteúdo não disponível</p>;
    }

    return (
        <>
            <Head>{generateNextSeo({
                title: frontmatter.title || "Post",
                description: frontmatter.excerpt || "Descrição indisponível",
                canonical: canonicalUrl,
                openGraph: {
                                    url: canonicalUrl,
                                    title: frontmatter.title || "Post",
                                    description: frontmatter.excerpt || "Descrição indisponível",
                                    images: [
                                        {
                                            url: ogImage,
                                            width: 1200,
                                            height: 630,
                                            alt: frontmatter.title || "Imagem",
                                            type: "image/jpeg",
                                        },
                                    ],
                                    siteName: "Anderson Marlon",
                                    type: "article",
                                },
                twitter: {
                                    handle: "@yagasaki7k",
                                    site: "@yagasaki7k",
                                    cardType: "summary_large_image",
                                },
                additionalMetaTags: [
                                    { property: "twitter:title", content: frontmatter.title || "Post" },
                                    { property: "twitter:description", content: frontmatter.excerpt || "Descrição indisponível" },
                                    { property: "twitter:image", content: ogImage },
                                    { property: "twitter:url", content: canonicalUrl },
                                ]
            })}</Head>

            <Head>
                <title>{frontmatter.title || "Anderson Marlon"}</title>
                <meta property="og:title" content={frontmatter.title || "Anderson Marlon"} key="og:title" />
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/dracula.min.css" />
                <meta property="og:description" content={frontmatter.excerpt || "Descrição indisponível"} key="og:description" />
                <meta property="og:image" content={ogImage} key="og:image" />
                <meta property="og:image:width" content="1200" key="og:image:width" />
                <meta property="og:image:height" content="630" key="og:image:height" />
                <meta property="og:image:type" content="image/jpeg" key="og:image:type" />
                <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
                <meta name="twitter:title" content={frontmatter.title || "Post"} key="twitter:title" />
                <meta name="twitter:description" content={frontmatter.excerpt || "Descrição indisponível"} key="twitter:description" />
                <meta name="twitter:image" content={ogImage} key="twitter:image" />
                <link rel="icon" type="image/png" href="https://github.com/yagasaki7k.png" />
            </Head>
            <Script
                src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"
                strategy="afterInteractive"
                onLoad={() => window.hljs?.highlightAll()}
            />

            <div
                aria-hidden="true"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    height: "3px",
                    width: `${readingProgress}%`,
                    background: "var(--red)",
                    zIndex: 9999,
                    transition: "width 0.1s linear",
                }}
            />

            <Navigation />

            <ArticleDetails>
                <div className="card card-page text">
                    <div className="title">
                        <h1 className="post-title">
                            {frontmatter.title || "Título indisponível"}
                        </h1>
                    </div>

                    <div className="details">
                        <div className="date">
                            <p>
                                Publicado em <span>{formatDate(frontmatter.date)}</span>
                            </p>
                        </div>
                        <div className="tags">
                            <p className="minRead">
                                Leitura de {readingTime} minutos
                            </p>
                        </div>
                    </div>
                    <div className="post-body">
                        <div dangerouslySetInnerHTML={{ __html: content ?? "" }} />
                    </div>
                </div>
            </ArticleDetails>
            <Footer />
        </>
    );
}
