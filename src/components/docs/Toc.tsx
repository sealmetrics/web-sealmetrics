"use client";

import { AnchorProvider, TOCItem, type TableOfContents } from "fumadocs-core/toc";

/** "On this page": the headings of the article, the one in view highlighted. */
export function Toc({ items }: { items: TableOfContents }) {
  if (items.length === 0) return null;
  return (
    <AnchorProvider toc={items} single>
      <nav aria-label="On this page" className="docs-toc">
        <p className="docs-rail-label">On this page</p>
        <ul className="docs-list">
          {items.map((item) => (
            <li key={item.url} data-depth={item.depth}>
              <TOCItem href={item.url}>{item.title}</TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
