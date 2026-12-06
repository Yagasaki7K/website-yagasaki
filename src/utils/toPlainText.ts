const NAMED_ENTITIES: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
};

function decodeEntities(text: string): string {
    return text
        .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
        .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number.parseInt(code, 10)))
        .replace(/&([a-z]+);/gi, (match, name: string) => NAMED_ENTITIES[name.toLowerCase()] ?? match);
}

export default function toPlainText(input: string): string {
    if (!input.trim()) return "";

    return decodeEntities(input)
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/```[^\n]*\n?/g, " ")
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1 ")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1 ")
        .replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1 ")
        .replace(/<(?:https?:\/\/|mailto:)[^>\s]+>/gi, " ")
        .replace(/https?:\/\/\S+/gi, " ")
        .replace(/www\.\S+/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/^\s{0,3}(?:#{1,6}\s+|>\s?|[-+*]\s+|\d+[.)]\s+)/gm, "")
        .replace(/^\s*(?:[-*_]\s*){3,}$/gm, " ")
        .replace(/(\*\*|__|\*|_|`)/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
