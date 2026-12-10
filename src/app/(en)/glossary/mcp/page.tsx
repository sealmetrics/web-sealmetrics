import { GlossaryArticle } from "@/components/ui/CategoryArticle";
import { definedTermSchema } from "@/lib/schema";
import { glossary, categoryMetadata } from "@/lib/content/verified-analytics";

const g = glossary.mcp.en;
const URL = "/glossary/mcp";

export const metadata = categoryMetadata({
  locale: "en",
  url: URL,
  enPath: "/glossary/mcp",
  title: 'What Is MCP (Model Context Protocol)? — Sealmetrics Glossary',
  description: 'MCP lets an AI assistant read external data through a standard interface. What it is and how the hosted, read-only Sealmetrics MCP server works.',
  social: 'What MCP is and how the Sealmetrics hosted MCP server, read-only with 42 tools, lets an AI agent read analytics data.',
});

export default function McpGlossaryPage() {
  return (
    <GlossaryArticle
      locale="en"
      slug="mcp"
      term={'MCP'}
      h1={g.h1}
      definition={g.definition}
      sections={g.sections}
      learnMore={g.learn}
      updated={g.updated}
      quick={g.quick}
      cta={g.cta}
      crumbs={[{ label: "Glossary", href: "/glossary" }, { label: 'MCP' }]}
      crumbSchema={[{ name: "Glossary", url: "/glossary" }, { name: 'MCP', url: URL }]}
      definedTermSchema={definedTermSchema({
        name: 'MCP',
        description: g.definition,
        url: URL,
        related: [{ name: 'Cookieless Analytics', url: "/glossary/cookieless-analytics" }],
      })}
    />
  );
}
