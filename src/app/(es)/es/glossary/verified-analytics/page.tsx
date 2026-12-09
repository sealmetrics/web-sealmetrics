import { GlossaryArticle } from "@/components/ui/CategoryArticle";
import { definedTermSchema } from "@/lib/schema";
import { glossary, categoryMetadata } from "@/lib/content/verified-analytics";

const g = glossary.verified.es;
const URL = "/es/glossary/verified-analytics";

export const metadata = categoryMetadata({
  locale: "es",
  url: URL,
  enPath: "/glossary/verified-analytics",
  title: '¿Qué es la analítica verificada? — Glosario Sealmetrics',
  description: 'Analítica verificada para agentes de IA: datos web medidos, no modelados, con definiciones y límites publicados, que un agente puede cotejar con tus pedidos.',
  social: 'Datos de analítica web medidos, no modelados, que un agente puede cotejar con tus pedidos. No es una auditoría ni una certificación.',
});

export default function AnaliticaVerificadaGlossaryPage() {
  return (
    <GlossaryArticle
      locale="es"
      slug="verified-analytics"
      term={'Analítica verificada'}
      h1={g.h1}
      definition={g.definition}
      sections={g.sections}
      learnMore={g.learn}
      updated={g.updated}
      quick={g.quick}
      cta={g.cta}
      crumbs={[{ label: "Glosario", href: "/es/glossary" }, { label: 'Analítica verificada' }]}
      crumbSchema={[{ name: "Glosario", url: "/es/glossary" }, { name: 'Analítica verificada', url: URL }]}
      definedTermSchema={definedTermSchema({
        name: 'Analítica verificada',
        description: g.definition,
        url: URL,
        related: [{ name: 'Analítica sin cookies', url: "/es/glossary/cookieless-analytics" }],
      })}
    />
  );
}
