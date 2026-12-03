#!/usr/bin/env node
/**
 * Gate for the docs' machine surface (what scripts/docs-llms.mjs writes).
 *
 * Fails the build when:
 *   - an indexable docs page is missing from out/sitemap.xml, or the sitemap
 *     lists a /docs/ URL that is not an indexable docs page;
 *   - out/docs/llms.txt does not list every indexable docs page exactly once,
 *     lists something else, or an entry is not in the format the MCP server
 *     parses (`- [Title](URL): description` + `  Raw: <url>` on the next line);
 *   - a `Raw:` URL has no file in out/docs-raw/, a mirror is empty, or a
 *     mirror exists for a page that is not listed (a stale or unlisted page
 *     would keep answering get_doc);
 *   - out/docs/llms-full.txt is missing a page;
 *   - out/docs/openapi.json, which the API reference links, is missing or
 *     not JSON.
 *
 * Run: node scripts/docs-audit-surface.mjs   (postbuild; needs out/)
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { docsPages, indexableDocsPages } from "../src/lib/docs/pages.mjs";

const OUT = path.join(process.cwd(), "out");
const SITE = "https://sealmetrics.com";
const failures = [];
const fail = (msg) => failures.push(msg);

for (const f of ["sitemap.xml", "docs/llms.txt", "docs/llms-full.txt"]) {
  if (!existsSync(path.join(OUT, f))) {
    console.error(`[docs-audit-surface] out/${f} missing — run \`npm run build\` first.`);
    process.exit(1);
  }
}

const pages = indexableDocsPages();
const byUrl = new Map(pages.map((p) => [p.url, p]));
const unlisted = docsPages().filter((p) => p.unlisted);

/* ------------------------------------------------------------ sitemap */

const sitemap = readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const sitemapDocs = new Set(
  [...sitemap.matchAll(/<loc>(https:\/\/sealmetrics\.com\/docs\/[^<]*)<\/loc>/g)].map((m) => m[1])
);
// /docs/mcp/ is a page of its own (src/app/(en)/docs/mcp), not a content/docs page.
const OWN_PAGES = new Set([`${SITE}/docs/mcp/`]);
for (const p of pages) if (!sitemapDocs.has(p.url)) fail(`sitemap: missing ${p.url}`);
for (const u of sitemapDocs) {
  if (!byUrl.has(u) && !OWN_PAGES.has(u)) fail(`sitemap: ${u} is not an indexable docs page`);
}
for (const p of unlisted) if (sitemapDocs.has(p.url)) fail(`sitemap: unlisted page ${p.url} is in the sitemap`);

/* ----------------------------------------------------------- llms.txt */

const lines = readFileSync(path.join(OUT, "docs/llms.txt"), "utf8").split("\n");
const ENTRY = /^- \[([^\]]+)\]\((https:\/\/sealmetrics\.com\/docs\/[^)\s]*)\)(?:: (.*))?$/;
const RAW = /^ {2}Raw: (https:\/\/sealmetrics\.com\/docs-raw\/[a-z0-9/_-]+\.txt)$/;
const listed = new Map();
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (!line.startsWith("- [")) continue;
  const m = line.match(ENTRY);
  if (!m) {
    fail(`llms.txt:${i + 1}: entry not in the "- [Title](URL): description" format`);
    continue;
  }
  const [, , url] = m;
  const raw = lines[i + 1]?.match(RAW);
  if (!raw) fail(`llms.txt:${i + 2}: ${url} has no "  Raw: https://sealmetrics.com/docs-raw/….txt" line below it`);
  if (listed.has(url)) fail(`llms.txt: ${url} is listed twice`);
  listed.set(url, raw?.[1] ?? null);
}
for (const p of pages) if (!listed.has(p.url)) fail(`llms.txt: missing ${p.url}`);
for (const u of listed.keys()) if (!byUrl.has(u)) fail(`llms.txt: ${u} is not an indexable docs page`);

/* ----------------------------------------------------------- docs-raw */

const rawDir = path.join(OUT, "docs-raw");
const expectedRaw = new Set();
for (const [url, rawUrl] of listed) {
  if (!rawUrl) continue;
  const p = byUrl.get(url);
  if (p && rawUrl !== `${SITE}/docs-raw/${p.rawPath}`) fail(`llms.txt: ${url} Raw: should be ${SITE}/docs-raw/${p.rawPath}`);
  const file = path.join(OUT, new URL(rawUrl).pathname);
  expectedRaw.add(file);
  if (!existsSync(file)) {
    fail(`docs-raw: ${rawUrl} does not exist in out/`);
    continue;
  }
  const text = readFileSync(file, "utf8");
  if (text.replace(/^# .*\n\nURL: .*\n/, "").trim().length < 100) fail(`docs-raw: ${rawUrl} is empty`);
  // Code is content: the tracker pages name `<script>` and `<head>` inline.
  const prose = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  if (/<script\b|<style\b/i.test(prose)) fail(`docs-raw: ${rawUrl} carries HTML script/style residue`);
}
const walk = (dir, acc = []) => {
  if (!existsSync(dir)) return acc;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
};
for (const file of walk(rawDir)) {
  if (!expectedRaw.has(file)) fail(`docs-raw: ${path.relative(OUT, file)} is not listed in docs/llms.txt`);
}

/* ------------------------------------------------------ llms-full.txt */

const full = readFileSync(path.join(OUT, "docs/llms-full.txt"), "utf8");
const fullUrls = new Set([...full.matchAll(/^URL: (\S+)$/gm)].map((m) => m[1]));
for (const p of pages) if (!fullUrls.has(p.url)) fail(`llms-full.txt: missing ${p.url}`);
for (const p of unlisted) if (fullUrls.has(p.url) || listed.has(p.url)) fail(`llms: unlisted page ${p.url} is published`);

/* ------------------------------------------------------- openapi.json */

const openapi = path.join(OUT, "docs/openapi.json");
if (!existsSync(openapi)) fail("out/docs/openapi.json missing (public/docs/openapi.json)");
else {
  try {
    const spec = JSON.parse(readFileSync(openapi, "utf8"));
    if (!spec.openapi || !spec.paths) fail("docs/openapi.json is not an OpenAPI document");
  } catch {
    fail("docs/openapi.json is not valid JSON");
  }
}

/* ------------------------------------------------------------- report */

console.log(
  `[docs-audit-surface] ${pages.length} indexable docs pages · ${listed.size} in docs/llms.txt · ` +
    `${expectedRaw.size} Raw mirrors · ${sitemapDocs.size} /docs/ sitemap URLs`
);
if (failures.length) {
  console.error(`[docs-audit-surface] ${failures.length} failure(s):`);
  for (const f of failures.slice(0, 60)) console.error(`  - ${f}`);
  if (failures.length > 60) console.error(`  … +${failures.length - 60} more`);
  process.exit(1);
}
console.log("[docs-audit-surface] 0 failures — sitemap, docs/llms.txt, docs-raw and llms-full agree.");
