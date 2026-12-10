/**
 * The docs' machine surface (sealmetrics.com/docs/): sitemap, Markdown twins,
 * docs/llms.txt read by the MCP server, the docs-raw mirrors and the FAQ
 * JSON-LD.
 *
 *   npm run build && npm test
 *
 * The MCP server reads docs/llms.txt in production (`search_docs`, `get_doc`),
 * so its parser is copied below verbatim rather than re-implemented: if the
 * generated index stops parsing the way the server parses it, this fails
 * before the server does.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { docsPages, faqItems, indexableDocsPages } from "../src/lib/docs/pages.mjs";

const OUT = path.resolve("out");
const DOCS_LLMS = path.join(OUT, "docs/llms.txt");
const haveBuild = existsSync(DOCS_LLMS) && existsSync(path.join(OUT, "sitemap.xml"));
const skip = haveBuild ? false : "run `npm run build` first — these tests assert on the built output";

const SITE = "https://sealmetrics.com";
const pages = indexableDocsPages();
const unlisted = docsPages().filter((p) => p.unlisted);

/* ------------------------------------------------------------------------
 * Copied from sealmetrics-mcp-server-public, mcp-server/src/tools/docs.ts
 * (parseLlmsIndex), types removed. Do not "improve" it: it stands for the
 * code running in production. DOCS_BASE_URL is the value the server will be
 * given after the move; the default rawUrl it builds is what an entry
 * WITHOUT a Raw: line would get, and that URL does not exist.
 * ---------------------------------------------------------------------- */
const DOCS_BASE_URL = "https://sealmetrics.com";

function parseLlmsIndex(text) {
  const entries = [];
  let section = "";
  for (const line of text.split("\n")) {
    const heading = line.match(/^#{2,}\s+(.*)/);
    if (heading) {
      section = heading[1].trim();
      continue;
    }
    const raw = line.match(/^\s*Raw:\s*(\S+)/);
    if (raw && entries.length > 0) {
      entries[entries.length - 1].rawUrl = raw[1];
      continue;
    }
    const entry = line.match(/^-\s+\[(.+?)\]\((https?:\/\/[^)\s]+)\)(?::\s*(.*))?$/);
    if (!entry) continue;
    let path;
    try {
      path = new URL(entry[2]).pathname.replace(/^\/+|\/+$/g, "");
    } catch {
      continue;
    }
    if (!path) continue; // the bare base-URL line is not a page
    entries.push({
      title: entry[1].trim(),
      path,
      url: entry[2],
      rawUrl: `${DOCS_BASE_URL}/docs-raw/${path}.txt`, // default; overridden by the Raw: line
      description: (entry[3] ?? "").trim(),
      section,
    });
  }
  return entries;
}
/* ---------------------------------------------------------------------- */

const outFile = (url) => path.join(OUT, decodeURIComponent(new URL(url).pathname));

test("docs in the sitemap", { skip }, async (t) => {
  const sitemap = readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
  const locs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

  await t.test("lists every indexable docs page", () => {
    const missing = pages.filter((p) => !locs.has(p.url)).map((p) => p.url);
    assert.deepEqual(missing, [], "docs pages missing from sitemap.xml");
  });
  await t.test("has the indexable docs plus the MCP reference, no more", () => {
    const docs = [...locs].filter((u) => u.startsWith(`${SITE}/docs/`));
    assert.equal(docs.length, pages.length + 1, `sitemap has ${docs.length} /docs/ URLs`);
    assert.ok(pages.length >= 279, `only ${pages.length} indexable docs pages`);
  });
  await t.test("keeps unlisted pages out", () => {
    for (const p of unlisted) assert.ok(!locs.has(p.url), `${p.url} is unlisted but in the sitemap`);
  });
  await t.test("every docs URL carries a <lastmod>", () => {
    for (const p of pages.slice(0, 50)) {
      const re = new RegExp(`<loc>${p.url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>\\s*<lastmod>\\d{4}-\\d{2}-\\d{2}`);
      assert.match(sitemap, re, `${p.url} has no lastmod`);
    }
  });
});

test("docs/llms.txt, as the MCP server reads it", { skip }, async (t) => {
  const text = readFileSync(DOCS_LLMS, "utf8");
  const entries = parseLlmsIndex(text);

  await t.test("parses one entry per indexable docs page", () => {
    assert.equal(entries.length, pages.length);
    assert.deepEqual(
      entries.map((e) => e.url).sort(),
      pages.map((p) => p.url).sort()
    );
  });
  await t.test("every entry has a title, a description and a section", () => {
    for (const e of entries) {
      assert.ok(e.title, `${e.url} has no title`);
      assert.ok(e.description, `${e.url} has no description`);
      assert.ok(e.section && e.section !== "Documentation", `${e.url} has no section`);
    }
  });
  await t.test("every entry has an explicit Raw: URL, not the parser's default", () => {
    for (const e of entries) {
      assert.notEqual(e.rawUrl, `${DOCS_BASE_URL}/docs-raw/${e.path}.txt`, `${e.url} has no Raw: line`);
      assert.match(e.rawUrl, /^https:\/\/sealmetrics\.com\/docs-raw\/[a-z0-9/_-]+\.txt$/);
    }
  });
  await t.test("every Raw: file exists in out/ and holds the page", () => {
    for (const e of entries) {
      const file = outFile(e.rawUrl);
      assert.ok(existsSync(file), `${e.rawUrl} is not in out/`);
      const raw = readFileSync(file, "utf8");
      assert.ok(raw.startsWith(`# ${e.title}\n\nURL: ${e.url}\n`), `${e.rawUrl} does not open with its title and URL`);
      assert.ok(raw.length > 200, `${e.rawUrl} is almost empty`);
    }
  });
  await t.test("lists no unlisted page", () => {
    for (const p of unlisted) assert.ok(!entries.some((e) => e.url === p.url), `${p.url} is unlisted`);
  });
  await t.test("llms-full.txt carries every page", () => {
    const full = readFileSync(path.join(OUT, "docs/llms-full.txt"), "utf8");
    for (const p of pages) assert.ok(full.includes(`URL: ${p.url}\n`), `${p.url} missing from llms-full.txt`);
  });
});

test("Markdown twins of docs pages", { skip }, async (t) => {
  await t.test("every indexable docs page has one", () => {
    const missing = pages.filter((p) => !existsSync(path.join(OUT, `${p.route.slice(1)}.md`))).map((p) => p.route);
    assert.deepEqual(missing, []);
  });
  await t.test("unlisted pages have none", () => {
    for (const p of unlisted) assert.ok(!existsSync(path.join(OUT, `${p.route.slice(1)}.md`)), `${p.route}.md exists`);
  });
  await t.test("carry the page, not the docs chrome", () => {
    for (const p of pages) {
      const md = readFileSync(path.join(OUT, `${p.route.slice(1)}.md`), "utf8");
      assert.ok(md.includes(`canonical_url: "${p.url}"`), `${p.route}.md has the wrong canonical`);
      // Outside code fences: `# comment` lines in shell samples are code.
      const outsideFences = md.replace(/```[\s\S]*?```/g, "");
      assert.equal((outsideFences.match(/^# /gm) ?? []).length, 1, `${p.route}.md must have one H1`);
      // Search dialog, rail labels, pager and mobile menu are navigation only.
      for (const chrome of ["Enter to open", "Search docs", "Docs menu", "On this page"]) {
        assert.ok(!md.includes(chrome), `${p.route}.md carries "${chrome}"`);
      }
      assert.doesNotMatch(md, /^Documentation$/m, `${p.route}.md carries the left-rail label`);
    }
  });
  await t.test("link to other docs pages' twins, not their HTML", () => {
    const md = readFileSync(path.join(OUT, "docs/api/oauth.md"), "utf8");
    assert.match(md, /\(https:\/\/sealmetrics\.com\/docs\/[a-z0-9/-]+\.md\)/);
    assert.doesNotMatch(md, /\(https:\/\/sealmetrics\.com\/docs\/[a-z0-9/-]+\/\)/);
  });
});

test("docs JSON-LD", { skip }, async (t) => {
  const jsonld = (route) => {
    const html = readFileSync(path.join(OUT, route.slice(1), "index.html"), "utf8");
    return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  };
  await t.test("FAQ pages carry FAQPage built from their visible questions", () => {
    for (const rel of ["faq/attribution", "billing/faq", "security-privacy/cookieless-analytics"]) {
      const page = pages.find((p) => p.rel === rel);
      const faq = jsonld(page.route).find((j) => j["@type"] === "FAQPage");
      assert.ok(faq, `${page.route} has no FAQPage`);
      const items = faqItems(rel);
      assert.equal(faq.mainEntity.length, items.length);
      for (const q of faq.mainEntity) assert.match(q.name, /\?$/, `"${q.name}" is not a question`);
      // Every answer is what the reader sees, inline code included.
      for (const [i, q] of faq.mainEntity.entries()) assert.equal(q.acceptedAnswer.text, items[i].answer);
    }
  });
  await t.test("answers keep their inline code", () => {
    const answer = faqItems("faq/implementation").find((i) => /tracking pixel in the/.test(i.answer))?.answer ?? "";
    assert.match(answer, /in the <head> of your website/, `answer lost its inline code: "${answer}"`);
  });
  await t.test("other pages carry none", () => {
    for (const route of ["/docs/api/oauth", "/docs/faq", "/docs/faq/glossary"]) {
      assert.ok(!jsonld(route).some((j) => j["@type"] === "FAQPage"), `${route} has an FAQPage`);
    }
  });
  await t.test("questions are read from the content, never from a heading that is not a question", () => {
    const items = faqItems("faq/ga4-vs-sealmetrics");
    assert.ok(items.length > 0);
    assert.ok(!items.some((i) => /^(Summary|Feature Comparison|Pricing Comparison)$/.test(i.question)));
  });
  await t.test("unlisted pages are noindex", () => {
    for (const p of unlisted) {
      const html = readFileSync(path.join(OUT, p.route.slice(1), "index.html"), "utf8");
      assert.match(html, /<meta name="robots" content="noindex/, `${p.route} is not noindex`);
    }
  });
});

test("robots.txt keeps docs mirrors out of the classic index", { skip }, () => {
  const robots = readFileSync(path.join(OUT, "robots.txt"), "utf8");
  for (const bot of ["Googlebot", "Bingbot"]) {
    const block = robots.split(new RegExp(`User-agent: ${bot}\\s*\\n`))[1]?.split(/\n\s*\n/)[0] ?? "";
    assert.match(block, /Disallow: \/docs-raw\//, `${bot} may index docs-raw`);
    assert.match(block, /Disallow: \/docs\/llms-full\.txt/, `${bot} may index docs/llms-full.txt`);
  }
  for (const bot of ["GPTBot", "ClaudeBot"]) {
    const block = robots.split(new RegExp(`User-agent: ${bot}\\s*\\n`))[1]?.split(/\n\s*\n/)[0] ?? "";
    assert.doesNotMatch(block, /docs-raw/, `${bot} cannot read docs-raw`);
  }
});
