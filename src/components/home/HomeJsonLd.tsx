/* JSON-LD for the home, EN and ES. FAQ and HowTo are built from the same
   arrays the page renders (HOME_FAQ, act.steps), so the schema can never
   claim a question or a step the reader cannot see. The Palladium figures and
   the Toni Andújar quote are the ones the previous home declared and are
   still visible on this page. */
import { JsonLd } from "@/components/ui/JsonLd";
import {
  faqPageSchema,
  howToSchema,
  quotationSchema,
  softwareApplicationSchema,
  speakableWebPageSchema,
  statisticClaimSchema,
} from "@/lib/schema";
import { HOME_FAQ, homeCopy, type Locale } from "./content";

export function HomeJsonLd({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const url = es ? "/es" : "/";
  const c = homeCopy(locale);
  const faq = HOME_FAQ[locale].map(({ question, answer }) => ({ question, answer }));
  const palladium = {
    source: es ? "Auditoría interna de Palladium Hotel Group sobre atribución de tráfico" : "Palladium Hotel Group internal audit on traffic attribution",
    sourceAuthor: "Palladium Hotel Group",
    sourceDate: "2026-04-15",
    url,
  };
  return (
    <>
      <JsonLd data={softwareApplicationSchema({ locale })} />
      <JsonLd data={faqPageSchema(faq, url)} />
      <JsonLd
        data={howToSchema({
          name: c.act.howToName,
          description: c.act.howToDescription,
          url,
          steps: c.act.steps,
        })}
      />
      <JsonLd
        data={speakableWebPageSchema({
          url,
          name: es ? "Sealmetrics — Analítica web sin cookies para eCommerce y hoteles" : "Sealmetrics — Cookieless web analytics for eCommerce and hotels",
        })}
      />
      <JsonLd
        data={statisticClaimSchema({
          ...palladium,
          text: es
            ? "El 40% del tráfico entrante no tenía atribución de source/medium en el stack de medición anterior."
            : "40% of inbound traffic had no source/medium attribution in the previous measurement stack.",
          numericValue: 40,
          unit: "PERCENT",
        })}
      />
      <JsonLd
        data={statisticClaimSchema({
          ...palladium,
          source: es ? "Brecha de atribución de reservas · Palladium Hotel Group" : "Palladium Hotel Group bookings attribution gap",
          text: es
            ? "El 35% de las reservas registradas en GA4 no podían asignarse al canal que las había generado."
            : "35% of bookings recorded in GA4 could not be assigned to the channel that generated them.",
          numericValue: 35,
          unit: "PERCENT",
        })}
      />
      <JsonLd
        data={statisticClaimSchema({
          ...palladium,
          source: es ? "Mejora de eficiencia DV360 · Palladium Hotel Group" : "Palladium Hotel Group DV360 efficiency improvement",
          text: es
            ? "Mejora del +165% en Coste por Búsqueda en Display tras aplicar un modelo de medición basado en Sealmetrics sobre DV360."
            : "+165% improvement in Cost-per-Search on Display after applying a Sealmetrics-based measurement model on DV360.",
          numericValue: 165,
          unit: "PERCENT",
        })}
      />
      <JsonLd
        data={quotationSchema({
          text: es
            ? "Los datos que da Sealmetrics son agnósticos, no están sesgados y son neutrales. No hay caja negra."
            : "The data Sealmetrics delivers is agnostic, unbiased and neutral. There's no black box.",
          spokenBy: "Toni Andújar",
          spokenByRole: es ? "Director Digital y Venta Directa, Palladium Hotel Group" : "Digital & Direct Sales Director, Palladium Hotel Group",
          url,
        })}
      />
    </>
  );
}
