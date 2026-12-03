import Link from "next/link";
import type { ReactNode } from "react";

/** Grid of section cards, used on index pages (replaces Docusaurus HomeCards). */
export function DocCards({ children }: { children: ReactNode }) {
  return <div className="docs-cards">{children}</div>;
}

export function DocCard({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  const inner = (
    <>
      <span className="docs-card-title">{title}</span>
      <span className="docs-card-desc">{children}</span>
      <span aria-hidden data-pagefind-ignore className="docs-card-arrow">→</span>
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
