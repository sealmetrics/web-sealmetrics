import type { ReactNode } from "react";

/**
 * Answer block for AI citation (ported from Docusaurus, same markup as the
 * web's /vs/ pages): the aria-label and data-speakable are what the GEO tooling
 * looks for, so they are not decorative.
 */
export function QuickAnswer({ label = "Quick answer", children }: { label?: string; children: ReactNode }) {
  return (
    <aside className="docs-quick-answer" role="note" aria-label={label}>
      <p className="docs-callout-label">{label}</p>
      <div data-speakable className="faq-answer docs-callout-body">
        {children}
      </div>
    </aside>
  );
}
