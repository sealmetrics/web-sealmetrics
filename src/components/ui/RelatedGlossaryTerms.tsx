import Link from "next/link";
import { getRelatedTerms } from "@/lib/content/glossary";
import { glossaryHref } from "@/lib/content/glossary-es";

/**
 * Renders the "Related concepts" block for a glossary term.
 * Reads from the central glossary data so links stay in sync.
 */
export function RelatedGlossaryTerms({
  slug,
  locale = "en",
}: {
  slug: string;
  locale?: "en" | "es";
}) {
  const related = getRelatedTerms(slug);
  if (!related.length) return null;

  const heading = locale === "es" ? "Conceptos relacionados" : "Related concepts";

  return (
    <div className="mt-16 pt-10 border-t border-line-light">
      <h3 className="font-semibold tracking-[-0.03em] text-[1.1rem] text-ink mb-4">
        {heading}
      </h3>
      <ul className="space-y-3">
        {related.map((t) => (
          <li key={t.slug}>
            <Link
              // Not every term is translated: glossaryHref falls back to the
              // English page rather than linking a Spanish URL that 404s.
              href={glossaryHref(t.slug, locale)}
              className="block text-[0.9rem] text-muted-light no-underline hover:text-ink transition-colors"
            >
              <span className="font-medium text-ink">{t.term}</span>
              <span className="block text-[0.82rem] text-muted-light mt-0.5">
                {t.shortDefinition}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
