import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { pillar3, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = pillar3.es;

export const metadata = categoryMetadata({
  locale: "es",
  url: page.url,
  enPath: "/ai-agents/clear-semantics",
  title: 'Un dato que se explica solo: definiciones legibles',
  description: page.description,
  social: 'Cada cifra debería llevar su definición, su regla de atribución y su límite. Qué publica Sealmetrics y cómo lo lee un agente de IA por el servidor MCP de solo lectura.',
});

export default function DatosSinAmbiguedadPage() {
  return (
    <CategoryArticle
      {...page}
      locale="es"
      dates={{ datePublished: PUBLISHED, dateModified: MODIFIED }}
      about={{
        name: "Analítica verificada para agentes de IA",
        description: DEFINITION.es,
        url: "/es/glossary/verified-analytics",
      }}
    />
  );
}
