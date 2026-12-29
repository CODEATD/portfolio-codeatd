import { marked } from "marked";

// Helpers (server-side)

//* WordPress: GET /pages?slug  returns an array with one page
export async function getPageBySlug(slug: string) {
    // Fetch page collection filtered by slug
    const res = await fetch(`${import.meta.env.API_URL}/pages?slug=${slug}`);
    const json = await res.json();
    // Return first match from the array
    return json[0];
}

//* WordPress: GET /{type} returns all entries of a post type (handles >100 items automatically)
export async function getPostType(type: string, query = "") {
    // per_page=100 → not only the first 10; query → extra params, e.g. "&orderby=menu_order&order=asc"
    const firstRes = await fetch(`${import.meta.env.API_URL}/${type}?per_page=100${query}`);
    const firstPage = await firstRes.json();
    const totalPages = Number(firstRes.headers.get("X-WP-TotalPages") ?? 1);

    if (!Array.isArray(firstPage) || totalPages <= 1) return firstPage;

    const rest = await Promise.all(
        Array.from({ length: totalPages - 1 }, (_, i) =>
            fetch(`${import.meta.env.API_URL}/${type}?per_page=100&page=${i + 2}${query}`).then((r) => r.json()),
        ),
    );
    return firstPage.concat(...rest); // an array (no json[0])
}

//* WordPress: GET /codeatd/v1/options returns all ACF Site Settings fields
export async function getOptions() {
    const res = await fetch(`${import.meta.env.API_CUSTOM_URL}/options`);
    return res.json(); // an object, not an array (no json[0])
}

//* paginate() makes "/blog/2", but /blog/[slug] (SSR) would catch that URL first.
//* WordPress-style "/blog/page/2" has one more segment, so it never clashes
export function withPagePrefix<T extends { params: { page?: string | number } }>(paths: T[]) {
    return paths.map((path) => ({
        ...path,
        params: { ...path.params, page: path.params.page ? `page/${path.params.page}` : undefined },
    }));
}

//* Format an ISO date, e.g. "2025-03-15T10:00:00" → "15 mar 2025"
export function formatDate(date: string, locale = "es") {
    return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(new Date(date));
}

//* Decode WordPress HTML entities: "&#8217;" → "’", "&lt;" → "<"
const ENTITIES: Record<string, string> = {
    "&amp;": "&",
    "&hellip;": "…",
    "&nbsp;": " ",
    "&quot;": '"',
    "&lt;": "<",
    "&gt;": ">",
};

export function decodeEntities(text: string) {
    return text
        .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code))) // &#8217;
        .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16))) // &#x27;
        .replace(/&[a-z]+;/g, (entity) => ENTITIES[entity] ?? entity); // &amp;
}

//* Plain text from WordPress HTML: no tags, entities decoded, single spaces
export function toPlainText(html: string) {
    return decodeEntities(html.replace(/<[^>]*>/g, " ")) // tags → spaces
        .replace(/\s+/g, " ")
        .trim();
}

//* Post content (Markdown or HTML, both valid) → HTML
export function contentToHtml(content: string) {
    // <pre> written in HTML may contain blank lines, and Markdown would split it there → keep it aside
    const blocks: string[] = [];
    const safe = content.replace(/<pre[\s\S]*?<\/pre>/g, (pre) => {
        blocks.push(pre);
        return `<!--pre:${blocks.length - 1}-->`;
    });

    const html = marked.parse(safe, { async: false, breaks: true });

    return html.replace(/<!--pre:(\d+)-->/g, (_, i) => blocks[Number(i)]);
}

//* Reading time in minutes (≈200 words per minute), at least 1
export function getReadingTime(html: string) {
    const words = toPlainText(html).split(" ").filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
}

//* Lightweight summary for Header "Recursos" dropdown (counts + latest post + 4 tool logos)
export async function getResourcesSummary() {
    const empty = { postsCount: 0, toolsCount: 0, latestPost: null, sampleTools: [] };
    try {
        const [postsRes, toolsRes] = await Promise.all([
            fetch(`${import.meta.env.API_URL}/posts?per_page=1&_fields=slug,title,featured_media,featured_images`),
            fetch(`${import.meta.env.API_URL}/tool?per_page=8&_fields=title,featured_media,featured_images`),
        ]);

        const posts = postsRes.ok ? await postsRes.json() : [];
        const tools = toolsRes.ok ? await toolsRes.json() : [];

        return {
            postsCount: Number(postsRes.headers.get("X-WP-Total") ?? posts.length ?? 0),
            toolsCount: Number(toolsRes.headers.get("X-WP-Total") ?? tools.length ?? 0),
            latestPost: Array.isArray(posts) && posts[0] ? posts[0] : null,
            sampleTools: Array.isArray(tools) ? tools : [],
        };
    } catch {
        return empty;
    }
}