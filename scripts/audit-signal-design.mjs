#!/usr/bin/env node
import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const sitemap = readFileSync(path.join(out, "sitemap.xml"), "utf8");
const sitemapRoutes = [...sitemap.matchAll(/<loc>https:\/\/sealmetrics\.com([^<]*)<\/loc>/g)].map(match => match[1] || "/");
const failures = [];

function exportedRoutes(directory, relative = "") {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (!entry.isDirectory()) return [];
    const childRelative = path.join(relative, entry.name);
    const childDirectory = path.join(directory, entry.name);
    const ownRoute = existsSync(path.join(childDirectory, "index.html"))
      ? [`/${childRelative.replaceAll(path.sep, "/")}/`]
      : [];
    return [...ownRoute, ...exportedRoutes(childDirectory, childRelative)];
  });
}

const routes = [
  ...(existsSync(path.join(out, "index.html")) ? ["/"] : []),
  ...exportedRoutes(out),
];

for (const route of sitemapRoutes) {
  const relative = route === "/" ? "index.html" : `${route.replace(/^\//, "")}index.html`;
  if (!existsSync(path.join(out, relative))) {
    failures.push(`${route}: sitemap route output HTML missing`);
  }
}

const v5Routes = [];
for (const route of routes) {
  const relative = route === "/" ? "index.html" : `${route.replace(/^\//, "")}index.html`;
  const file = path.join(out, relative);
  const html = readFileSync(file, "utf8");
  const h1 = (html.match(/<h1\b/g) || []).length;
  // v5 (redesign) routes carry their own marker and their own rules: rounded
  // geometry is correct there, so the Signal checks would be wrong. Every other
  // route must still be Signal until the redesign launches.
  if (html.includes('data-design-system="v5"')) {
    v5Routes.push(route);
    if (h1 !== 1) failures.push(`${route}: expected one H1, found ${h1}`);
    if (html.includes("fonts.googleapis.com") || html.includes("fonts.gstatic.com")) failures.push(`${route}: v5 must self-host its fonts (Google Fonts found)`);
    if (/Instrument[ +]Serif/i.test(html)) failures.push(`${route}: v5 is sans only (serif font found)`);
    if (!html.includes("/fonts/geist-variable.woff2")) failures.push(`${route}: Geist is not preloaded`);
    if (!/\/logos\/logo-sealmetrics(-white)?\.svg/.test(html)) failures.push(`${route}: repository brand asset missing`);
    continue;
  }
  if (!html.includes('data-design-system="signal-v4"')) failures.push(`${route}: Signal v4 marker missing`);
  if (h1 !== 1) failures.push(`${route}: expected one H1, found ${h1}`);
  if (html.includes("sm-brand-lockup")) failures.push(`${route}: retired generated wordmark is present`);
  // The v5 shell (phase 1) shows the white logo on its dark header and footer.
  if (!/\/logos\/logo-sealmetrics(-white)?\.svg/.test(html)) failures.push(`${route}: repository brand asset missing`);
  // Redesign phase 1: page bodies are still Signal, but the shell is v5 site-wide.
  if (html.includes("fonts.googleapis.com") || html.includes("fonts.gstatic.com")) failures.push(`${route}: fonts must be self-hosted (Google Fonts found)`);
  if (!html.includes("/fonts/geist-variable.woff2")) failures.push(`${route}: Geist is not preloaded`);
  // Pages may have their own <header> elements; the site header is the one with the main navigation.
  if (html.includes('aria-label="Main navigation"') && !html.includes('data-shell="v5"')) failures.push(`${route}: site header is not the v5 shell`);
}

const css = readFileSync(path.join(root, "src/app/globals.css"), "utf8");
if (!css.includes("SIGNAL V4 · SITE-WIDE COMPATIBILITY LAYER")) failures.push("global Signal compatibility layer missing");
if (!css.includes("border-radius: 0 !important")) failures.push("square-geometry enforcement missing");

const v4CssDir = path.join(root, "src/components/v4");
for (const name of readdirSync(v4CssDir).filter(file => file.endsWith(".css"))) {
  const source = readFileSync(path.join(v4CssDir, name), "utf8");
  // `color` must be anchored to a declaration boundary. Unanchored, it also
  // matched `-webkit-text-fill-color: transparent`, which is the *correct*
  // way to write outlined text: the fill is cleared while `color` keeps the
  // inherited value, so a currentColor stroke resolves to the heading's own
  // colour and works on light and dark alike. Only a genuinely transparent
  // `color` with a currentColor stroke is invisible.
  if (/(^|[;{])\s*color\s*:\s*transparent[^}]*-webkit-text-stroke\s*:[^;}]*currentColor/im.test(source)) {
    failures.push(`${name}: transparent outlined text inherits a transparent stroke`);
  }
}

if (failures.length) {
  console.error(`[audit-signal-design] ${failures.length} failure(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  `[audit-signal-design] ${routes.length} exported routes (${sitemapRoutes.length} indexable + ${routes.length - sitemapRoutes.length} noindex) · Signal body marker, v5 shell, self-hosted Geist, one H1, repository brand and square geometry verified` +
    (v5Routes.length ? `; ${v5Routes.length} v5 route(s) checked against the v5 rules (one H1, self-hosted Geist, no serif, brand asset).` : "."),
);
