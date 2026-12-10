import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { softwareApplicationSchema, breadcrumbSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ProductSignal } from "@/components/v4/ProductSignal";
import "@/components/v4/product-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Producto — Sealmetrics · Analítica verificada para agentes",
  description:
    "Tracking sin cookies, atribución last-click, SuperAPI, export a BigQuery y servidor MCP de solo lectura sobre datos observados. Sin muestreo.",
  openGraph: {
    title: "Producto — Sealmetrics · Analítica verificada para agentes",
    description:
      "Analítica que tu equipo y tus agentes pueden cotejar con tus ventas. Sin cookies, medida y no modelada, alojada en la UE. MCP, API y BigQuery.",
    type: "website",
    images: [ogImage("/es/product/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/product/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Producto — Sealmetrics · Analítica verificada para agentes",
    description: "Analítica que tu equipo y tus agentes pueden cotejar con tus ventas. Sin cookies, medida y no modelada, alojada en la UE. MCP, API y BigQuery.",
    images: [ogImage("/es/product/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/product/",
    languages: getAlternatesEs("/product"),
  },
};

export default function ProductPageEs() {
  return (
    <>
      <JsonLd data={softwareApplicationSchema({ locale: "es" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Producto", url: "/es/product" }])} />
      <JsonLd data={speakableWebPageSchema({ url: "/es/product", name: "Producto — Sealmetrics" })} />
      <ProductSignal locale="es" />
    </>
  );
}
