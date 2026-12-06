import matter from "gray-matter";
import type { Frontmatter } from "../types/Frontmatter";

const REQUIRED_FIELDS = ["title", "image", "date", "excerpt"] as const;

type RawFrontmatter = Partial<Record<keyof Frontmatter, unknown>>;

function requiredString(value: unknown, field: string, filename: string): string {
    if (typeof value !== "string" || value.trim() === "") {
        throw new Error(`Invalid frontmatter in articles/${filename}: missing or empty required field "${field}"`);
    }

    return value;
}

function stringArray(value: unknown): string[] {
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function normalizeDate(value: unknown, filename: string): string {
    if (value instanceof Date) {
        if (Number.isNaN(value.getTime())) throw new Error(`Invalid frontmatter in articles/${filename}: field "date" must be a valid date`);
        return value.toISOString();
    }

    const date = requiredString(value, "date", filename);
    if (Number.isNaN(new Date(date).getTime())) {
        throw new Error(`Invalid frontmatter in articles/${filename}: field "date" must be a valid date (received "${date}")`);
    }

    return date;
}

export function validateFrontmatter(rawFrontmatter: RawFrontmatter, slug: string, filename: string): Frontmatter {
    const missingFields = REQUIRED_FIELDS.filter((field) => {
        const value = rawFrontmatter[field];
        return !(value instanceof Date) && (typeof value !== "string" || value.trim() === "");
    });

    if (missingFields.length > 0) {
        throw new Error(`Invalid frontmatter in articles/${filename}: missing or empty required field(s): ${missingFields.join(", ")}`);
    }

    return {
        slug: typeof rawFrontmatter.slug === "string" && rawFrontmatter.slug.trim() ? rawFrontmatter.slug : slug,
        title: requiredString(rawFrontmatter.title, "title", filename),
        image: requiredString(rawFrontmatter.image, "image", filename),
        authors: stringArray(rawFrontmatter.authors),
        tags: stringArray(rawFrontmatter.tags),
        date: normalizeDate(rawFrontmatter.date, filename),
        excerpt: requiredString(rawFrontmatter.excerpt, "excerpt", filename),
    };
}

export function parseArticle(markdown: string, slug: string, filename: string): { frontmatter: Frontmatter; content: string } {
    const { data, content } = matter(markdown);
    return {
        frontmatter: validateFrontmatter(data as RawFrontmatter, slug, filename),
        content,
    };
}
