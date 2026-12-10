import Link from "next/link";
import { START_LABEL, startHref } from "@/lib/start";

type Locale = "en" | "es";

/**
 * Contextual conversion box for content pages (blog, glossary, /open, country
 * and platform pages). This is the one sanctioned exception to the
 * "spokes never link directly to a conversion page" interlinking law: it is a
 * visually distinct component, not an in-text link, so it lives outside the
 * SEO equity flow (spoke → pillar → /start), which stays intact. See CLAUDE.md
 * → SEO Rules.
 *
 * The hook line must be specific to the page's content — never a generic
 * "Start now". Write it as the question the reader is already asking after
 * the section above the module.
 */
export function CommercialModule({
  locale = "en",
  hook,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  className = "",
}: {
  locale?: Locale;
  hook: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  className?: string;
}) {
  const t =
    locale === "es"
      ? { primary: START_LABEL.es, secondary: "Ver precios" }
      : { primary: START_LABEL.en, secondary: "See pricing" };

  // "Start now" → /start since 10 Dec 2026 (Rafa), not /demo.
  const resolvedPrimaryHref = primaryHref ?? startHref(locale);
  const resolvedSecondaryHref =
    secondaryHref ?? (locale === "es" ? "/es/pricing" : "/pricing");

  return (
    <aside
      data-md="skip"
      className={`my-10 rounded-xl border border-line-light bg-paper-white p-6 sm:p-7 ${className}`}
    >
      <p className="text-small leading-[1.55] font-semibold text-ink tracking-[-0.01em] max-w-[58ch]">
        {hook}
      </p>
      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <Link
          href={resolvedPrimaryHref}
          className="inline-flex items-center justify-center gap-2 h-[46px] px-5 rounded-pill bg-acid text-black text-small font-medium no-underline shadow-acid hover:-translate-y-px transition-transform"
        >
          {primaryLabel ?? t.primary} <span aria-hidden>→</span>
        </Link>
        <Link
          href={resolvedSecondaryHref}
          className="inline-flex items-center justify-center gap-2 h-[46px] px-5 rounded-pill border border-line-light-2 text-ink text-small font-medium no-underline hover:bg-paper-white transition-colors"
        >
          {secondaryLabel ?? t.secondary}
        </Link>
      </div>
    </aside>
  );
}
