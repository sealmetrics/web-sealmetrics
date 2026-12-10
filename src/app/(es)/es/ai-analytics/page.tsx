import type { Metadata } from "next";
import { AiAnalytics } from "@/components/sections/AiAnalytics";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Analítica con tu asistente de IA — Sealmetrics",
  description: "Consulta tráfico, campañas e ingresos desde tu asistente con el MCP de solo lectura de Sealmetrics. Comprueba las respuestas en el panel.",
  alternates: { canonical: "https://sealmetrics.com/es/ai-analytics/", languages: getAlternates("/ai-analytics") },
  openGraph: { title: "Analítica con tu asistente de IA — Sealmetrics", description: "Consulta tráfico, campañas e ingresos desde tu asistente con el MCP de solo lectura de Sealmetrics. Comprueba las respuestas en el panel.", url: "https://sealmetrics.com/es/ai-analytics/", siteName: "Sealmetrics", locale: "es_ES", type: "website", images: [ogImage("/es/ai-analytics/")] },
  twitter: { card: "summary_large_image", title: "Analítica con tu asistente de IA — Sealmetrics", description: "Consulta tráfico, campañas e ingresos desde tu asistente con el MCP de solo lectura de Sealmetrics. Comprueba las respuestas en el panel.", images: [ogImage("/es/ai-analytics/")] },
};

export default function Page() { return <AiAnalytics locale="es" />; }
