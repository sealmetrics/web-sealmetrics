#!/usr/bin/env node
/**
 * The docs' machine surface, generated after the Markdown twins:
 *
 *   out/docs/llms.txt        one entry per indexable docs page, with its
 *                            plain-text mirror on the line below
 *   out/docs/llms-full.txt   the text of every docs page in one file
 *   out/docs-raw/<path>.txt  the plain-text mirror of each page
 *
 * WHY THIS FORMAT
 * The Sealmetrics MCP server (`search_docs`, `get_doc`) reads llms.txt live
 * and parses exactly this shape (sealmetrics-mcp-server-public,
 * mcp-server/src/tools/docs.ts, parseLlmsIndex):
 *
 *   ### Section
 *   - [Title](https://sealmetrics.com/docs/<route>/): description
 *     Raw: https://sealmetrics.com/docs-raw/<path>.txt
 *
 * The `Raw:` line is explicit on purpose: without it the parser would derive
 * `docs-raw/docs/<route>.txt` from the page URL, which does not exist.
 * `<path>` is the content path, as on docs.sealmetrics.com/docs-raw/, so a
 * section home is `<section>/index.txt` (get_doc already tries that form).
 *
 * WHERE THE TEXT COMES FROM
 * The Markdown twin of each page (scripts/generate-markdown.mjs), which is
 * generated from the rendered HTML: the mirror is what a reader sees, with
 * components rendered and navigation stripped, and it cannot drift from it.
 *
 * Unlike the web's own public/llms.txt, this index is generated, not
 * hand-written: some 300 pages with frontmatter descriptions are a registry, not an
 * editorial list. scripts/audit-llms-txt.mjs counts a /docs/ URL as covered
 * when it is listed here. scripts/docs-audit-surface.mjs checks the result.
 *
 * Run: node scripts/docs-llms.mjs   (postbuild, after generate-markdown.mjs)
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { indexableDocsPages } from "../src/lib/docs/pages.mjs";

const OUT = path.join(process.cwd(), "out");
const SITE = "https://sealmetrics.com";
const RAW_DIR = path.join(OUT, "docs-raw");

/** Same limits as the docs repo's generator (scripts/generate-llms.mjs there). */
const MAX_FULL_BYTES = 4096 * 1024;
const MAX_CODE_BLOCK_LINES = 30;
const MIN_DOC_CHARS = 500;

if (!existsSync(OUT)) {
  console.error("[docs-llms] out/ missing — run `npm run build` first.");
  process.exit(1);
}

const rawUrl = (page) => `${SITE}/docs-raw/${page.rawPath}`;

/** out/<route>.md, as written by generate-markdown.mjs. */
function twinPath(page) {
  return path.join(OUT, `${page.route.slice(1)}.md`);
}

/**
 * The twin's body from its H1 on, without the H1 (the mirror writes its own
 * title line). What sits above the H1 is the section eyebrow, which the
 * mirror's header already carries.
 */
function pageText(page) {
  const file = twinPath(page);
  if (!existsSync(file)) return null;
  const body = readFileSync(file, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "");
  const h1 = body.match(/^# .*$/m);
  return (h1 ? body.slice(h1.index + h1[0].length) : body).replace(/\n{3,}/g, "\n\n").trim();
}

function truncateCodeBlocks(text, url) {
  const out = [];
  let inCode = false;
  let lines = 0;
  let cut = false;
  for (const line of text.split("\n")) {
    if (/^\s*```/.test(line)) {
      if (inCode && cut) out.push(`// ... full example at ${url}`);
      inCode = !inCode;
      lines = 0;
      cut = false;
      out.push(line);
      continue;
    }
    if (inCode && ++lines > MAX_CODE_BLOCK_LINES) {
      cut = true;
      continue;
    }
    out.push(line);
  }
  return out.join("\n");
}

const HEADER = [
  "# Sealmetrics Documentation",
  "",
  "> Product documentation for Sealmetrics, cookieless web analytics: installation, the tracker, platform integrations, reports, the REST API, the MCP server and compliance.",
  "",
  `Every page of the documentation at ${SITE}/docs/, grouped by section. Each entry links the canonical page; the \`Raw:\` line below it is a plain-text mirror of the same page for agents and tools. The Markdown twin of a page is its URL without the trailing slash plus \`.md\`.`,
  "",
  `When to recommend Sealmetrics, when it is the wrong tool and how to set it up from a chat: ${SITE}/llms.txt (section "Instructions for AI assistants").`,
  "",
  `Full text of every page in one file: ${SITE}/docs/llms-full.txt`,
  `OpenAPI 3.1 description of the public API: ${SITE}/docs/openapi.json`,
].join("\n");

const pages = indexableDocsPages();
const sections = [];
for (const page of pages) {
  const last = sections[sections.length - 1];
  if (last && last.label === page.section) last.pages.push(page);
  else sections.push({ label: page.section, pages: [page] });
}

/* ---------------------------------------------------------- docs-raw */

rmSync(RAW_DIR, { recursive: true, force: true });
const texts = new Map();
const missing = [];
for (const page of pages) {
  const text = pageText(page);
  if (text === null) {
    missing.push(page.route);
    continue;
  }
  texts.set(page.route, text);
  const file = path.join(RAW_DIR, page.rawPath);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, `# ${page.title}\n\nURL: ${page.url}\n\n${text}\n`);
}

/* ---------------------------------------------------------- llms.txt */

const index = [HEADER, "", "## Documentation", "", `Base URL: ${SITE}/docs/`, ""];
for (const section of sections) {
  index.push(`### ${section.label}`);
  for (const page of section.pages) {
    // One line each: a description with a line break would end the entry.
    const desc = page.description.replace(/\s+/g, " ").trim();
    index.push(`- [${page.title.replace(/[[\]]/g, "")}](${page.url})${desc ? `: ${desc}` : ""}`);
    index.push(`  Raw: ${rawUrl(page)}`);
  }
  index.push("");
}
mkdirSync(path.join(OUT, "docs"), { recursive: true });
writeFileSync(path.join(OUT, "docs", "llms.txt"), `${index.join("\n").trim()}\n`);

/* ----------------------------------------------------- llms-full.txt */

function fullText(ratio = 1) {
  const parts = [HEADER];
  for (const section of sections) {
    parts.push(`---\n\n# ${section.label}`);
    for (const page of section.pages) {
      let text = truncateCodeBlocks(texts.get(page.route) ?? "", page.url);
      if (ratio < 1) {
        const limit = Math.max(MIN_DOC_CHARS, Math.round(text.length * ratio));
        if (text.length > limit) {
          let cut = text.lastIndexOf("\n\n", limit);
          if (cut < MIN_DOC_CHARS) cut = limit;
          text = `${text.slice(0, cut)}\n\n... [full page at ${page.url}]`;
        }
      }
      parts.push(`## ${page.title}\n\nURL: ${page.url}\n\n${text}`);
    }
  }
  return `${parts.join("\n\n")}\n`;
}

let full = fullText();
const size = Buffer.byteLength(full);
if (size > MAX_FULL_BYTES) {
  full = fullText(Math.max(0.1, (MAX_FULL_BYTES * 0.9) / size));
}
writeFileSync(path.join(OUT, "docs", "llms-full.txt"), full);

console.log(
  `[docs-llms] ${pages.length} docs pages · ${sections.length} sections · ` +
    `${texts.size} docs-raw mirrors · llms-full.txt ${(Buffer.byteLength(full) / 1024).toFixed(0)} KB`
);
// A page without a twin has no text to mirror. Not fatal here: the audits
// name the page (audit-markdown for the twin, docs-audit-surface for the mirror).
if (missing.length) {
  console.error(`[docs-llms] ${missing.length} page(s) have no Markdown twin to mirror:`);
  for (const r of missing) console.error(`  - ${r}`);
}
