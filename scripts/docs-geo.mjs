#!/usr/bin/env node
/**
 * GEO hygiene of the docs sources (the parts of the docs repo's
 * scripts/check-geo.mjs that still apply after the move):
 *
 *   fence      an odd number of ``` lines in a page. Markdown swallows
 *              everything after an unclosed fence, so the rendered page, its
 *              Markdown twin and its docs-raw mirror all lose their tail with
 *              no error from the compiler.
 *   dup-title  two docs pages sharing a frontmatter title: an agent citing
 *              "Webhooks — Sealmetrics Docs" cannot tell which one it means.
 *              seo-audit's duplicate-title sees the same thing on the rendered
 *              <title>; this names the two source files.
 *
 * Both fail the build. Not ported, and why:
 *   stale-raw  docs-raw is regenerated from scratch on every build
 *              (scripts/docs-llms.mjs), and scripts/docs-audit-surface.mjs
 *              fails on a mirror no page lists.
 *   description length, lead paragraph, no-links: they were warnings in the
 *              docs repo (editorial scores, see its geo-score.mjs). Description
 *              length is already a seo-audit rule on the rendered page.
 *
 * Run: node scripts/docs-geo.mjs   (postbuild; reads sources only)
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { docsPages, parseFrontmatter } from "../src/lib/docs/pages.mjs";

const errors = [];
const titles = new Map();

for (const page of docsPages()) {
  const raw = readFileSync(page.file, "utf8");
  const rel = path.relative(process.cwd(), page.file);

  const fences = raw.split("\n").filter((l) => /^\s*```/.test(l)).length;
  if (fences % 2 !== 0) errors.push(`fence      ${rel}: ${fences} fence lines (odd) — a code block is never closed`);

  const title = String(parseFrontmatter(raw).data.title ?? "").trim();
  if (title) titles.set(title, [...(titles.get(title) ?? []), rel]);
}
for (const [title, files] of titles) {
  if (files.length > 1) errors.push(`dup-title  "${title}" in ${files.join(", ")}`);
}

console.log(`[docs-geo] ${docsPages().length} docs pages · ${errors.length} error(s)`);
if (errors.length) {
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
