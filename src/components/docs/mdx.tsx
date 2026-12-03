import Link from "next/link";
import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import { ApiMethod } from "./ApiMethod";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { DocCard, DocCards } from "./DocCards";

/** Internal links go through next/link; everything else is a plain anchor. */
function A({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}

/** Wide tables scroll inside their own box, never the page. */
function Table(props: ComponentProps<"table">) {
  return (
    <div className="docs-table">
      <table {...props} />
    </div>
  );
}

export const docsMdxComponents: MDXComponents = {
  a: A,
  pre: CodeBlock,
  table: Table,
  Callout,
  ApiMethod,
  DocCards,
  DocCard,
};
