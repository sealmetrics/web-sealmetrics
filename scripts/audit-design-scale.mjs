#!/usr/bin/env node
/**
 * Design-scale gate: one type scale, three content widths, one section rhythm.
 *
 * Why: on 10 Dec 2026 the whole site was moved onto a single token scale
 * (#453). The same day a page merged from an older branch (/ai-analytics,
 * #438) shipped with its own sizes, because nothing stopped it. This gate
 * reads the source and fails on any value that should be a token:
 *
 *   hardcoded-font-size      text-[15px], fontSize: "15px", font-size: 15px,
 *                            font: 600 15px …  → text-<token> / var(--text-<token>)
 *   hardcoded-content-width  max-w-[1200px], max-width: 1200px (>= 680px)
 *                            → max-w-page | max-w-mid | max-w-text / var(--container-*)
 *   hardcoded-section-padding py-28, pb-24, padding: 104px 0 (64–160px)
 *                            → Section, or py-16 sm:py-20 / var(--section-y)
 *
 * Not checked on purpose: media-query breakpoints, widths under 680px (a card,
 * a button, a tooltip), top padding (pt-*: it carries the fixed-header offset),
 * and numeric SVG props such as fontSize={11} on chart labels.
 *
 * A line that genuinely needs an exception carries `design-scale-ignore` in a
 * comment, with the reason next to it.
 *
 * Zero dependencies, source only: it runs in milliseconds and needs no build.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, extname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const TOKENS = [
  [12.5, "label"], [15.5, "small"], [18, "body"], [21, "lede"],
  [26, "h3"], [33, "title"], [46, "h2"], [64, "h1"], [Infinity, "close"],
];
const toPx = (v) => {
  const m = String(v).trim().match(/^([\d.]+)(px|rem)$/);
  return m ? parseFloat(m[1]) * (m[2] === "rem" ? 16 : 1) : null;
};
const desktopPx = (v) => {
  const c = String(v).match(/^clamp\([^,]+,[^,]+,\s*([^)]+)\)$/);
  return c ? toPx(c[1]) : toPx(v);
};
const typeToken = (px) => (px == null ? null : TOKENS.find(([max]) => px <= max)[1]);
const widthToken = (px) => (px >= 1000 ? "page" : px >= 840 ? "mid" : "text");

/** Scan one file's text. Returns [{ line, rule, found, use }]. */
export function scan(text, ext) {
  const out = [];
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (line.includes("design-scale-ignore")) return;
    const hit = (rule, found, use) => out.push({ line: i + 1, rule, found, use });

    if (ext === ".css") {
      for (const m of line.matchAll(/font-size:\s*((?:clamp\([^;}]*?\))|[\d.]+(?:px|rem))/g)) {
        const t = typeToken(desktopPx(m[1].replace(/,(\S)/g, ", $1")));
        if (t) hit("hardcoded-font-size", m[0], `font-size: var(--text-${t})`);
      }
      for (const m of line.matchAll(/\bfont:\s*(?:\d{3}\s+)?((?:clamp\([^)]*\))|[\d.]+(?:px|rem))/g)) {
        const t = typeToken(desktopPx(m[1].replace(/,(\S)/g, ", $1")));
        if (t) hit("hardcoded-font-size", m[0], `font: … var(--text-${t}) …`);
      }
      for (const m of line.matchAll(/max-width:\s*([\d.]+(?:px|rem))\s*(?=[;}!])/g)) {
        const px = toPx(m[1]);
        if (px >= 680) hit("hardcoded-content-width", m[0], `max-width: var(--container-${widthToken(px)})`);
      }
      for (const m of line.matchAll(/padding(?:-block)?:\s*(clamp\([^)]*\)|[\d.]+px)(?:\s+0)?(?:\s+([\d.]+px))?\s*(?=[;}!])/g)) {
        const a = desktopPx(m[1].replace(/,(\S)/g, ", $1"));
        const b = m[2] ? toPx(m[2]) : a;
        if (a >= 64 && a <= 160 && b >= 64 && b <= 160) hit("hardcoded-section-padding", m[0], "padding-block: var(--section-y)");
      }
      return;
    }

    for (const m of line.matchAll(/(?:[a-z0-9]+:)*text-\[((?:clamp\([^\]]+\))|[\d.]+(?:px|rem))\]/g)) {
      const t = typeToken(desktopPx(m[1]));
      if (t) hit("hardcoded-font-size", m[0], `text-${t}`);
    }
    for (const m of line.matchAll(/fontSize:\s*(["'])((?:clamp\([^"']+\))|[\d.]+(?:px|rem))\1/g)) {
      const t = typeToken(desktopPx(m[2]));
      if (t) hit("hardcoded-font-size", m[0], `fontSize: "var(--text-${t})"`);
    }
    for (const m of line.matchAll(/(?:[a-z0-9]+:)*max-w-\[([\d.]+px)\]/g)) {
      const px = toPx(m[1]);
      if (px >= 680) hit("hardcoded-content-width", m[0], `max-w-${widthToken(px)}`);
    }
    for (const m of line.matchAll(/w-\[min\((\d+)px,/g)) {
      if (+m[1] >= 680) hit("hardcoded-content-width", m[0], `w-[min(var(--container-${widthToken(+m[1])}),…)]`);
    }
    for (const m of line.matchAll(/(?<![\w-])(?:(?:sm|md|lg|xl):)?(?:py|pb)-(\d+)\b/g)) {
      if (+m[1] >= 24) hit("hardcoded-section-padding", m[0], "Section, or py-16 sm:py-20");
    }
  });
  return out;
}

function walk(dir, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if ([".tsx", ".ts", ".css"].includes(extname(p)) && !p.endsWith("fonts.css")) acc.push(p);
  }
  return acc;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
  const files = walk(join(root, "src"));
  const findings = files.flatMap((f) => scan(readFileSync(f, "utf8"), extname(f)).map((h) => ({ file: relative(root, f), ...h })));
  if (findings.length) {
    for (const h of findings.slice(0, 60)) console.error(`  ${h.file}:${h.line}  ${h.rule}  ${h.found}  → ${h.use}`);
    if (findings.length > 60) console.error(`  … and ${findings.length - 60} more`);
    console.error(`[audit-design-scale] ${findings.length} hard-coded value(s). Use the tokens (CLAUDE.md, "One scale for every page"). A real exception carries a design-scale-ignore comment with the reason.`);
    process.exit(1);
  }
  console.log(`[audit-design-scale] ${files.length} source files · type, widths and section padding all on tokens.`);
}
