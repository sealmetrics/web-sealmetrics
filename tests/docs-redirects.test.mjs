/**
 * docs.sealmetrics.com → sealmetrics.com redirect map.
 *
 * Evaluates `vercel.json` the way Vercel does — the `cleanUrls` and
 * `trailingSlash` routes first, then `redirects` in order, with `has` host
 * conditions — and walks every row of `scripts/data/docs-redirects.csv`
 * through it, on both trailing-slash variants. The matcher is the minimal
 * path-to-regexp 6 subset in `scripts/docs-redirects.mjs`; its regexes were
 * checked byte for byte against @vercel/routing-utils when it was written.
 *
 * Asserts, per old URL:
 *   - it ends on the mapped URL, with one 301 from a docs rule;
 *   - the only other hop allowed is Vercel's own 308 that adds the trailing
 *     slash on the old host (it runs before any redirect; see the script);
 *   - the destination is not redirected again on sealmetrics.com (no chain).
 * And, to protect sealmetrics.com itself: every docs rule carries the
 * `docs.sealmetrics.com` host condition, any rule without it is an exact,
 * relative apex redirect, and no request on the apex host reaches a docs rule.
 *
 * With a build in `out/`, every destination must exist there. Two groups are
 * produced by other parts of the migration and are only checked once they
 * exist at all: the twelve posts from the docs blog, and the machine files
 * (`.md` twins of docs pages, /docs-raw/, /docs/llms.txt). Once any of a
 * group exists, all of it must.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  DOCS_HOST,
  SITE,
  compileSource,
  fillDestination,
  oldPath,
  platformNormalize,
  platformRoutes,
  readMap,
} from "../scripts/docs-redirects.mjs";

const APEX_HOST = new URL(SITE).host;
const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
const rows = readMap();
const config = { cleanUrls: vercel.cleanUrls, trailingSlash: vercel.trailingSlash };

const hasDocsHost = (r) =>
  Array.isArray(r.has) &&
  r.has.length === 1 &&
  r.has[0].type === "host" &&
  r.has[0].value === DOCS_HOST &&
  !r.missing;

/** Vercel's route list for this file: platform routes, then the redirects. */
const routes = [
  ...platformRoutes(config).map((r) => ({ ...r, kind: "platform" })),
  ...vercel.redirects.map((r) => {
    const { re, keys } = compileSource(r.source);
    const status = r.statusCode ?? (r.permanent === false ? 307 : 308);
    return { src: re, keys, rule: r, status, kind: hasDocsHost(r) ? "docs" : "apex" };
  }),
];

/**
 * Follow a request through the routes until it is served.
 * @returns {{ final: string, hops: { kind: string, status: number, from: string, to: string }[] }}
 */
function resolve(host, p) {
  const hops = [];
  for (let n = 0; n < 10; n += 1) {
    const route = routes.find((r) => {
      if (r.rule?.has && !r.rule.has.every((h) => h.type === "host" && h.value === host)) return false;
      return r.src.test(p);
    });
    if (!route || route.status === undefined) return { final: `https://${host}${p}`, hops };
    const m = route.src.exec(p);
    const location = route.rule
      ? fillDestination(route.rule.destination, route.keys, m)
      : route.location.replace(/\$(\d)/g, (_, i) => m[Number(i)] ?? "");
    const next = new URL(location, `https://${host}`);
    hops.push({ kind: route.kind, status: route.status, from: `https://${host}${p}`, to: next.href });
    host = next.host;
    p = next.pathname;
  }
  throw new Error(`redirect loop from ${host}${p}`);
}

/** The forms of an old URL a visitor or crawler can request. */
function variants(p) {
  const last = p.split("/").filter(Boolean).pop() ?? "";
  if (p === "/" || last.includes(".")) return [p];
  const bare = p.replace(/\/+$/, "");
  return [bare, `${bare}/`];
}

test("the map is well formed", () => {
  assert.ok(rows.length > 800, `only ${rows.length} rows`);
  const seen = new Map();
  for (const { oldUrl, newUrl } of rows) {
    assert.equal(new URL(oldUrl).host, DOCS_HOST, oldUrl);
    assert.ok(newUrl.startsWith(`${SITE}/`), `${oldUrl} → ${newUrl} is not on ${SITE}`);
    const dest = new URL(newUrl).pathname;
    assert.equal(dest, dest.toLowerCase(), `destination not lowercase: ${newUrl}`);
    const last = dest.split("/").pop();
    assert.ok(dest.endsWith("/") || last.includes("."), `destination without trailing slash: ${newUrl}`);
    assert.ok(!seen.has(oldUrl) || seen.get(oldUrl) === newUrl, `${oldUrl} listed twice`);
    seen.set(oldUrl, newUrl);
  }
});

test("every old URL lands on its destination with one 301 and no chain", () => {
  const failures = [];
  for (const { oldUrl, newUrl } of rows) {
    for (const v of variants(oldPath(oldUrl))) {
      const { final, hops } = resolve(DOCS_HOST, v);
      const ours = hops.filter((h) => h.kind === "docs");
      const platform = hops.filter((h) => h.kind === "platform");
      const problems = [];
      if (final !== newUrl) problems.push(`ends on ${final}`);
      if (ours.length !== 1 || ours[0].status !== 301) problems.push(`${ours.length} docs hop(s)`);
      if (hops.some((h) => h.kind === "apex")) problems.push("reached an apex redirect");
      // Only one platform 308 (trailingSlash, or cleanUrls for …/index.html), on the old
      // host, before our 301, and only when Vercel's own routes would add it.
      if (platform.length > 1 || (platform[0] && (hops[0] !== platform[0] || new URL(platform[0].to).host !== DOCS_HOST)))
        problems.push("unexpected platform hop");
      const expectedPlatform = platformNormalize(v, config) === v ? 0 : 1;
      if (platform.length !== expectedPlatform) problems.push(`${platform.length} platform hop(s), expected ${expectedPlatform}`);
      if (problems.length) failures.push(`${v} → ${newUrl}: ${problems.join("; ")}\n    ${hops.map((h) => `${h.status} ${h.to}`).join(" → ")}`);
    }
  }
  assert.deepEqual(failures.slice(0, 20), [], `${failures.length} URL(s) fail`);
});

test("every redirect rule for docs carries the docs.sealmetrics.com host condition", () => {
  for (const r of vercel.redirects) {
    if (hasDocsHost(r)) {
      assert.equal(r.statusCode, 301, `${r.source} is not a 301`);
      assert.ok(r.destination.startsWith(`${SITE}/`), `${r.source} → ${r.destination} is not absolute`);
      continue;
    }
    // Anything else must be an exact, relative redirect on the apex: never a
    // pattern, never an absolute destination, never a has/missing condition.
    assert.ok(!/[:*+?(){}]/.test(r.source), `rule without the docs host condition has a pattern: ${r.source}`);
    assert.ok(r.destination.startsWith("/"), `rule without the docs host condition is absolute: ${r.source} → ${r.destination}`);
    assert.ok(!r.has && !r.missing, `rule with another condition: ${JSON.stringify(r)}`);
  }
});

test("no request on sealmetrics.com reaches a docs rule", () => {
  const paths = new Set(["/", "/docs/", "/docs/api/", "/blog/", "/pricing/", "/llms.txt", "/legal/x/", "/tags/x/", "/docs-raw/api/index.txt", "/docs/llms.txt", "/img/a.png"]);
  for (const { oldUrl, newUrl } of rows) {
    for (const v of variants(oldPath(oldUrl))) paths.add(v);
    paths.add(new URL(newUrl).pathname);
  }
  for (const p of paths) {
    const { hops } = resolve(APEX_HOST, p);
    const docsHop = hops.find((h) => h.kind === "docs");
    assert.equal(docsHop, undefined, `${APEX_HOST}${p} hit a docs rule → ${docsHop?.to}`);
  }
});

test("a docs-host request never falls through to an apex redirect", () => {
  for (const r of vercel.redirects.filter((x) => !hasDocsHost(x))) {
    const { hops } = resolve(DOCS_HOST, r.source);
    assert.ok(hops.length && hops.every((h) => h.kind !== "apex"), `${DOCS_HOST}${r.source} reached an apex rule`);
  }
});

/* ------------------------------------------------- destinations exist */

const OUT = path.resolve("out");
const haveBuild = existsSync(path.join(OUT, "index.html"));

function outFile(url) {
  const p = decodeURIComponent(new URL(url).pathname);
  return path.join(OUT, p.endsWith("/") ? `${p}index.html` : p);
}

const BLOG_POSTS = [
  ...new Set(
    rows
      .filter((r) => r.kind === "blog")
      .map((r) => new URL(r.newUrl).pathname.split("/")[2]),
  ),
];
const isMachine = (url) => /\.(md|txt|json)$/.test(new URL(url).pathname) && !new URL(url).pathname.startsWith("/blog/");
const isBlogPost = (url) => BLOG_POSTS.some((s) => new URL(url).pathname.startsWith(`/blog/${s}`));

const NOINDEX = /<meta name="robots" content="[^"]*noindex/;
// A redirect stub (the site's redirects are meta-refresh pages) would be a second hop.
const REFRESH = /<meta http-equiv="refresh"/i;

test("every destination exists in the build, is indexable and is not a redirect", { skip: haveBuild ? false : "no build in out/" }, (t) => {
  const blogLanded = BLOG_POSTS.some((s) => existsSync(path.join(OUT, "blog", s, "index.html")));
  const machineLanded = existsSync(path.join(OUT, "docs", "llms.txt"));
  // While the docs are still the noindex pilot, their indexability cannot be judged yet.
  const docsIndexable = !NOINDEX.test(readFileSync(path.join(OUT, "docs", "index.html"), "utf8"));
  const problems = [];
  let skipped = 0;
  for (const url of new Set(rows.map((r) => r.newUrl))) {
    if (isBlogPost(url) && !blogLanded) { skipped += 1; continue; }
    if (isMachine(url) && !machineLanded) { skipped += 1; continue; }
    const file = outFile(url);
    if (!existsSync(file)) { problems.push(`missing: ${url}`); continue; }
    if (!file.endsWith(".html")) continue;
    const html = readFileSync(file, "utf8");
    if (REFRESH.test(html)) problems.push(`redirect stub: ${url}`);
    const isDocs = new URL(url).pathname.startsWith("/docs/");
    if (NOINDEX.test(html) && (docsIndexable || !isDocs)) problems.push(`noindex: ${url}`);
  }
  if (!blogLanded) t.diagnostic("docs blog posts not in this build yet: their destinations are not checked");
  if (!machineLanded) t.diagnostic("out/docs/llms.txt not in this build yet: .md, docs-raw and llms destinations are not checked");
  if (!docsIndexable) t.diagnostic("docs pages are still noindex in this build: their indexability is not checked");
  if (skipped) t.diagnostic(`${skipped} destination(s) not checked`);
  assert.deepEqual(problems, [], `${problems.length} destination problem(s)`);
});
