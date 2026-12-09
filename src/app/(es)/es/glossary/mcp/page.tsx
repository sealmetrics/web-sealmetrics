import { GlossaryArticle } from "@/components/ui/CategoryArticle";
import { definedTermSchema } from "@/lib/schema";
import { glossary, categoryMetadata } from "@/lib/content/verified-analytics";

const g = glossary.mcp.es;
const URL = "/es/glossary/mcp";

export const metadata = categoryMetadata({
  locale: "es",
  url: URL,
  enPath: "/glossary/mcp",
  title: '¿Qué es MCP (Model Context Protocol)? — Glosario Sealmetrics',
  description: 'MCP permite que un asistente de IA lea datos externos por una interfaz estándar. Qué es y cómo funciona el servidor MCP alojado y de solo lectura de Sealmetrics.',
  social: 'Qué es MCP y cómo el servidor MCP alojado de Sealmetrics, de solo lectura y con 42 herramientas, permite que un agente de IA lea datos de analítica.',
});

export default function McpGlossaryEsPage() {
  return (
    <GlossaryArticle
      locale="es"
      slug="mcp"
      term={'MCP'}
      h1={g.h1}
      definition={g.definition}
      sections={g.sections}
      learnMore={g.learn}
      updated={g.updated}
      quick={g.quick}
      cta={g.cta}
      crumbs={[{ label: "Glosario", href: "/es/glossary" }, { label: 'MCP' }]}
      crumbSchema={[{ name: "Glosario", url: "/es/glossary" }, { name: 'MCP', url: URL }]}
      definedTermSchema={definedTermSchema({
        name: 'MCP',
        description: g.definition,
        url: URL,
        related: [{ name: 'Analítica sin cookies', url: "/es/glossary/cookieless-analytics" }],
      })}
    />
  );
}
