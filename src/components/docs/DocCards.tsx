import Link from "next/link";
import type { ReactNode } from "react";

/** Grid of section cards, used on index pages (replaces Docusaurus HomeCards). */
export function DocCards({ children }: { children: ReactNode }) {
  return <div className="docs-cards">{children}</div>;
}

/** `audience` is a small label above the title ("Developers"); `cta` replaces the bare arrow ("API quick start →"). */
export function DocCard({
  href,
  title,
  audience,
  cta,
  children,
}: {
  href: string;
  title: string;
  audience?: string;
  cta?: string;
  children: ReactNode;
}) {
  const inner = (
    <>
      {audience ? <span className="docs-card-audience">{audience}</span> : null}
      <span className="docs-card-title">{title}</span>
      <span className="docs-card-desc">{children}</span>
      {cta ? (
        <span className="docs-card-arrow docs-card-cta">{cta}</span>
      ) : (
        <span aria-hidden data-pagefind-ignore className="docs-card-arrow">→</span>
      )}
    </>
  );
  return /^https?:/.test(href) ? (
    <a href={href} className="docs-card">
      {inner}
    </a>
  ) : (
    <Link href={href} className="docs-card">
      {inner}
    </Link>
  );
}
