import GithubSlugger from "github-slugger";

export type TocItem = { id: string; text: string };

// Mirrors rehype-slug: slug every heading in document order so duplicate
// headings get the same -1, -2 suffixes, then keep the H2s.
export function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const hashes = match[1] ?? "";
    const text = (match[2] ?? "")
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[`*_]/g, "");
    const id = slugger.slug(text);
    if (hashes.length === 2) items.push({ id, text });
  }
  return items;
}
