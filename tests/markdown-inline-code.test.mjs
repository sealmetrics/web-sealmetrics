/**
 * Inline code survives into the Markdown twins (and so into docs-raw, which is
 * cut from them by scripts/docs-llms.mjs).
 *
 *   npm run build && npm test
 *
 * The defect: `<code>&lt;script&gt;</code>` was decoded to `<script>` inside
 * the backticks and then removed by the next tag-stripping pass, so the twin
 * read "a single `` tag … placed in your page's ``". 35 twins shipped empty
 * code spans, the tracker installation page among them, where the tag IS the
 * instruction.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const INSTALL = path.join(OUT, "docs/implementation/tracker/installation.md");
const skip = existsSync(INSTALL) ? false : "run `npm run build` first — these tests assert on the built output";

const walk = (dir, acc = []) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith(".md")) acc.push(p);
  }
  return acc;
};

/** Twin text with fenced code removed: only inline code is judged here. */
const prose = (file) => readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");

test("HTML tags written as text keep their text", { skip }, async (t) => {
  await t.test("tracker installation twin names <script> and <head>", () => {
    const md = prose(INSTALL);
    assert.match(md, /`<script>`/, "the `<script>` tag is missing from the twin");
    assert.match(md, /`<head>`/, "the `<head>` element is missing from the twin");
  });

  await t.test("the docs-raw mirror carries the same text", () => {
    const raw = readFileSync(path.join(OUT, "docs-raw/implementation/tracker/installation.txt"), "utf8");
    assert.match(raw.replace(/```[\s\S]*?```/g, ""), /`<script>`/);
  });

  await t.test("an escaped tag in prose stays as text", () => {
    // The HTML says "Inside &lt;head&gt; tag" outside any <code>.
    const md = prose(path.join(OUT, "docs/integrations/website-builders/webflow.md"));
    assert.match(md, /Inside <head> tag/, "the <head> named in prose is missing from the twin");
  });

  await t.test("no twin has an empty inline code span", () => {
    const empty = walk(OUT)
      .filter((f) => /(^|[^`])``(?!`)/m.test(prose(f)))
      .map((f) => path.relative(OUT, f));
    assert.deepEqual(empty, [], "inline code rendered empty");
  });
});
