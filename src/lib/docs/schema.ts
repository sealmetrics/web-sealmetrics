import { faqPageSchema } from "@/lib/schema";
import { docsPageBySlugs, faqItems } from "./pages.mjs";
import docDates from "./doc-dates.json";

/**
 * JSON-LD extras for a docs page, on top of the TechArticle and BreadcrumbList
 * the page builds itself.
 */

/**
 * FAQPage for the pages that carried one on docs.sealmetrics.com, built from
 * the questions the reader actually sees (src/lib/docs/pages.mjs, faqItems).
 * Null when the page is not an FAQ page or has no visible question.
 * `faq-schema-not-visible` in scripts/seo-audit.mjs checks every question
 * against the rendered text.
 */
export function docsFaqSchema(slugs: string[], url: string) {
  const page = docsPageBySlugs(slugs);
  if (!page) return null;
  const items = faqItems(page.rel);
  return items.length ? faqPageSchema(items, url) : null;
}

/**
 * Publication date of a docs page: the first commit that added it to the
 * docs repo (sealmetrics/docs, scripts/generate-doc-dates.mjs, copied here on
 * the move). There is no `dateModified`: the docs repo never recorded one,
 * and inventing it would be a freshness claim nobody made.
 */
export function docsDates(slugs: string[]): { datePublished?: string } {
  const page = docsPageBySlugs(slugs);
  const date = page ? (docDates as Record<string, string>)[page.rel] : undefined;
  return date ? { datePublished: date } : {};
}

/** `unlisted: true` in frontmatter: published, kept out of search. */
export function docsIsUnlisted(slugs: string[]): boolean {
  return docsPageBySlugs(slugs)?.unlisted ?? false;
}
