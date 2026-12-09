import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { pillar1, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = pillar1.es;

export const metadata = categoryMetadata({
  locale: "es",
  url: page.url,
  enPath: "/ai-agents/measured-data",
  title: 'Medido, no modelado: datos de analítica en los que un agente de IA puede confiar | Sealmetrics',
  description: page.description,
  social: 'Qué pasa cuando un agente de IA decide con datos modelados, en qué se distingue el dato medido, una tienda real y cómo cotejar las cifras con tus pedidos.',
});

export default function DatosMedidosPage() {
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
