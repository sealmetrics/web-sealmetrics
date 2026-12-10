import type { Metadata } from "next";
import { Calculator } from "../../../(en)/growth-calculator/Calculator";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Calculadora de crecimiento — Sealmetrics",
  description: "¿Cuánto ingreso podrías escalar con datos medidos? Mete tus números y ve el potencial de crecimiento que tu analítica actual no puede mostrarte.",
  openGraph: {
    title: "Calculadora de crecimiento — Sealmetrics",
    description: "¿Cuánto ingreso podrías escalar con datos medidos? Mete tus números y ve el potencial de crecimiento que tu analítica actual no puede mostrarte.",
    type: "website",
    images: [ogImage("/es/growth-calculator/")],
    url: "https://sealmetrics.com/es/growth-calculator/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Calculadora de crecimiento — Sealmetrics",
    description: "¿Cuánto ingreso podrías escalar con datos medidos? Mete tus números y ve el potencial de crecimiento que tu analítica actual no puede mostrarte.",
    images: [ogImage("/es/growth-calculator/")],
  },
  alternates: { canonical: "https://sealmetrics.com/es/growth-calculator/", languages: getAlternatesEs("/growth-calculator") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={900} items={[{ label: "Calculadora de crecimiento" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Calculadora de crecimiento", url: "/es/growth-calculator" }])} />
      <JsonLd data={webApplicationSchema({ name: "Calculadora de crecimiento", description: "Estima el crecimiento potencial al cambiar a una analítica medida, no modelada.", url: "/es/growth-calculator" })} />

      <section className="relative overflow-hidden bg-paper-white pt-28 md:pt-32 pb-10">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>Calculadora de crecimiento</span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            ¿Cuánto crecimiento <em>se esconde</em> en tu tráfico sin medir?
          </h1>
          <p className="text-ink-soft mt-8 mx-auto max-w-[58ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            Tu analítica captura una fracción del tráfico real. Mete tus números y ve dónde el dato medido te dice que escales.
          </p>
        </div>
      </section>

      <section className="pb-20 bg-paper-white">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <Calculator locale="es" />
        </div>
      </section>

      <FinalCtaSharedV3
        locale="es"
        titleEn={<>See where to scale.</>}
        titleEs={<>Ve dónde <em className="not-italic font-medium text-acid">escalar ahora.</em></>}
        ledeEn="Run Sealmetrics on your own traffic next to your current analytics. No card; the first million human events are free, in total."
        ledeEs="La proyección es una estimación. Pon Sealmetrics sobre tu propio tráfico, junto a tu analítica actual, para comprobarla. Sin tarjeta; el primer millón de eventos humanos es gratis, en total."
      />
    </V5Page>
  );
}
