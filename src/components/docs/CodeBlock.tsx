"use client";

import { isValidElement, useRef, useState, type ComponentProps } from "react";

/**
 * Code on a dark slab with a copy button. Shiki has already highlighted the
 * <pre> at build time; this only adds the frame and the clipboard action.
 * Nothing is stored: the "copied" state lives in memory for 1.5 s.
 */
export function CodeBlock({ children, title, ...props }: ComponentProps<"pre"> & { title?: string }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  // addLanguageClass puts "language-xxx" on the inner <code>.
  const codeClass = isValidElement<{ className?: string }>(children) ? children.props.className ?? "" : "";
  const lang = /language-([\w-]+)/.exec(codeClass)?.[1];

  async function copy() {
    const text = ref.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard refused: nothing to do */
    }
  }

  return (
    <figure className="docs-code">
      <figcaption className="docs-code-bar" data-pagefind-ignore>
        <span>{title ?? lang ?? "code"}</span>
        <button type="button" onClick={copy} className="docs-code-copy" aria-label="Copy code">
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre ref={ref} {...props}>
        {children}
      </pre>
    </figure>
  );
}
