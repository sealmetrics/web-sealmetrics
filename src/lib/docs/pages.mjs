/**
 * The docs page list, read straight from content/docs.
 *
 * Fumadocs (src/lib/docs/source.ts) owns the rendered tree, but its source is a
 * virtual module (`fumadocs-mdx:collections/server`) that only resolves inside
 * the Next build. The sitemap, the postbuild scripts and the tests run outside
 * it, so they read the same files with the same rule Fumadocs applies:
 *
 *   content/docs/index.mdx          → /docs
 *   content/docs/api/index.mdx      → /docs/api
 *   content/docs/api/oauth.mdx      → /docs/api/oauth
 *
 * Plain ESM with no dependency, so `src/app/sitemap.ts` imports it and so do
 * `scripts/docs-*.mjs` and `tests/docs-*.test.mjs`. One reader, one rule: the
 * sitemap, llms.txt and the docs-raw mirrors cannot disagree about which docs
 * pages exist.
 *
 * `unlisted: true` in frontmatter is the Docusaurus flag for a page that is
 * published but kept out of search (noindex, no sitemap, no llms.txt). It is
 * honoured here and by the page's `robots` metadata.
 */
import fs from "node:fs";
import path from "node:path";

export const DOCS_DIR = path.join(process.cwd(), "content", "docs");

/** Section labels for the pages that sit at the docs root, not in a folder. */
const ROOT_LABELS = {
  index: "Documentation Home",
  intro: "Introduction",
  "ai-usage": "AI Usage Policy",
  changelog: "Release Notes",
};

/**
 * Parse the small YAML subset the docs frontmatter uses: `key: value` on one
 * line, value bare, "double-quoted" (JSON escapes) or 'single-quoted'.
 * @param {string} raw
 * @returns {{ data: Record<string, string | boolean>, body: string }}
 */
export function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: raw };
  /** @type {Record<string, string | boolean>} */
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      try {
        value = JSON.parse(value);
      } catch {
        value = value.slice(1, -1);
      }
    } else if (value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1).replace(/''/g, "'");
    }
    data[kv[1]] = value === "true" ? true : value === "false" ? false : value;
  }
  return { data, body: raw.slice(m[0].length) };
}

/** Folder order from meta.json `pages`; anything unlisted follows, sorted. */
function ordered(dir, names) {
  const metaPath = path.join(dir, "meta.json");
  const listed = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf8")).pages ?? [] : [];
  const rank = new Map(listed.map((n, i) => [n, i]));
  return [...names].sort((a, b) => {
    const ra = rank.has(a) ? rank.get(a) : Infinity;
    const rb = rank.has(b) ? rank.get(b) : Infinity;
    return ra === rb ? a.localeCompare(b) : ra - rb;
  });
}

function folderTitle(dir, fallback) {
  const metaPath = path.join(dir, "meta.json");
  if (!fs.existsSync(metaPath)) return fallback;
  return JSON.parse(fs.readFileSync(metaPath, "utf8")).title ?? fallback;
}

/**
 * @typedef {object} DocsPage
 * @property {string} rel          content path without extension, e.g. "api/oauth", "api/index"
 * @property {string} file         absolute path of the .mdx/.md file
 * @property {string[]} slugs      Fumadocs slugs, e.g. ["api", "oauth"]; [] for the docs home
 * @property {string} route        "/docs/api/oauth" (no trailing slash; "/docs" for the home)
 * @property {string} url          canonical URL, with the trailing slash
 * @property {string} rawPath      mirror path under /docs-raw/, e.g. "api/oauth.txt", "api/index.txt"
 * @property {string} title
 * @property {string} description
 * @property {boolean} unlisted
 * @property {string} section      top-level section label, for llms.txt
 */

/**
 * Every docs page in sidebar order (meta.json), including unlisted ones.
 * @returns {DocsPage[]}
 */
let cache = null;
export function docsPages() {
  // Read once per process: the page renders call this for every docs page.
  if (cache) return cache;
  /** @type {DocsPage[]} */
  const out = [];
  const walk = (dir, relDir, section) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const byName = new Map();
    for (const e of entries) {
      if (e.isDirectory()) byName.set(e.name, e);
      else if (/\.mdx?$/.test(e.name)) byName.set(e.name.replace(/\.mdx?$/, ""), e);
    }
    // A folder's own index page leads the folder.
    const names = ordered(dir, [...byName.keys()]);
    if (names.includes("index")) names.unshift(...names.splice(names.indexOf("index"), 1));
    for (const name of names) {
      const e = byName.get(name);
      const rel = relDir ? `${relDir}/${name}` : name;
      if (e.isDirectory()) {
        const label = section ?? folderTitle(path.join(dir, name), name);
        walk(path.join(dir, name), rel, label);
        continue;
      }
      const file = path.join(dir, e.name);
      const { data } = parseFrontmatter(fs.readFileSync(file, "utf8"));
      const slugs = rel.split("/");
      if (slugs[slugs.length - 1] === "index") slugs.pop();
      const route = slugs.length ? `/docs/${slugs.join("/")}` : "/docs";
      out.push({
        rel,
        file,
        slugs,
        route,
        url: `https://sealmetrics.com${route}/`,
        rawPath: `${rel}.txt`,
        title: String(data.title ?? name),
        description: typeof data.description === "string" ? data.description : "",
        unlisted: data.unlisted === true || data.draft === true,
        section: section ?? ROOT_LABELS[name] ?? String(data.title ?? name),
      });
    }
  };
  walk(DOCS_DIR, "", null);
  cache = out;
  return out;
}

/** Indexable docs pages: what goes in the sitemap, llms.txt and docs-raw. */
export function indexableDocsPages() {
  return docsPages().filter((p) => !p.unlisted);
}

/**
 * The docs page for a set of Fumadocs slugs, or null.
 * @param {string[]} slugs
 */
export function docsPageBySlugs(slugs) {
  const route = slugs.length ? `/docs/${slugs.join("/")}` : "/docs";
  return docsPages().find((p) => p.route === route) ?? null;
}

/* --------------------------------------------------------------- FAQ */

/**
 * Pages that carried FAQPage JSON-LD on docs.sealmetrics.com: every faq/ page
 * except the index and the glossary (scripts/generate-faq-schema.mjs there),
 * plus the two pages whose schema was written by hand. The hand-written blocks
 * are NOT copied — two of them had drifted from the page (the billing one still
 * promised a 14-day trial). The questions are read from the visible content.
 */
const FAQ_PAGES = new Set([
  "faq/attribution",
  "faq/consentless-analytics",
  "faq/ga4-vs-sealmetrics",
  "faq/implementation",
  "faq/privacy-security",
  "faq/privacy-technical",
  "faq/product",
  "billing/faq",
  "security-privacy/consentless-analytics",
]);

/** Markdown/MDX → plain text, for the JSON-LD `text` field. */
function plain(md) {
  // Inline code is visible text (`<head>`, `sealmetrics.conv()`): park it
  // before the tag and markup passes below, or `<head>` reads as a tag and
  // the answer becomes "in the of your website".
  const code = [];
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`\n]+)`/g, (_, c) => `\u0000${code.push(c) - 1}\u0000`)
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/^\s*:::.*$/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*\|?[\s:|-]+\|\s*$/gm, " ")
    .replace(/\|/g, " ")
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|[\s(])[*_]([^*_\n]+)[*_](?=[\s).,;:!?]|$)/g, "$1$2")
    .replace(/\\([\\`*_{}[\]()#+.!<>-])/g, "$1")
    .replace(/\s+/g, " ")
    .replace(/\u0000(\d+)\u0000/g, (_, i) => code[Number(i)])
    .trim();
}

/** A heading's visible text: no custom id, no inline markup. */
function headingText(h) {
  return plain(h.replace(/\s*\[#[^\]]+\]\s*$/, ""));
}

/**
 * Visible question/answer pairs of a docs page, or [] when the page is not an
 * FAQ page. A question is an H2 or H3 that ends in "?"; its answer is
 * everything up to the next heading or `---` rule. Headings that are not
 * questions ("Summary", "Feature Comparison") are page structure, and Google
 * flags non-question FAQPage entries, so they are skipped.
 * @param {string} rel  content path without extension, e.g. "faq/product"
 * @returns {{ question: string, answer: string }[]}
 */
export function faqItems(rel) {
  if (!FAQ_PAGES.has(rel)) return [];
  const page = docsPages().find((p) => p.rel === rel);
  if (!page) return [];
  const { body } = parseFrontmatter(fs.readFileSync(page.file, "utf8"));
  const items = [];
  let question = null;
  let buf = [];
  let inFence = false;
  const flush = () => {
    if (question) {
      const answer = plain(buf.join("\n"));
      if (answer) items.push({ question, answer });
    }
    question = null;
    buf = [];
  };
  for (const line of body.split("\n")) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (!inFence) {
      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) {
        flush();
        const text = headingText(h[2]);
        if ((h[1].length === 2 || h[1].length === 3) && /\?$/.test(text)) question = text;
        continue;
      }
      if (/^---\s*$/.test(line)) {
        flush();
        continue;
      }
    }
    if (question) buf.push(line);
  }
  flush();
  return items;
}
