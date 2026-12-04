#!/usr/bin/env node
/**
 * Writes `ops/docs-redirects/vercel.json`: the redirects of the old docs host,
 * docs.sealmetrics.com, generated from `scripts/data/docs-redirects.csv`
 * (old URL → final URL on sealmetrics.com).
 *
 *   node scripts/docs-redirects.mjs           rewrite ops/docs-redirects/vercel.json
 *   node scripts/docs-redirects.mjs --check   exit 1 if it is stale
 *
 * docs.sealmetrics.com is served by its own minimal Vercel project (Rafa,
 * 3 Dec 2026), deployed from `ops/docs-redirects/` (see its README). Not by
 * the web's project, because the web's `trailingSlash: true` runs before any
 * redirect on every host, so an old URL without a slash would take a 308 to
 * the slash form before its 301. The docs project has no `trailingSlash` and
 * no `cleanUrls`, so every old URL is one 301. And since that project serves
 * only the docs host, the rules carry no host condition, and the web's own
 * `vercel.json` holds no docs rule at all (the test asserts it).
 *
 * The CSV is the source of truth; the rules are derived. A small, fixed list
 * of patterns (PATTERNS) covers most of the map; every old URL whose pattern
 * result is not its mapped destination gets an exact rule of its own, placed
 * before the patterns. So adding a row never needs a hand-written rule.
 *
 * How Vercel reads the sources (path-to-regexp 6 with `strict` and
 * `sensitive`, from @vercel/routing-utils): the trailing slash is significant
 * and matching is case-sensitive. A page source therefore ends in `{/}?`, the
 * optional-slash group, so one rule answers both `/foo` and `/foo/`. A
 * destination cannot change case, so an old mixed-case URL needs an exact
 * rule. `permanent: true` would produce a 308; the rules use `statusCode: 301`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export const DOCS_HOST = "docs.sealmetrics.com";
export const SITE = "https://sealmetrics.com";
const ROOT = process.cwd();
export const CSV_PATH = path.join(ROOT, "scripts", "data", "docs-redirects.csv");
export const DOCS_VERCEL_JSON = path.join(ROOT, "ops", "docs-redirects", "vercel.json");

/** Fixed part of the docs project's vercel.json: a static project with no build. */
const PROJECT = {
  $schema: "https://openapi.vercel.sh/vercel.json",
  framework: null,
  buildCommand: "",
  installCommand: "",
  outputDirectory: "public",
};

const OPT_SLASH = "{/}?";

/**
 * Patterns, in order, after the exact rules. Destinations are paths on
 * sealmetrics.com. `:name*` may match nothing, so a destination only reuses a
 * `:name+` or `:name` parameter (an empty `*` would leave a `//`). Files come
 * first: a page pattern would also match a path with a dot in it.
 */
export const PATTERNS = [
  ["/", "/docs/"],
  // The old Redoc API reference: the page and everything under it (index.html, its JS).
  [`/api-reference/:path*${OPT_SLASH}`, "/docs/api/"],
  // The MCP server derives /docs-raw/docs/<route>.txt from the new llms.txt: see cutover/mcp.md.
  ["/docs-raw/docs/:path+", "/docs-raw/:path+"],
  ["/docs-raw/blog/:slug.txt", "/blog/:slug.md"],
  ["/docs-raw/:path+", "/docs-raw/:path+"],
  ["/blog/:slug.md", "/blog/:slug.md"],
  ["/:path+.md", "/docs/:path+.md"],
  ["/img/:path+", "/docs/img/:path+"],
  // Pages, with or without the trailing slash.
  [`/docs/:path+${OPT_SLASH}`, "/docs/:path+/"],
  [`/blog/:path*${OPT_SLASH}`, "/blog/"],
  [`/tags/:path*${OPT_SLASH}`, "/docs/"],
  [`/category/:path*${OPT_SLASH}`, "/docs/"],
  [`/legal/:path+${OPT_SLASH}`, "/docs/compliance/:path+/"],
  [`/metrics-insights/:path+${OPT_SLASH}`, "/docs/reports/insights/:path+/"],
  [`/tracker/:path+${OPT_SLASH}`, "/docs/implementation/tracker/:path+/"],
  // Sealmetrics v1 documentation, older than the Docusaurus site and not in the CSV.
  [`/legacy/v1/api/:path*${OPT_SLASH}`, "/docs/api/migration-from-v1/"],
  [`/legacy/:path*${OPT_SLASH}`, "/docs/getting-started/migration-from-v1/"],
  [`/:path+${OPT_SLASH}`, "/docs/:path+/"],
];

/* ------------------------------------------------ path-to-regexp subset */

const escapeRe = (s) => s.replace(/[.+*?=^!:${}()[\]|/\\]/g, "\\$&");

/**
 * Compile a Vercel `source` the way path-to-regexp 6 does with
 * { strict: true, sensitive: true, delimiter: "/" } (what Vercel passes).
 * Supports the subset the redirects use: literals, `:name`, the `*`, `+`
 * and `?` modifiers (a preceding "/" or "." is the parameter's prefix), and
 * a final `{/}?` optional slash. Anything else throws rather than being guessed.
 * @param {string} source
 * @returns {{ re: RegExp, keys: string[] }}
 */
export function compileSource(source) {
  let tail = "";
  if (source.endsWith(OPT_SLASH)) {
    source = source.slice(0, -OPT_SLASH.length);
    tail = "(?:\\/)?";
  }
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
  return { re: new RegExp(`^${re}${tail}$`), keys };
}

/** Fill `:name` (with any modifier) in a destination from the match. */
export function fillDestination(destination, keys, match) {
  return destination.replace(/:([A-Za-z_]\w*)[*+?]?/g, (whole, name) => {
    const idx = keys.indexOf(name);
    if (idx === -1) return whole;
    return match[idx + 1] ?? "";
  });
}

/* ------------------------------------- what Vercel adds before redirects */

/**
 * The routes `cleanUrls` and `trailingSlash` add ahead of the redirects,
 * copied from @vercel/routing-utils (convertCleanUrls, convertTrailingSlash).
 * The docs project sets neither (so this is empty for it); the web sets both,
 * which matters when a destination is checked on sealmetrics.com.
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

/** A path whose last segment has a dot is a file: no slash variant. */
export const isFilePath = (p) => (p.split("/").filter(Boolean).pop() ?? "").includes(".");

/** The forms of an old URL a visitor or crawler can request. */
export function variants(p) {
  if (p === "/" || isFilePath(p)) return [p];
  const bare = p.replace(/\/+$/, "");
  return [bare, `${bare}/`];
}

/* ------------------------------------------------------------ the rules */

const rule = (source, destPath) => ({ source, destination: `${SITE}${destPath}`, statusCode: 301 });

/** Build the docs project's redirect rules from the map. */
export function buildRules(rows) {
  const compiled = PATTERNS.map(([src, dest]) => ({ ...compileSource(src), dest }));
  const viaPatterns = (p) => {
    for (const c of compiled) {
      const m = c.re.exec(p);
      if (m) return SITE + fillDestination(c.dest, c.keys, m);
    }
    return null;
  };
  /** @type {Map<string, string>} exact source → destination URL */
  const exact = new Map();
  for (const { oldUrl, newUrl } of rows) {
    const p = oldPath(oldUrl);
    if (variants(p).every((v) => viaPatterns(v) === newUrl)) continue;
    const key = p === "/" ? "/" : p.replace(/\/+$/, "");
    if (/[:*+?(){}\\]/.test(key)) throw new Error(`old path needs escaping, not supported: ${key}`);
    const source = key === "/" || isFilePath(key) ? key : `${key}${OPT_SLASH}`;
    const prev = exact.get(source);
    if (prev && prev !== newUrl) throw new Error(`${source} maps to both ${prev} and ${newUrl}`);
    exact.set(source, newUrl);
  }
  const exactRules = [...exact.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([source, url]) => rule(source, url.slice(SITE.length)));
  return [...exactRules, ...PATTERNS.map(([src, dest]) => rule(src, dest))];
}

export function render(rows) {
  return `${JSON.stringify({ ...PROJECT, redirects: buildRules(rows) }, null, 2)}\n`;
}

function main() {
  const next = render(readMap());
  const count = JSON.parse(next).redirects.length;
  let current = "";
  try {
    current = readFileSync(DOCS_VERCEL_JSON, "utf8");
  } catch {}
  if (process.argv.includes("--check")) {
    if (next !== current) {
      console.error("[docs-redirects] ops/docs-redirects/vercel.json is stale: run `node scripts/docs-redirects.mjs`.");
      process.exit(1);
    }
    console.log(`[docs-redirects] ops/docs-redirects/vercel.json is up to date (${count} rules).`);
    return;
  }
  writeFileSync(DOCS_VERCEL_JSON, next);
  console.log(`[docs-redirects] wrote ${count} rules to ops/docs-redirects/vercel.json.`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
