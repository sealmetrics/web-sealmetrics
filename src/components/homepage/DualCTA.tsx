import Link from "next/link";
import { START_LABEL, startHref } from "@/lib/start";

type Locale = "en" | "es";

// Primary is "Start now" → /start, which routes the visitor to their assistant
// or to web sign-up (Rafa, 10 Dec 2026). Pricing is the secondary; the demo is
// offered from /start, /pricing (Enterprise) and the footer only.
const COPY = {
  en: { primary: START_LABEL.en, secondary: "See pricing", pricing: "/pricing/" },
  es: { primary: START_LABEL.es, secondary: "Ver precios", pricing: "/es/pricing/" },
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

  // v5: 46px pills (sm keeps the compact height used in sticky bars).
  // Primary is the acid fill everywhere except the "dark" variant, which keeps
  // a white primary on a dark slab next to the page's own acid CTA.
  const sizeClasses =
    size === "sm" ? "h-[38px] px-4 text-small" : "h-[46px] px-5 text-small";

  const primary =
    variant === "dark"
      ? "bg-white text-black hover:bg-[#e6e6e6]"
      : "bg-acid text-black shadow-acid hover:-translate-y-px";
  const secondary =
    variant === "dark"
      ? "border border-line-dark-2 text-text-dark hover:border-white/40"
      : "border border-line-light-2 text-ink hover:bg-paper-white";

  return (
    <div data-md="skip" className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <Link
        href={startHref(locale)}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium no-underline transition ${sizeClasses} ${primary}`}
      >
        {c.primary} <span>→</span>
      </Link>
      <Link
        href={c.pricing}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium no-underline transition ${sizeClasses} ${secondary}`}
      >
        {c.secondary}
      </Link>
    </div>
  );
}
