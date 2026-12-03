import Link from "next/link";
import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import { ApiMethod } from "./ApiMethod";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { DocCard, DocCards } from "./DocCards";
import { BarChart, Timeline } from "./PerfChart";
import { Flow } from "./Flow";
import { QuickAnswer } from "./QuickAnswer";

/** Internal links go through next/link; everything else is a plain anchor. */
function A({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}

/** Docusaurus <Link to="…"> kept in MDX: same as an anchor. */
function DocLink({ to = "", href, ...props }: ComponentProps<"a"> & { to?: string }) {
  return <A href={href ?? to} {...props} />;
}

/** Docusaurus <Card title to> inside <CardGrid>: our DocCard. */
function Card({ title, to, children }: { title: string; to?: string; children?: React.ReactNode }) {
  return to ? (
    <DocCard href={to} title={title}>
      {children}
    </DocCard>
  ) : (
    <div className="docs-card">
      <span className="docs-card-title">{title}</span>
      <span className="docs-card-desc">{children}</span>
    </div>
  );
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
  CardGrid: DocCards,
  Card,
  Link: DocLink,
  QuickAnswer,
  BarChart,
  Timeline,
  Flow,
};
