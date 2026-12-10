import type { Metadata } from "next";
import { competitor } from "@/lib/content/competitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { breadcrumbSchema, comparisonPageSchema, quotationSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { LogosStripEs } from "@/components/sections/v3/HomeV3Es";
import { VsComparisonV3 } from "@/components/sections/v3/VsComparisonV3";
import { RelatedPagesV3 } from "@/components/sections/v3/RelatedPagesV3";
import { getVsData } from "@/components/sections/v3/VsData";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Sealmetrics vs GA360 — Datos enterprise por menos",
  description: "GA360 va por presupuesto desde ~50K$/año y sigue sin ver a quien rechaza el consentimiento. Sealmetrics no usa cookies y aloja en la UE, desde 499€/mes en pago anual.",
  openGraph: {
    title: "Sealmetrics vs GA360 — Datos enterprise por menos",
    description: "GA360 va por presupuesto desde ~50K$/año y sigue sin ver a quien rechaza el consentimiento. Sealmetrics no usa cookies y aloja en la UE, desde 499€/mes en pago anual.",
    type: "website",
    images: [ogImage("/es/vs/ga360/")],
    url: "https://sealmetrics.com/es/vs/ga360/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics vs GA360 — Datos enterprise por menos",
    description: "GA360 va por presupuesto desde ~50K$/año y sigue sin ver a quien rechaza el consentimiento. Sealmetrics no usa cookies y aloja en la UE, desde 499€/mes en pago anual.",
    images: [ogImage("/es/vs/ga360/")],
  },
  alternates: { canonical: "https://sealmetrics.com/es/vs/ga360/", languages: getAlternatesEs("/vs/ga360") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "vs GA360" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "vs GA360", url: "/es/vs/ga360" }])} />
      <JsonLd data={comparisonPageSchema({
        name: "Sealmetrics vs GA360",
        description: "Comparativa lado a lado: Sealmetrics vs Google Analytics 360 en el hueco de consentimiento del tracking con cookies, residencia del dato en la UE, precio y disposición para IA.",
        url: "/es/vs/ga360",
        competitor: competitor("ga360"),
        datePublished: "2026-04-15",
        dateModified: "2026-09-21",
        author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez" },
        criteria: [
          "Coste anual y duración del contrato",
          "Residencia de datos y postura Schrems II",
          "Umbrales de muestreo en BigQuery export",
          "Tiempo de implementación y especialistas requeridos",
          "Qué puede leer un agente IA (API y MCP)",
          "Latencia de reporting en tiempo real",
        ],
      })} />
      <JsonLd data={quotationSchema({
        text: "Los datos que entrega Sealmetrics son agnósticos, sin sesgo y neutrales. No hay caja negra.",
        spokenBy: "Toni Andújar",
        spokenByRole: "Director Digital y Venta Directa, Palladium Hotel Group",
        url: "/es/vs/ga360",
      })} />
      <VsComparisonV3
        data={getVsData("ga360", "es")}
        dateModified="2026-09-21"
        beforeFaq={
          <section className="bg-paper-white border-t border-line-light py-12">
            <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
              <QuickAnswer label="Respuesta rápida">
                <p>
                  Google Analytics 360 (GA360) es el tier enterprise de Google Analytics. Va por presupuesto y escala con el volumen de eventos — los contratos de entrada arrancan sobre 50.000$/año y las propiedades mid-market suelen quedar entre 100.000$ y 175.000$ — con contrato anual, alojado en Estados Unidos y requiriendo banner de cookies en toda la UE. Sealmetrics es una plataforma de analítica cookieless alojada en UE que mide el tráfico entrante sin cookies, atribuye last-click sobre eventos observados y arranca en 499 €/mes en pago anual, o 599 €/mes sin compromiso anual.
                </p>
                <p>
                  Las diferencias arquitectónicas importan para eCommerce UE: GA360 sigue sin ver a quien rechaza el consentimiento — en nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies (Consent Mode v2 reconstruye el gap con modelado estadístico, no con medición), y el hosting en US requiere SCCs Schrems II con revisión DPIA trimestral. La infraestructura solo-UE de Sealmetrics, sin sub-procesadores fuera de UE en la ruta del dato de visitante, evita transferir el dato de visitante fuera de la UE. Lo típico es correr ambos 30 días, conciliar contra el CRM y migrar las decisiones de ingresos a Sealmetrics manteniendo GA360 como conducto a Google Ads.
                </p>
              </QuickAnswer>
            </div>
          </section>
        }
      />

      <RelatedPagesV3
        locale="es"
        eyebrow="Otras comparativas"
        titleEn="See every Sealmetrics comparison"
        titleEs="Ver cada comparativa de Sealmetrics"
        pages={[
        { href: "/es/vs-ga4", title: "vs Google Analytics 4", desc: "El default gratis — y su punto ciego UE." },
        { href: "/es/vs/adobe-analytics", title: "vs Adobe Analytics", desc: "Potencia enterprise, cero overhead." },
        { href: "/es/vs/piwik-pro", title: "vs Piwik PRO", desc: "Hosting UE, medición sin cookies." }
      ]}
      />
      <LogosStripEs />
    </V5Page>
  );
}
