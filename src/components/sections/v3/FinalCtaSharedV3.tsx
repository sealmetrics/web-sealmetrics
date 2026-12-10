import Link from "next/link";
import { START_LABEL, startHref } from "@/lib/start";

type Locale = "en" | "es";

interface Props {
  locale?: Locale;
  titleEn: React.ReactNode;
  titleEs: React.ReactNode;
  ledeEn: string;
  ledeEs: string;
  primaryHref?: string;
  secondaryHref?: string;
  primaryTextEn?: string;
  primaryTextEs?: string;
  secondaryTextEn?: string;
  secondaryTextEs?: string;
}

export function FinalCtaSharedV3({
  locale = "en",
  titleEn,
  titleEs,
  ledeEn,
  ledeEs,
  primaryHref,
  secondaryHref,
  // "Start now" is the primary path site-wide (Rafa, 10 Dec 2026): /start
  // routes the visitor to their assistant or to web sign-up. Pricing is the
  // secondary; the demo is offered from /start, /pricing and the footer only.
  primaryTextEn = `${START_LABEL.en} →`,
  primaryTextEs = `${START_LABEL.es} →`,
  secondaryTextEn = "See pricing",
  secondaryTextEs = "Ver precios",
}: Props) {
  const resolvedPrimaryHref = primaryHref ?? startHref(locale);
  const resolvedSecondaryHref = secondaryHref ?? (locale === "es" ? "/es/pricing/" : "/pricing/");
  const isExternalPrimary = resolvedPrimaryHref.startsWith("http");
  const isExternalSecondary = resolvedSecondaryHref.startsWith("http");

  const t = locale === "es"
    ? { title: titleEs, lede: ledeEs, primary: primaryTextEs, secondary: secondaryTextEs }
    : { title: titleEn, lede: ledeEn, primary: primaryTextEn, secondary: secondaryTextEn };

  return (
    <section className="bg-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="bg-night text-white rounded-card px-12 text-center relative overflow-hidden py-16 sm:py-20">
          <div
            aria-hidden
            className="absolute pointer-events-none"
            style={{
              right: -100, top: -100, width: 300, height: 300, borderRadius: "50%",
              background: "radial-gradient(circle,rgba(203,255,61,0.18),transparent 70%)",
            }}
          />
          <h2
            className="text-white font-semibold leading-[1.1] tracking-[-0.03em] mx-auto max-w-[22ch] relative"
            style={{ fontSize: "var(--text-h1)" }}
          >
            {t.title}
          </h2>
          <p className="text-white/70 text-body leading-[1.55] mt-6 mb-8 mx-auto max-w-[52ch] relative">
            {t.lede}
          </p>
          <div
            data-md="skip"
            className="flex flex-col sm:flex-row justify-center gap-3 flex-wrap relative"
          >
            {isExternalPrimary ? (
              <a
                href={resolvedPrimaryHref}
                className="inline-flex items-center justify-center gap-2 bg-white text-ink px-8 py-4 rounded-pill text-small font-semibold no-underline hover:brightness-95"
              >
                {t.primary}
              </a>
            ) : (
              <Link
                href={resolvedPrimaryHref}
                className="inline-flex items-center justify-center gap-2 bg-white text-ink px-8 py-4 rounded-pill text-small font-semibold no-underline hover:brightness-95"
              >
                {t.primary}
              </Link>
            )}
            {isExternalSecondary ? (
              <a
                href={resolvedSecondaryHref}
                className="inline-flex items-center justify-center gap-2 border border-white/25 text-white px-8 py-4 rounded-pill text-small font-semibold no-underline hover:bg-white/5"
              >
                {t.secondary}
              </a>
            ) : (
              <Link
                href={resolvedSecondaryHref}
                className="inline-flex items-center justify-center gap-2 border border-white/25 text-white px-8 py-4 rounded-pill text-small font-semibold no-underline hover:bg-white/5"
              >
                {t.secondary}
              </Link>
            )}
          </div>
          <p className="font-mono text-label text-white/50 uppercase tracking-[0.1em] font-semibold mt-6 relative">
            {locale === "es"
              ? "Sin tarjeta · primer millón de eventos humanos gratis, en total"
              : "No card · first million human events free, in total"}
          </p>
        </div>
      </div>
    </section>
  );
}
