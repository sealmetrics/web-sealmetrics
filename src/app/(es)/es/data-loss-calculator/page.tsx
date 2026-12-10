import type { Metadata } from "next";
import { Calculator } from "../../../(en)/data-loss-calculator/Calculator";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Calculadora de pérdida de datos — Sealmetrics",
  description: "Estima cuánto tráfico e ingreso no vería GA4 según lo que vemos en clientes: entre el 40% y el 60% del tráfico no acepta cookies.",
  openGraph: {
    title: "Calculadora de pérdida de datos — Sealmetrics",
    description: "Estima cuánto tráfico e ingreso no vería GA4 según lo que vemos en clientes: entre el 40% y el 60% del tráfico no acepta cookies.",
    type: "website",
    images: [ogImage("/es/data-loss-calculator/")],
    url: "https://sealmetrics.com/es/data-loss-calculator/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Calculadora de pérdida de datos — Sealmetrics",
    description: "Estima cuánto tráfico e ingreso no vería GA4 según lo que vemos en clientes: entre el 40% y el 60% del tráfico no acepta cookies.",
    images: [ogImage("/es/data-loss-calculator/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/data-loss-calculator/",
    languages: getAlternatesEs("/data-loss-calculator"),
  },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={900} items={[{ label: "Calculadora de pérdida de datos" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Calculadora de pérdida de datos", url: "/es/data-loss-calculator" }])} />
      <JsonLd data={webApplicationSchema({ name: "Calculadora de pérdida de datos", description: "Estima cuánto tráfico e ingreso no vería GA4, según el rechazo del consentimiento que vemos en clientes.", url: "/es/data-loss-calculator" })} />

      <section className="relative overflow-hidden bg-paper-white pt-28 md:pt-32 pb-10">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>
            Calculadora de pérdida de datos
          </span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            ¿Cuánto ingreso es <em>invisible</em> para tu analítica?
          </h1>
          <p className="text-ink-soft mt-8 mx-auto max-w-[58ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            En nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies, y de quienes las aceptan, el 40% no lo hace en la primera página vista. Introduce tus números para estimar lo que no vería GA4 — y después mide tu propia tienda para saberlo.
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
        titleEn={<>See the gap on your actual traffic.</>}
        titleEs={<>Ve el gap sobre <em className="not-italic font-medium text-acid">tu tráfico real.</em></>}
        ledeEn="Run Sealmetrics on your own traffic next to your current analytics. No card; the first million human events are free, in total."
        ledeEs="La calculadora da una estimación. Para medir la brecha real, pon Sealmetrics sobre tu propio tráfico junto a tu analítica actual. Sin tarjeta; el primer millón de eventos humanos es gratis, en total."
      />
    </V5Page>
  );
}
