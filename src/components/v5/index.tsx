/* ============================================================
   v5 primitives — the contract every migrated page builds on.
   Owned by the orchestrator: agents use these, they do not edit them.
   If a page needs something new, ask for it; do not fork a local copy.

   Rules they encode (CLAUDE.md, "Design System Rules (v5)"):
   - two grounds that alternate: dark slabs and paper;
   - acid is a fill or text on dark only, acid-ink is the accent on paper;
   - sans only (Geist), labels in Geist Mono uppercase;
   - rounded geometry, soft shadows.
   Pure server components, no client JS.
   ============================================================ */
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Ground = "night" | "night-2" | "paper" | "paper-white";

const GROUND: Record<Ground, string> = {
  night: "bg-v5-night text-v5-text-dark",
  "night-2": "bg-v5-night-2 text-v5-text-dark",
  paper: "bg-v5-paper text-v5-ink",
  "paper-white": "bg-v5-paper-white text-v5-ink",
};

const isDark = (g: Ground) => g === "night" || g === "night-2";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/**
 * Wraps the whole body of a migrated page. Its marker switches the page from
 * the Signal rules to the v5 rules: globals.css turns the Signal compatibility
 * layer off inside it, and scripts/audit-signal-design.mjs applies the v5 checks.
 * Exactly one per page, as the first child of the page component.
 */
export function V5Page({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-design-system="v5" className={cx("v5-scope font-v5-sans", className)}>
      {children}
    </div>
  );
}

/** A full-width band on one ground. Alternate dark and paper down the page. */
export function Section({
  ground = "paper",
  children,
  className,
  id,
  as: Tag = "section",
  labelledBy,
}: {
  ground?: Ground;
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "aside";
  /** id of the heading that names this section (aria-labelledby). */
  labelledBy?: string;
}) {
  return (
    <Tag id={id} aria-labelledby={labelledBy} data-ground={ground} className={cx(GROUND[ground], "py-16 sm:py-20", className)}>
      {children}
    </Tag>
  );
}

/** The 1200px column with a 16px gutter, as in the mockup. */
export function Container({ children, className, narrow }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={cx("mx-auto w-[min(1200px,calc(100%_-_32px))]", narrow && "max-w-[760px]", className)}>{children}</div>;
}

/** Mono uppercase label above a heading. `onDark` uses acid, otherwise acid-ink. */
export function Eyebrow({ children, onDark, className }: { children: ReactNode; onDark?: boolean; className?: string }) {
  return (
    <p
      className={cx(
        "m-0 mb-3.5 font-v5-mono text-[12px] uppercase tracking-[0.06em]",
        onDark ? "text-v5-acid" : "text-v5-acid-ink",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Page title. One per page. */
export function H1({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={cx("m-0 text-[length:var(--text-v5-h1)] font-semibold leading-[0.98] tracking-[-0.055em]", className)}>
      {children}
    </h1>
  );
}

export function H2({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={cx("m-0 text-[length:var(--text-v5-h2)] font-semibold leading-[1.02] tracking-[-0.045em]", className)}>
      {children}
    </h2>
  );
}

export function H3({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h3 id={id} className={cx("m-0 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em]", className)}>
      {children}
    </h3>
  );
}

/** Intro paragraph under a heading. Muted on its ground; both pass AA. */
export function Lede({ children, onDark, className }: { children: ReactNode; onDark?: boolean; className?: string }) {
  return (
    <p
      className={cx(
        "mt-5 max-w-[640px] text-[length:var(--text-v5-lede)] leading-[1.55]",
        onDark ? "text-v5-muted-dark" : "text-v5-muted-light",
        className,
      )}
    >
      {children}
    </p>
  );
}

type ButtonVariant = "acid" | "white" | "ghost-dark" | "ghost-light";

const BUTTON: Record<ButtonVariant, string> = {
  acid: "bg-v5-acid text-black shadow-v5-acid hover:-translate-y-px",
  white: "bg-white text-black hover:bg-[#e6e6e6]",
  "ghost-dark": "border border-v5-line-dark-2 text-v5-text-dark hover:border-white/40",
  "ghost-light": "border border-v5-line-light-2 text-v5-ink hover:bg-v5-paper-white",
};

/**
 * 46px pill. `href` starting with http is a plain <a>; internal links use next/link.
 * Wording follows the Copywriting Rules (action-specific, never "Learn more").
 */
export function Button({
  href,
  variant = "acid",
  children,
  className,
  ...rest
}: { href: string; variant?: ButtonVariant; children: ReactNode; className?: string } & Omit<
  ComponentProps<"a">,
  "href" | "className" | "children"
>) {
  const cls = cx(
    "inline-flex h-[46px] items-center gap-2.5 whitespace-nowrap rounded-v5-pill px-5 text-[15px] font-medium no-underline transition",
    BUTTON[variant],
    className,
  );
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

/** A row of CTAs. Carries data-md="skip": a CTA means nothing in the Markdown twin. */
export function Actions({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-md="skip" className={cx("mt-8 flex flex-wrap items-center gap-3", className)}>
      {children}
    </div>
  );
}

/** Small pill with a glowing dot, for "New" or "Live" notices on dark. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-[7px] whitespace-nowrap rounded-v5-pill border border-[rgba(203,255,61,0.35)] bg-v5-acid-dim px-[11px] py-[5px] font-v5-mono text-[12.5px] font-medium text-v5-acid",
        className,
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-v5-acid shadow-[0_0_10px_#CBFF3D]" />
      {children}
    </span>
  );
}

/** Rounded surface. On paper it floats on a soft shadow; on dark it is a faint panel. */
export function Card({
  children,
  className,
  ground = "paper",
}: {
  children: ReactNode;
  className?: string;
  ground?: Ground;
}) {
  return (
    <div
      className={cx(
        "rounded-v5-lg p-6",
        isDark(ground)
          ? "border border-v5-line-dark bg-v5-surface-2"
          : "border border-v5-line-light bg-v5-paper-white shadow-v5-float",
        className,
      )}
    >
      {children}
    </div>
  );
}
