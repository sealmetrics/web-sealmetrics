import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { hub, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = hub.es;

export const metadata = categoryMetadata({
  locale: "es",
  url: page.url,
  enPath: "/ai-agents",
  title: 'Analítica verificada para agentes de IA | Sealmetrics',
  description: page.description,
  social: 'Datos medidos, no modelados, para agentes de IA, cotejables con tus pedidos. Seis pilares, un caso real y cuándo Sealmetrics no es la herramienta.',
});

export default function AgentesIaHubPage() {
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
