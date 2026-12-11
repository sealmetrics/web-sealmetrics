import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { pricingSchema, breadcrumbSchema, faqPageSchema, speakableWebPageSchema, softwareApplicationSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { PricingSignal } from "@/components/v4/PricingSignal";
import { pricingSignalFaqItems, PRICING_DATE_MODIFIED } from "@/lib/content/pricing-signal";
import "@/components/v4/pricing-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Precios Sealmetrics — analítica web sin cookies desde 0 €",
  description:
    "El primer millón de eventos gratis, en total y sin tarjeta. Planes de pago desde €499/mes en anual. BigQuery, API y MCP en todos los planes.",
  openGraph: {
    title: "Precios Sealmetrics — analítica web sin cookies desde 0 €",
    description:
      "Analítica verificada desde €499/mes en anual. Todas las features y el MCP en cada plan. Los bots no se facturan. 1M de eventos gratis.",
    type: "website",
    images: [ogImage("/es/pricing/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/pricing/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Precios Sealmetrics — analítica web sin cookies desde 0 €",
    description: "Analítica verificada desde €499/mes en anual. Todas las features y el MCP en cada plan. Los bots no se facturan. 1M de eventos gratis.",
    images: [ogImage("/es/pricing/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/pricing/",
    languages: getAlternatesEs("/pricing"),
  },
};

export default function PricingPageEs() {
  return (
    <>
      <JsonLd data={pricingSchema([
        { name: "Agentic", price: "0", description: "1M eventos humanos en total · gratis · sin tarjeta · desde la web o tu asistente de IA" },
        { name: "Growth", price: "499", description: "5M eventos humanos/mes · anual" },
        { name: "Scale", price: "899", description: "15M eventos humanos/mes · anual" },
      ], { locale: "es" })} />
      <JsonLd data={softwareApplicationSchema({ locale: "es" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Precios", url: "/es/pricing" }])} />
      <JsonLd data={faqPageSchema(pricingSignalFaqItems.es, "/es/pricing")} />
      <JsonLd data={speakableWebPageSchema({ url: "/es/pricing", name: "Precios Sealmetrics", selectors: [".sig-pricing-hero-body", "h1"], dateModified: PRICING_DATE_MODIFIED })} />
      <PricingSignal locale="es" />
    </>
  );
}
