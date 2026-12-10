#!/usr/bin/env node
/**
 * Writes the /docs and /docs-raw redirects of the web's own `vercel.json`
 * (sealmetrics.com), generated — never hand-listed.
 *
 *   node scripts/web-docs-redirects.mjs           rewrite vercel.json
 *   node scripts/web-docs-redirects.mjs --check   exit 1 if it is stale
 *
 * WHY
 * The old docs host (docs.sealmetrics.com, scripts/docs-redirects.mjs) ends in
 * a catch-all, `/:path+` → `sealmetrics.com/docs/:path+/`. For every old URL in
 * scripts/data/docs-redirects.csv it now has an exact rule, but crawlers keep
 * what the catch-all handed them before those rules existed — and an old URL
 * that is not in the CSV still goes through it. Either way the request lands
 * on sealmetrics.com/docs/<old path>, which is a 404 whenever the page moved.
 * On 4 Dec 2026 that was 142 URLs, with Meta's crawler asking for
 * /docs/legacy/v1/* over and over.
 *
 * WHAT
 * For every row of the CSV, the URL the docs host's PATTERNS alone would give
 * (the catch-all's answer) is computed. If that URL is on sealmetrics.com under
 * /docs/ or /docs-raw/, differs from the row's real destination, and is not a
 * page, Markdown twin or docs-raw mirror that exists, it gets a 301 to the real
 * destination. Plus:
 *   - unlisted docs pages, which have no twin and no mirror: their .md and
 *     docs-raw URLs go to the page;
 *   - EXTRA_PATTERNS: whole old trees with no CSV row (legacy/v1).
 * Exact rules come first, patterns last. Existence is read from content/docs
 * (src/lib/docs/pages.mjs), not from out/, so the output does not depend on a
 * build having run.
 *
 * Every other redirect in vercel.json is the web's own and is kept as it is;
 * a /docs or /docs-raw source is owned by this script.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PATTERNS, compileSource, fillDestination, readMap, oldPath, isFilePath } from "./docs-redirects.mjs";
import { docsPages, indexableDocsPages } from "../src/lib/docs/pages.mjs";

const ROOT = process.cwd();
export const WEB_VERCEL_JSON = path.join(ROOT, "vercel.json");
const OPT_SLASH = "{/}?";

/** Old trees with no CSV row. Each is a prefix no current page lives under (the test asserts it). */
export const EXTRA_PATTERNS = [
  // Sealmetrics v1 documentation (pre-Docusaurus). The API pages map to the
  // v1 → v2 API migration guide; everything else to the v1 migration hub.
  [`/docs/legacy/v1/api/:path*${OPT_SLASH}`, "/docs/api/migration-from-v1/"],
  [`/docs/legacy/:path*${OPT_SLASH}`, "/docs/getting-started/migration-from-v1/"],
];

const owned = (source) => /^\/docs(?:-raw)?(?:\/|\.|$)/.test(source);

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

/** Paths that exist on sealmetrics.com under /docs and /docs-raw. */
function existingPaths() {
  const set = new Set([
    "/docs/mcp/", // its own page, outside content/docs
    // Written by the postbuild (scripts/docs-llms.mjs) or served from public/.
    "/docs/llms.txt",
    "/docs/llms-full.txt",
    "/docs/openapi.json",
  ]);
  for (const f of walk(path.join(ROOT, "public", "docs"))) set.add(`/${path.relative(path.join(ROOT, "public"), f).split(path.sep).join("/")}`);
  for (const p of docsPages()) set.add(new URL(p.url).pathname);
  for (const p of indexableDocsPages()) {
    set.add(`${p.route}.md`);
    set.add(`/docs-raw/${p.rawPath}`);
  }
  return set;
}

const compiled = PATTERNS.map(([source, destination]) => ({ destination, ...compileSource(source) }));

/** What the docs host's patterns alone answer for an old path. */
function patternResult(p) {
  const hit = compiled.find((c) => c.re.test(p));
  if (!hit) return null;
  return new URL(fillDestination(hit.destination, hit.keys, hit.re.exec(p)), "https://sealmetrics.com").pathname;
}

const RETIRED_DOCS = [
  "/docs/api/llm-settings/",
  "/docs/billing/seal-ai-private/",
  "/docs/lens/",
  "/docs/lens/ai-assistant/",
  "/docs/lens/ai-assistant/best-practices/",
  "/docs/lens/anomaly-detection/",
  "/docs/lens/anomaly-detection/rule-types/",
  "/docs/lens/anomaly-detection/thresholds/",
  "/docs/lens/api/lens-endpoints/",
  "/docs/lens/getting-started/",
  "/docs/lens/reports/",
  "/docs/lens/reports/email-alerts/",
  "/docs/lens/reports/executive-summary/",
  "/docs/lens/seal-ai/internal-benchmark/",
  "/docs/lens/seal-ai/model-selection/",
  "/docs/lens/seal-ai/private-ai-architecture/",
  "/docs/platform/settings/llm/",
  "/docs/platform/settings/seal-ai-usage/"
];

export function buildWebDocsRules(rows = readMap()) {
  const exists = existingPaths();
  const exact = new Map();
  const add = (from, to) => {
    // A file path never reaches a rule with its trailing slash: the platform's
    // trailingSlash handling 308s `/x.txt/` to `/x.txt` first.
    if (from.endsWith("/") && isFilePath(from.slice(0, -1))) from = from.slice(0, -1);
    if (from === to || exists.has(from) || !owned(from)) return;
    if (!exists.has(to)) throw new Error(`destination does not exist: ${from} → ${to}`);
    if (exact.has(from) && exact.get(from) !== to) throw new Error(`conflict: ${from} → ${exact.get(from)} / ${to}`);
    exact.set(from, to);
  };
  for (const route of RETIRED_DOCS) {
    const stem = route.replace(/\/$/, "");
    add(route, "/docs/integrations/mcp-server/");
    add(`${stem}.md`, "/docs/integrations/mcp-server.md");
    add(`/docs-raw/${stem.slice(6)}.txt`, "/docs-raw/integrations/mcp-server.txt");
    add(`/docs-raw/${stem.slice(6)}/index.txt`, "/docs-raw/integrations/mcp-server.txt");
  }
  for (const { oldUrl, newUrl } of rows) {
    const to = new URL(newUrl).pathname;
    if (!owned(to)) continue;
    const from = patternResult(oldPath(oldUrl));
    if (from) add(from, to);
  }
  // The old path pasted under /docs/ as it was — what a client does when it
  // rewrites docs.sealmetrics.com/<path> to sealmetrics.com/docs/<path> by
  // hand (old llms.txt readers, MCP clients, people). Second, so the
  // pattern's answer wins where both name the same URL.
  for (const { oldUrl, newUrl } of rows) {
    const to = new URL(newUrl).pathname;
    const op = oldPath(oldUrl);
    if (!owned(to) || op === "/" || owned(op)) continue;
    const from = isFilePath(op) ? (op.endsWith(".md") ? `/docs${op}` : null) : `/docs${op.endsWith("/") ? op : `${op}/`}`;
    if (from && !exact.has(from)) add(from, to);
  }
  for (const p of docsPages().filter((d) => d.unlisted)) {
    const page = new URL(p.url).pathname;
    add(`${p.route}.md`, page);
    add(`/docs-raw/${p.rawPath}`, page);
  }
  const rules = [...exact]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  for (const [source, destination] of EXTRA_PATTERNS) rules.push({ source, destination, statusCode: 301 });
  return rules;
}

export function renderWebVercel(text = readFileSync(WEB_VERCEL_JSON, "utf8")) {
  const v = JSON.parse(text);
  const own = (v.redirects ?? []).filter((r) => !owned(r.source));
  v.redirects = [...own, ...buildWebDocsRules()];
  return `${JSON.stringify(v, null, 2)}\n`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const current = readFileSync(WEB_VERCEL_JSON, "utf8");
  const next = renderWebVercel(current);
  if (process.argv.includes("--check")) {
    if (current !== next) {
      console.error("[web-docs-redirects] vercel.json is stale — run `node scripts/web-docs-redirects.mjs`");
      process.exit(1);
    }
    console.log("[web-docs-redirects] vercel.json is up to date");
  } else {
    writeFileSync(WEB_VERCEL_JSON, next);
    const n = JSON.parse(next).redirects.filter((r) => owned(r.source)).length;
    console.log(`[web-docs-redirects] ${n} /docs redirect(s) written to vercel.json`);
  }
}
