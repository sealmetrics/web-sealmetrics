/**
 * docs.sealmetrics.com → sealmetrics.com redirect map.
 *
 * docs.sealmetrics.com is its own Vercel project, deployed from
 * `ops/docs-redirects/` (see the README there). This test evaluates two
 * `vercel.json` files the way Vercel does — the `cleanUrls` and
 * `trailingSlash` routes first, then `redirects` in order:
 *   - `ops/docs-redirects/vercel.json` for requests on docs.sealmetrics.com;
 *   - the web's `vercel.json` for requests on sealmetrics.com.
 * and walks every row of `scripts/data/docs-redirects.csv` through them, with
 * and without the trailing slash. The matcher is the path-to-regexp 6 subset
 * in `scripts/docs-redirects.mjs`; its regexes were checked byte for byte
 * against the routes `vercel build` produces for the docs project.
 *
 * Asserts, per old URL: exactly one hop, a 301, to the mapped URL; and the
 * destination is served as is on sealmetrics.com (no second redirect there).
 * And, to protect sealmetrics.com: the web's vercel.json holds no docs rule,
 * and the docs project adds no trailingSlash or cleanUrls 308 in front.
 *
 * With a build in `out/`, every destination must exist there, must not be a
 * meta-refresh stub, and must not be noindex.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import {
  DOCS_HOST,
  SITE,
  compileSource,
  fillDestination,
  oldPath,
  platformRoutes,
  readMap,
  render,
  variants,
} from "../scripts/docs-redirects.mjs";
import { EXTRA_PATTERNS, renderWebVercel } from "../scripts/web-docs-redirects.mjs";

const APEX_HOST = new URL(SITE).host;
const DOCS_JSON = "ops/docs-redirects/vercel.json";
const docsVercel = JSON.parse(readFileSync(DOCS_JSON, "utf8"));
const webVercel = JSON.parse(readFileSync("vercel.json", "utf8"));
const rows = readMap();

/** Vercel's route list for one vercel.json: platform routes, then the redirects. */
function routesOf(vercel, kind) {
  return [
    ...platformRoutes({ cleanUrls: vercel.cleanUrls, trailingSlash: vercel.trailingSlash }).map((r) => ({ ...r, kind: "platform" })),
    ...(vercel.redirects ?? []).map((r) => {
      const { re, keys } = compileSource(r.source);
      const status = r.statusCode ?? (r.permanent === false ? 307 : 308);
      return { src: re, keys, rule: r, status, kind };
    }),
  ];
}
const PROJECTS = { [DOCS_HOST]: routesOf(docsVercel, "docs"), [APEX_HOST]: routesOf(webVercel, "web") };

/**
 * Follow a request through the projects until it is served.
 * @returns {{ final: string, hops: { kind: string, status: number, to: string }[] }}
 */
function resolve(host, p) {
  const hops = [];
  for (let n = 0; n < 10; n += 1) {
    const routes = PROJECTS[host] ?? [];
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
    hops.push({ kind: route.kind, status: route.status, to: next.href });
    host = next.host;
    p = next.pathname;
  }
  throw new Error(`redirect loop from ${host}${p}`);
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

test("ops/docs-redirects/vercel.json is generated from the CSV", () => {
  assert.equal(readFileSync(DOCS_JSON, "utf8"), render(rows), "stale: run `node scripts/docs-redirects.mjs`");
});

test("the docs project adds no 308 in front of the redirects", () => {
  assert.equal(docsVercel.trailingSlash, undefined, "trailingSlash would 308 before every 301");
  assert.equal(docsVercel.cleanUrls, undefined, "cleanUrls would 308 …/index.html before its 301");
  assert.equal(docsVercel.routes, undefined);
  for (const r of docsVercel.redirects) {
    assert.equal(r.statusCode, 301, `${r.source} is not a 301`);
    assert.ok(r.destination.startsWith(`${SITE}/`), `${r.source} → ${r.destination} is not on ${SITE}`);
  }
});

test("every old URL, with and without the trailing slash, is one 301 to its destination", () => {
  const failures = [];
  for (const { oldUrl, newUrl } of rows) {
    for (const v of variants(oldPath(oldUrl))) {
      const { final, hops } = resolve(DOCS_HOST, v);
      const problems = [];
      if (final !== newUrl) problems.push(`ends on ${final}`);
      if (hops.length !== 1 || hops[0].kind !== "docs" || hops[0].status !== 301)
        problems.push(`hops: ${hops.map((h) => `${h.kind} ${h.status}`).join(", ") || "none"}`);
      if (problems.length) failures.push(`${v} → ${newUrl}: ${problems.join("; ")}\n    ${hops.map((h) => `${h.status} ${h.to}`).join(" → ")}`);
    }
  }
  assert.deepEqual(failures.slice(0, 20), [], `${failures.length} URL(s) fail`);
});

test("the web's vercel.json holds no docs.sealmetrics.com rule", () => {
  const text = readFileSync("vercel.json", "utf8");
  assert.ok(!text.includes(DOCS_HOST), "vercel.json names docs.sealmetrics.com");
  const extra = new Set(EXTRA_PATTERNS.map(([source]) => source));
  for (const r of webVercel.redirects ?? []) {
    // The web's own redirects: exact, relative, unconditioned. A pattern or an
    // absolute destination here could redirect pages of sealmetrics.com. The
    // one exception is the generated legacy-tree patterns (EXTRA_PATTERNS),
    // checked below against every built page.
    if (!extra.has(r.source)) assert.ok(!/[:*+?(){}]/.test(r.source), `web redirect with a pattern: ${r.source}`);
    assert.ok(r.destination.startsWith("/"), `web redirect with an absolute destination: ${r.source} → ${r.destination}`);
    assert.ok(!r.has && !r.missing, `web redirect with a condition: ${JSON.stringify(r)}`);
    assert.equal(r.statusCode, 301, `${r.source} is not a 301`);
  }
});

test("the web's /docs redirects are generated", () => {
  assert.equal(readFileSync("vercel.json", "utf8"), renderWebVercel(), "stale: run `node scripts/web-docs-redirects.mjs`");
});

/* ------------------------------------------------- destinations exist */

const OUT = path.resolve("out");
const haveBuild = existsSync(path.join(OUT, "index.html"));

function outFile(url) {
  const p = decodeURIComponent(new URL(url).pathname);
  return path.join(OUT, p.endsWith("/") ? `${p}index.html` : p);
}

const NOINDEX = /<meta name="robots" content="[^"]*noindex/;
// A redirect stub (the site's redirects are meta-refresh pages) would be a second hop.
const REFRESH = /<meta http-equiv="refresh"/i;

test("every destination exists in the build, is indexable and is not a redirect", { skip: haveBuild ? false : "no build in out/" }, () => {
  const problems = [];
  for (const url of new Set(rows.map((r) => r.newUrl))) {
    const { hops } = resolve(APEX_HOST, new URL(url).pathname);
    if (hops.length) problems.push(`redirected on ${APEX_HOST}: ${url} → ${hops.map((h) => h.to).join(" → ")}`);
    const file = outFile(url);
    if (!existsSync(file)) { problems.push(`missing: ${url}`); continue; }
    if (!file.endsWith(".html")) continue;
    const html = readFileSync(file, "utf8");
    if (REFRESH.test(html)) problems.push(`redirect stub: ${url}`);
    if (NOINDEX.test(html)) problems.push(`noindex: ${url}`);
  }
  assert.deepEqual(problems, [], `${problems.length} destination problem(s)`);
});

/* ------------------------------------------- sealmetrics.com's own /docs rules */

/** Every exported route of the build, as a URL path. */
function builtPaths(dir = OUT, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "_next") builtPaths(p, acc); continue; }
    const rel = `/${path.relative(OUT, p).split(path.sep).join("/")}`;
    acc.push(rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel);
  }
  return acc;
}

test("the web's /docs redirects shadow no built file and land on a page in one 301", { skip: haveBuild ? false : "no build in out/" }, () => {
  const problems = [];
  const docsRules = (webVercel.redirects ?? []).filter((r) => /^\/docs(?:-raw)?\//.test(r.source));
  const compiledRules = docsRules.map((r) => ({ r, ...compileSource(r.source) }));
  for (const p of builtPaths()) {
    if (!/^\/docs(?:-raw)?\//.test(p)) continue;
    const hit = compiledRules.find((c) => c.re.test(p));
    if (hit) problems.push(`${hit.r.source} redirects a built file: ${p}`);
  }
  for (const r of docsRules) {
    if (/[:*+?(){}]/.test(r.source)) continue;
    const { final, hops } = resolve(APEX_HOST, r.source);
    if (hops.length !== 1 || hops[0].status !== 301) problems.push(`${r.source}: ${hops.map((h) => `${h.status} ${h.to}`).join(" → ")}`);
    const file = outFile(final);
    if (!existsSync(file)) { problems.push(`${r.source} → missing ${final}`); continue; }
    if (file.endsWith(".html")) {
      const html = readFileSync(file, "utf8");
      if (REFRESH.test(html)) problems.push(`${r.source} → redirect stub ${final}`);
    }
  }
  for (const probe of ["/docs/legacy/v1/reports/sources/", "/docs/legacy/v1/api/stats/"]) {
    const { final, hops } = resolve(APEX_HOST, probe);
    if (hops.length !== 1 || !existsSync(outFile(final))) problems.push(`${probe} → ${final} (${hops.length} hop(s))`);
  }
  assert.deepEqual(problems.slice(0, 20), [], `${problems.length} problem(s)`);
});

