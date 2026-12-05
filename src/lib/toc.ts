import { readFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";

export type TocItem = { id: string; title: string; children: TocItem[] };

// Builds the right-sidebar table of contents from the `##` and `###`
// headings of a module's MDX file. Ids match the ones rehype-slug generates.
export async function getToc(slug: string): Promise<TocItem[]> {
  "use cache";
  const file = path.join(process.cwd(), "src/content", `${slug}.mdx`);
  const source = await readFile(file, "utf8");
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  let inFence = false;

  for (const line of source.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;

    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const title = toPlainText(match[2]);
    const id = slugger.slug(title);
    const level = match[1].length;

    if (level === 2) toc.push({ id, title, children: [] });
    else if (level === 3 && toc.length > 0) {
      toc[toc.length - 1].children.push({ id, title, children: [] });
    }
  }
  return toc;
}

// Heading text as rehype-slug sees it: no markdown markers, entities decoded.
function toPlainText(markdown: string) {
  return markdown
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}
