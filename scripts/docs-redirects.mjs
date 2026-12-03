#!/usr/bin/env node
/**
 * Writes the docs.sealmetrics.com redirects into the `redirects` block of
 * `vercel.json`, from `scripts/data/docs-redirects.csv` (old URL → final URL).
 *
 *   node scripts/docs-redirects.mjs           rewrite vercel.json
 *   node scripts/docs-redirects.mjs --check   exit 1 if vercel.json is stale
 *
 * The CSV is the source of truth; the rules are derived. A small, fixed list
 * of patterns (PATTERNS) covers most of the map; every old URL whose pattern
 * result is not its mapped destination gets an exact rule of its own, placed
 * before the patterns. So adding a row never needs a hand-written rule.
 *
 * Every generated rule carries `has: host = docs.sealmetrics.com`: without it
 * a catch-all like `/:path+/` would redirect every page of sealmetrics.com.
 * The docs rules go first and end in two catch-alls, so a request on the docs
 * host can never fall through to the apex redirects that follow them.
 *
 * How Vercel evaluates this file (read from @vercel/routing-utils, which
 * `vercel build` uses to turn vercel.json into routes), and why the rules look
 * the way they do:
 *   1. `cleanUrls` and `trailingSlash` become routes that run BEFORE the
 *      `redirects`, on every host. So `docs.sealmetrics.com/foo` is first
 *      308-redirected to `docs.sealmetrics.com/foo/`, and only then does a
 *      docs rule send it to sealmetrics.com. A source without the slash would
 *      never be reached for a page, which is why page sources end in `/`.
 *      This extra hop cannot be removed from vercel.json (`routes` cannot be
 *      combined with `trailingSlash`); see docs-kit/cutover/runbook.md.
 *   2. Sources are compiled by path-to-regexp 6 with `strict` (the trailing
 *      slash is significant) and `sensitive` (case-sensitive). A destination
 *      cannot change case, so an old mixed-case URL needs an exact rule.
 *   3. `permanent: true` produces a 308. The map is meant to answer 301, the
 *      status Search Console documents for a site move, so the rules use
 *      `statusCode: 301`, like the apex redirects already in this file.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export const DOCS_HOST = "docs.sealmetrics.com";
export const SITE = "https://sealmetrics.com";
const ROOT = process.cwd();
export const CSV_PATH = path.join(ROOT, "scripts", "data", "docs-redirects.csv");
const VERCEL_JSON = path.join(ROOT, "vercel.json");

/**
 * Patterns, in order, after the exact rules. Destinations are paths on
 * sealmetrics.com. `:name*` may match nothing, so a destination only reuses a
 * `:name+` or `:name` parameter (an empty `*` would leave a `//`).
 */
export const PATTERNS = [
  ["/", "/docs/"],
  // The old Redoc API reference: the page and everything under it (index.html, its JS).
  ["/api-reference/:path*/", "/docs/api/"],
  ["/api-reference/:path*", "/docs/api/"],
  // Files (Vercel's trailingSlash never adds a slash to a path with an extension).
  // The MCP server derives /docs-raw/docs/<route>.txt from the new llms.txt: see cutover/mcp.md.
  ["/docs-raw/docs/:path+", "/docs-raw/:path+"],
  ["/docs-raw/blog/:slug.txt", "/blog/:slug.md"],
  ["/docs-raw/:path+", "/docs-raw/:path+"],
  ["/blog/:slug.md", "/blog/:slug.md"],
  ["/:path+.md", "/docs/:path+.md"],
  // Pages: by the time a rule runs, Vercel has already added the trailing slash.
  ["/docs/:path+/", "/docs/:path+/"],
  ["/blog/:path*/", "/blog/"],
  ["/tags/:path*/", "/docs/"],
  ["/category/:path*/", "/docs/"],
  ["/legal/:path+/", "/docs/compliance/:path+/"],
  ["/metrics-insights/:path+/", "/docs/reports/insights/:path+/"],
  ["/tracker/:path+/", "/docs/implementation/tracker/:path+/"],
  ["/:path+/", "/docs/:path+/"],
  // Anything else is a file: images under /img/, llms.txt, llms-full.txt…
  ["/:path+", "/docs/:path+"],
];

/* ------------------------------------------------ path-to-regexp subset */

const escapeRe = (s) => s.replace(/[.+*?=^!:${}()[\]|/\\]/g, "\\$&");

/**
 * Compile a Vercel `source` the way path-to-regexp 6 does with
 * { strict: true, sensitive: true, delimiter: "/" } (what Vercel passes).
 * Supports the subset the redirects use: literals, `:name`, and the `*`, `+`
 * and `?` modifiers, with a preceding "/" taken as the parameter's prefix.
 * Anything else (groups, custom patterns) throws rather than being guessed.
 * @param {string} source
 * @returns {{ re: RegExp, keys: string[] }}
 */
export function compileSource(source) {
  if (/[(){}\\]/.test(source)) throw new Error(`unsupported source syntax: ${source}`);
  const keys = [];
  let re = "";
  let i = 0;
  while (i < source.length) {
    if (source[i] === ":") {
      const m = /^:([A-Za-z_]\w*)([*+?])?/.exec(source.slice(i));
      if (!m) throw new Error(`bad parameter in ${source}`);
      const [, name, mod = ""] = m;
      keys.push(name);
      // A "/" or "." right before the parameter is its prefix (path-to-regexp's default "./").
      let prefix = "";
      if (re.endsWith("\\/") || re.endsWith("\\.")) {
        prefix = re.slice(-2);
        re = re.slice(0, -2);
      }
      const seg = "[^\\/]+?";
      if (mod === "*" || mod === "+") {
        re += `(?:${prefix}((?:${seg})(?:${prefix}(?:${seg}))*))${mod === "*" ? "?" : ""}`;
      } else {
        re += `(?:${prefix}(${seg}))${mod}`;
      }
      i += m[0].length;
    } else if ("*+?".includes(source[i])) {
      throw new Error(`unsupported modifier in ${source}`);
    } else {
      re += escapeRe(source[i]);
      i += 1;
    }
  }
  return { re: new RegExp(`^${re}$`), keys };
}

/** Fill `:name` (with any modifier) in a destination from the match. */
export function fillDestination(destination, keys, match) {
  return destination.replace(/:([A-Za-z_]\w*)[*+?]?/g, (whole, name) => {
    const idx = keys.indexOf(name);
    if (idx === -1) return whole;
    return match[idx + 1] ?? "";
  });
}

/* ------------------------------------------- what Vercel does before us */

/**
 * The routes `cleanUrls` and `trailingSlash` add ahead of the redirects,
 * copied from @vercel/routing-utils (convertCleanUrls, convertTrailingSlash).
 * @returns {{ src: RegExp, location?: string, status?: number }[]}
 */
export function platformRoutes({ cleanUrls, trailingSlash }) {
  const routes = [];
  if (cleanUrls) {
    const loc = trailingSlash ? "/$1/" : "/$1";
    routes.push({ src: /^\/(?:(.+)\/)?index(?:\.html)?\/?$/, location: loc, status: 308 });
    routes.push({ src: /^\/(.*)\.html\/?$/, location: loc, status: 308 });
  }
  if (trailingSlash === true) {
    routes.push({ src: /^\/\.well-known(?:\/.*)?$/ }); // matched, no redirect
    routes.push({ src: /^\/((?:[^/]+\/)*[^/.]+)$/, location: "/$1/", status: 308 });
    routes.push({ src: /^\/((?:[^/]+\/)*[^/]+\.\w+)\/$/, location: "/$1", status: 308 });
  } else if (trailingSlash === false) {
    routes.push({ src: /^\/(.*)\/$/, location: "/$1", status: 308 });
  }
  return routes;
}

/** The path a redirect rule sees after the platform routes have run. */
export function platformNormalize(p, config) {
  for (let hop = 0; hop < 5; hop += 1) {
    const route = platformRoutes(config).find((r) => r.src.test(p));
    if (!route || !route.location) return p;
    const m = route.src.exec(p);
    p = route.location.replace(/\$(\d)/g, (_, n) => m[Number(n)] ?? "");
  }
  return p;
}

/* -------------------------------------------------------------- the CSV */

/** @returns {{ oldUrl: string, newUrl: string, kind: string }[]} */
export function readMap(file = CSV_PATH) {
  const lines = readFileSync(file, "utf8").trim().split("\n");
  const header = lines.shift();
  if (header !== "old_url,new_url,kind") throw new Error(`unexpected CSV header: ${header}`);
  return lines.map((line) => {
    const [oldUrl, newUrl, kind] = line.split(",");
    return { oldUrl, newUrl, kind };
  });
}

/** Old URL → the path on the docs host (a browser never sends the #fragment). */
export const oldPath = (oldUrl) => new URL(oldUrl).pathname;

/* ------------------------------------------------------------ the rules */

const HAS = [{ type: "host", value: DOCS_HOST }];
const rule = (source, destPath) => ({
  source,
  has: HAS,
  destination: `${SITE}${destPath}`,
  statusCode: 301,
});

/** Build the docs redirect rules from the map. */
export function buildRules(rows, config) {
  const compiled = PATTERNS.map(([src, dest]) => ({ ...compileSource(src), dest }));
  const viaPatterns = (p) => {
    for (const c of compiled) {
      const m = c.re.exec(p);
      if (m) return SITE + fillDestination(c.dest, c.keys, m);
    }
    return null;
  };
  /** @type {Map<string, string>} normalized source → destination URL */
  const exact = new Map();
  for (const { oldUrl, newUrl } of rows) {
    const seen = platformNormalize(oldPath(oldUrl), config);
    if (viaPatterns(seen) === newUrl) continue;
    if (/[:*+?(){}\\]/.test(seen)) throw new Error(`old path needs escaping, not supported: ${seen}`);
    const prev = exact.get(seen);
    if (prev && prev !== newUrl) throw new Error(`${seen} maps to both ${prev} and ${newUrl}`);
    exact.set(seen, newUrl);
  }
  const exactRules = [...exact.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([source, url]) => rule(source, url.slice(SITE.length)));
  return [...exactRules, ...PATTERNS.map(([src, dest]) => rule(src, dest))];
}

const isDocsRule = (r) =>
  Array.isArray(r.has) && r.has.some((h) => h.type === "host" && h.value === DOCS_HOST);

/** vercel.json with the docs rules first and every other redirect after them, untouched. */
export function render(vercel, rows) {
  const others = (vercel.redirects ?? []).filter((r) => !isDocsRule(r));
  const config = { cleanUrls: vercel.cleanUrls, trailingSlash: vercel.trailingSlash };
  return { ...vercel, redirects: [...buildRules(rows, config), ...others] };
}

function main() {
  const current = readFileSync(VERCEL_JSON, "utf8");
  const next = `${JSON.stringify(render(JSON.parse(current), readMap()), null, 2)}\n`;
  const docsRules = JSON.parse(next).redirects.filter(isDocsRule).length;
  if (process.argv.includes("--check")) {
    if (next !== current) {
      console.error("[docs-redirects] vercel.json is stale: run `node scripts/docs-redirects.mjs`.");
      process.exit(1);
    }
    console.log(`[docs-redirects] vercel.json is up to date (${docsRules} docs rules).`);
    return;
  }
  writeFileSync(VERCEL_JSON, next);
  console.log(`[docs-redirects] wrote ${docsRules} docs rules to vercel.json.`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
