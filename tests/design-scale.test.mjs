import { test } from "node:test";
import assert from "node:assert/strict";
import { scan } from "../scripts/audit-design-scale.mjs";

const rules = (text, ext = ".tsx") => scan(text, ext).map((h) => `${h.rule}:${h.use}`);

test("flags hard-coded font sizes and names the token", () => {
  assert.deepEqual(rules(`<p className="text-[15px] sm:text-[1.5rem]">x</p>`), [
    "hardcoded-font-size:text-small",
    "hardcoded-font-size:text-h3",
  ]);
  assert.deepEqual(rules(`style={{ fontSize: "clamp(17px, 1.6vw, 19px)" }}`), ['hardcoded-font-size:fontSize: "var(--text-lede)"']);
  assert.deepEqual(rules(`.a{font-size:13px}`, ".css"), ["hardcoded-font-size:font-size: var(--text-small)"]);
  assert.deepEqual(rules(`.a { font: 600 clamp(48px, 5vw, 80px) / 1 var(--font-sans); }`, ".css"), ["hardcoded-font-size:font: … var(--text-close) …"]);
});

test("flags content widths of 680px and up, not small boxes", () => {
  assert.deepEqual(rules(`<div className="max-w-[1200px] max-w-[480px]">`), ["hardcoded-content-width:max-w-page"]);
  assert.deepEqual(rules(`.a { max-width: 760px; }`, ".css"), ["hardcoded-content-width:max-width: var(--container-text)"]);
});

test("flags section padding but not the header offset or the standard rhythm", () => {
  assert.deepEqual(rules(`<section className="py-28 pb-24">`), [
    "hardcoded-section-padding:Section, or py-16 sm:py-20",
    "hardcoded-section-padding:Section, or py-16 sm:py-20",
  ]);
  assert.deepEqual(rules(`<section className="py-16 sm:py-20 pt-28 pb-20">`), []);
  assert.deepEqual(rules(`.s { padding: 104px 0; }`, ".css"), ["hardcoded-section-padding:padding-block: var(--section-y)"]);
});

test("passes tokens, media queries, SVG props and marked exceptions", () => {
  assert.deepEqual(rules(`<h2 className="text-h2 max-w-page">`), []);
  assert.deepEqual(rules(`@media (max-width: 720px) { .a { color: red; } }`, ".css"), []);
  assert.deepEqual(rules(`<text fontSize={11}>axis</text>`), []);
  assert.deepEqual(rules(`<p className="text-[15px]"> {/* design-scale-ignore: legal small print */}`), []);
});
