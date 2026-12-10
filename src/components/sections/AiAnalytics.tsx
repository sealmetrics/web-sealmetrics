import Link from "next/link";
import { Actions, Button, Container, Eyebrow, H1, H2, Lede, Section, V5Page } from "@/components/v5";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqSection } from "@/components/ui/FaqSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";

export function AiAnalytics({ locale }: { locale: "en" | "es" }) {
  const es = locale === "es";
  const base = es ? "/es" : "";
  const url = `${base}/ai-analytics`;
  const title = es ? "Consulta tu analítica con tu asistente de IA" : "Query your analytics with your AI assistant";
  const faq = es ? [
    { question: "¿Hay un chat de IA dentro del panel?", answer: "No. Conecta tu propio asistente al servidor MCP de Sealmetrics para consultar tráfico, campañas, conversiones e ingresos." },
    { question: "¿Puede el asistente modificar mi cuenta o mis campañas?", answer: "El servidor MCP alojado es de solo lectura. Devuelve datos; no cambia tu cuenta ni tus campañas." },
    { question: "¿Dónde se procesan las respuestas?", answer: "Los resultados de las herramientas llegan al asistente que conectes. Sus condiciones, ubicación de procesamiento y política de uso de datos dependen de ese proveedor. Revisa esas condiciones antes de conectarlo." },
    { question: "¿Qué límites debe respetar el análisis?", answer: "Sealmetrics no mide visitantes únicos, duración de sesión ni tiempo en página. El funnel compara volúmenes agregados de eventos. Para calcular ROAS también necesitas el gasto de la plataforma publicitaria." },
  ] : [
    { question: "Is there an AI chat inside the dashboard?", answer: "No. Connect your own assistant to the Sealmetrics MCP server to query traffic, campaigns, conversions and revenue." },
    { question: "Can the assistant change my account or campaigns?", answer: "The hosted MCP server is read-only. It returns data; it does not change your account or campaigns." },
    { question: "Where are answers processed?", answer: "Tool results go to the assistant you connect. Its processing location, terms and data-use policy depend on that provider. Review those terms before connecting it." },
    { question: "What limits should the analysis respect?", answer: "Sealmetrics does not measure unique visitors, session duration or time on page. The funnel compares aggregate event volumes. Calculating ROAS also requires spend from the advertising platform." },
  ];
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: es ? "Analítica con IA" : "AI analytics" }]} />
      <JsonLd data={breadcrumbSchema([{ name: title, url }])} />
      <JsonLd data={speakableWebPageSchema({ url, name: title })} />
      <JsonLd data={faqPageSchema(faq, url)} />
      <Section ground="night" className="py-16 sm:py-20">
        <Container narrow>
          <Eyebrow onDark>{es ? "Analítica con IA" : "AI analytics"}</Eyebrow>
          <H1>{title}</H1>
          <Lede onDark>{es ? "Una respuesta solo sirve si puedes comprobar de dónde sale. Consulta los datos observados de Sealmetrics desde el asistente que ya usas y contrasta sus cifras con el panel." : "An answer is useful when you can check where it came from. Query Sealmetrics' observed data from the assistant you already use, then check its figures against the dashboard."}</Lede>
        </Container>
      </Section>
      <Section ground="paper" className="py-16 sm:py-20">
        <Container narrow>
          <H2>{es ? "Tus datos, en el asistente que elijas" : "Your data, in the assistant you choose"}</H2>
          <p>{es ? "El " : "The "}<Link href={`${base}/glossary/mcp/`} className="underline">Model Context Protocol (MCP)</Link>{es ? " permite que asistentes como Claude, ChatGPT, Cursor o Codex consulten las herramientas de Sealmetrics. El servidor remoto es de solo lectura; tu asistente interpreta los resultados bajo las condiciones de su proveedor." : " lets assistants such as Claude, ChatGPT, Cursor or Codex query Sealmetrics tools. The remote server is read-only; your assistant interprets the results under its provider's terms."}</p>
          <p className="mt-6">{es ? "Pide un periodo concreto, identifica el sitio y solicita que muestre las métricas que sustentan su conclusión. Comprueba los importes contra tu tienda o motor de reservas antes de cambiar una campaña." : "Specify a period, identify the site and ask for the metrics supporting the conclusion. Compare amounts against your store or booking engine before changing a campaign."}</p>
          <p className="mt-6"><Link href="/docs/integrations/mcp-server/" className="underline">{es ? "Configura la conexión MCP" : "Configure the MCP connection"}</Link>{" · "}<Link href={`${base}/ai-analytics/prompts/`} className="underline">{es ? "Consulta los prompts de analítica" : "Browse analytics prompts"}</Link></p>
        </Container>
      </Section>
      <Section ground="paper-white" className="py-16 sm:py-20"><Container narrow><FaqSection items={faq} locale={locale} /></Container></Section>
      <Section ground="night" className="py-16 sm:py-20"><Container narrow><H2>{es ? "Comprueba las respuestas con tus datos" : "Check the answers against your data"}</H2><Actions><Button href="https://my.sealmetrics.com/register" variant="acid">{es ? "Abrir mi cuenta gratis" : "Open my free account"}</Button><Button href={`${base}/demo/`} variant="ghost-dark">{es ? "Reserva una demo" : "Book a demo"}</Button></Actions></Container></Section>
    </V5Page>
  );
}
