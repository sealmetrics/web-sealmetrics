import type { ReactNode } from "react";

/**
 * Docusaurus admonition (:::note … :::), rendered as a v5 card.
 * The colour is a semantic, never emphasis: warning/caution use warn, danger
 * uses negative, the rest stay neutral with an acid-ink label.
 */
const LABEL: Record<string, string> = {
  note: "Note",
  tip: "Tip",
  info: "Info",
  warning: "Warning",
  caution: "Caution",
  danger: "Danger",
  important: "Important",
};

export function Callout({ type = "note", title, children }: { type?: string; title?: string; children: ReactNode }) {
  const kind = LABEL[type] ? type : "note";
  return (
    <aside className="docs-callout" data-type={kind} role="note">
      <p className="docs-callout-label">{title ?? LABEL[kind]}</p>
      <div className="docs-callout-body">{children}</div>
    </aside>
  );
}
