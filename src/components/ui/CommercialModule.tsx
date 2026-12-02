import Link from "next/link";

type Locale = "en" | "es";

/**
 * Contextual conversion box for content pages (blog, glossary, /open, country
 * and platform pages). This is the one sanctioned exception to the
 * "spokes never link directly to /demo" interlinking law: it is a visually
 * distinct component, not an in-text link, so it lives outside the SEO equity
 * flow (spoke → pillar → demo), which stays intact. See CLAUDE.md → SEO Rules
 * and PRD-CONVERSION-REDESIGN.md §4.2/§7.
 *
 * The hook line must be specific to the page's content — never a generic
 * "Book a demo". Write it as the question the reader is already asking after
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
      ? { primary: "Reserva una demo", secondary: "Ver precios" }
      : { primary: "Book a demo", secondary: "See pricing" };

  const resolvedPrimaryHref =
    primaryHref ?? (locale === "es" ? "/es/demo" : "/demo");
  const resolvedSecondaryHref =
    secondaryHref ?? (locale === "es" ? "/es/pricing" : "/pricing");

  return (
    <aside
      data-md="skip"
      className={`my-10 rounded-xl border border-v5-line-light bg-v5-paper-white p-6 sm:p-7 ${className}`}
    >
      <p className="text-[15.5px] leading-[1.55] font-semibold text-v5-ink tracking-[-0.01em] max-w-[58ch]">
        {hook}
      </p>
      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <Link
          href={resolvedPrimaryHref}
          className="inline-flex items-center justify-center gap-2 h-[46px] px-5 rounded-v5-pill bg-v5-acid text-black text-[15px] font-medium no-underline shadow-v5-acid hover:-translate-y-px transition-transform"
        >
          {primaryLabel ?? t.primary} <span aria-hidden>→</span>
        </Link>
        <Link
          href={resolvedSecondaryHref}
          className="inline-flex items-center justify-center gap-2 h-[46px] px-5 rounded-v5-pill border border-v5-line-light-2 text-v5-ink text-[15px] font-medium no-underline hover:bg-v5-paper-white transition-colors"
        >
          {secondaryLabel ?? t.secondary}
        </Link>
      </div>
    </aside>
  );
}
