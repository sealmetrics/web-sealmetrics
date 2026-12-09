import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { verifiedAnalytics, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = verifiedAnalytics.es;

export const metadata = categoryMetadata({
  locale: "es",
  url: page.url,
  enPath: "/verified-analytics",
  title: 'Analítica verificada para agentes de IA: definición y criterios',
  description: page.description,
  social: 'Analítica verificada para agentes de IA: datos web medidos, no modelados, con definiciones y límites publicados, cotejables con tus pedidos.',
});

export default function AnaliticaVerificadaPage() {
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
