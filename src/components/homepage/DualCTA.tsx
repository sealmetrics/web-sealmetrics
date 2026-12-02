import Link from "next/link";

type Locale = "en" | "es";

// Primary is the assisted path (demo): the ICP is a CMO/eCommerce manager at a
// 10M€+ company who buys assisted, not self-serve. The free account stays as
// the secondary path for technical evaluators. "Free" is honest: registration
// takes no card and the first 1M events (in total, not per month) cost nothing.
const COPY = {
  en: { primary: "Book a demo", secondary: "Start free" },
  es: { primary: "Reserva una demo", secondary: "Empieza gratis" },
} as const;

export function DualCTA({
  locale = "en",
  className = "",
  variant = "default",
  size = "md",
}: {
  locale?: Locale;
  className?: string;
  variant?: "default" | "dark" | "compact";
  size?: "sm" | "md";
}) {
  const c = COPY[locale];
  const demoHref = locale === "es" ? "/es/demo" : "/demo";

  // v5: 46px pills (sm keeps the compact height used in sticky bars).
  // Primary is the acid fill everywhere except the "dark" variant, which keeps
  // a white primary on a dark slab next to the page's own acid CTA.
  const sizeClasses =
    size === "sm" ? "h-[38px] px-4 text-[13.5px]" : "h-[46px] px-5 text-[15px]";

  const primary =
    variant === "dark"
      ? "bg-white text-black hover:bg-[#e6e6e6]"
      : "bg-v5-acid text-black shadow-v5-acid hover:-translate-y-px";
  const secondary =
    variant === "dark"
      ? "border border-v5-line-dark-2 text-v5-text-dark hover:border-white/40"
      : "border border-v5-line-light-2 text-v5-ink hover:bg-v5-paper-white";

  return (
    <div data-md="skip" className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <Link
        href={demoHref}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-v5-pill font-medium no-underline transition ${sizeClasses} ${primary}`}
      >
        {c.primary} <span>→</span>
      </Link>
      <a
        href="https://my.sealmetrics.com/register"
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-v5-pill font-medium no-underline transition ${sizeClasses} ${secondary}`}
      >
        {c.secondary}
      </a>
    </div>
  );
}
