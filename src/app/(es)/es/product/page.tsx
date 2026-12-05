import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { softwareApplicationSchema, breadcrumbSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ProductSignal } from "@/components/v4/ProductSignal";
import "@/components/v4/product-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Producto — Sealmetrics · Analítica medida, no modelada",
  description:
    "Tracking sin cookies, atribución last-click, SuperAPI, export a BigQuery y servidor MCP de solo lectura sobre datos observados. Sin muestreo.",
  openGraph: {
    title: "Producto — Sealmetrics · Analítica medida, no modelada",
    description:
      "Stack analítico completo para equipos eCommerce. Sin cookies, observado en servidor, alojado en UE. SuperAPI, BigQuery y MCP de solo lectura.",
    type: "website",
    images: [ogImage("/es/product/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/product/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Producto — Sealmetrics · Analítica medida, no modelada",
    description: "Stack analítico completo para equipos eCommerce. Sin cookies, observado en servidor, alojado en UE. SuperAPI, BigQuery y MCP de solo lectura.",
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
