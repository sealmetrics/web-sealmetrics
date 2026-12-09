import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { pillar2, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = pillar2.es;

export const metadata = categoryMetadata({
  locale: "es",
  url: page.url,
  enPath: "/ai-agents/real-time",
  title: 'Datos en tiempo real que tu agente puede usar | Sealmetrics',
  description: page.description,
  social: 'Los informes, la API y el servidor MCP alojado leen los hits según se procesan. Qué implica para un agente de IA y cómo comprobar lo frescos que son tus datos.',
});

export default function DatosTiempoRealPage() {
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
