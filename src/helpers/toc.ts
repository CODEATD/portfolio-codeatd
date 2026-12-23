import { toPlainText } from "@/helpers";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

const HEADING_RE = /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi;
const ID_ATTR_RE = /\sid=(["'])([^"']+)\1/i;

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

//* Injects unique slug IDs into <h2> and <h3> tags and returns the extracted TOC headings (SSR)
export function withHeadingIds(html: string): { html: string; headings: TocHeading[] } {
  const headings: TocHeading[] = [];
  const usedIds = new Set<string>();

  const transformed = html.replace(
    HEADING_RE,
    (match, rawLevel: string, attrs: string, inner: string) => {
      const text = toPlainText(inner);
      if (!text) return match;

      const level = Number(rawLevel) as 2 | 3;
      const existingId = attrs.match(ID_ATTR_RE)?.[2];

      let id = existingId || slugifyHeading(text) || `seccion-${headings.length + 1}`;
      if (usedIds.has(id)) {
        let suffix = 2;
        while (usedIds.has(`${id}-${suffix}`)) suffix++;
        id = `${id}-${suffix}`;
      }
      usedIds.add(id);

      headings.push({ id, text, level });

      if (existingId && existingId === id) return match;
      const cleanAttrs = existingId ? attrs.replace(ID_ATTR_RE, "") : attrs;
      return `<h${level}${cleanAttrs} id="${id}">${inner}</h${level}>`;
    },
  );

  return { html: transformed, headings };
}
