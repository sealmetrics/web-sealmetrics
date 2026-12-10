import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { LogosStripEs } from "@/components/sections/v3/HomeV3Es";
import { WhatIsV3 } from "@/components/sections/v3/WhatIsV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Sobre Sealmetrics — Analítica founder-led para Europa",
  description: "Fundada tras 20+ años viendo a equipos eCommerce europeos decidir con datos que no se creían. Fundada y alojada en la UE, dirigida por su fundador.",
  openGraph: {
    title: "Sobre Sealmetrics — Analítica founder-led para Europa",
    description: "Fundada tras 20+ años viendo a equipos eCommerce europeos decidir con datos que no se creían. Fundada y alojada en la UE, dirigida por su fundador.",
    type: "website",
    images: [ogImage("/es/about/")],
    url: "https://sealmetrics.com/es/about/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sobre Sealmetrics — Analítica founder-led para Europa",
    description: "Fundada tras 20+ años viendo a equipos eCommerce europeos decidir con datos que no se creían. Fundada y alojada en la UE, dirigida por su fundador.",
    images: [ogImage("/es/about/")],
  },
  alternates: { canonical: "https://sealmetrics.com/es/about/", languages: getAlternatesEs("/about") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "Sobre nosotros" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Sobre nosotros", url: "/es/about" }])} />

      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32 pb-16">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>Sobre Sealmetrics</span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Construido para que equipos europeos <em>volvieran a fiarse de sus datos.</em>
          </h1>
          <p className="text-muted-light mt-8 mx-auto max-w-[62ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            Sealmetrics es una plataforma de analítica fundada y alojada en la UE, para equipos de eCommerce y hoteles.
          </p>
        </div>
      </section>

      <LogosStripEs />
      <WhatIsV3 locale="es" muted />

      <section className="bg-paper border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <span className="eyebrow mb-5" style={{ display: "inline-flex" }}>El founder</span>
          <h2 className="h-section mt-5" style={{ maxWidth: "22ch" }}>
            20 años viendo a equipos decidir con <em>datos en los que no confiaban.</em>
          </h2>
          <div className="mt-10 space-y-6 text-body leading-[1.7] text-ink">
            <p>
              Rafa Jiménez pasó dos décadas en eCommerce europeo — primero como marketer digital, luego fundando una agencia, luego asesorando grupos retail. Cada reunión seguía el mismo patrón: el número de GA4, el del pixel, el del CRM. Todos distintos. Todos defendidos. Ninguno fiable.
            </p>
            <p>
              El problema nunca fueron los analistas. Era la arquitectura. Cada herramienta optimizando para su propio reporte. El rechazo de consentimiento dejaba invisible una parte grande del tráfico: en nuestra experiencia con clientes, entre el 40% y el 60% no acepta cookies. Las cadenas de sub-procesadores se extendían por tres continentes. Los equipos pasaban más tiempo cuadrando números que actuando sobre ellos.
            </p>
            <p>
              Sealmetrics se construyó para el comité. Una capa neutral que marca, finanzas y agencias firman. Alojada en la UE. Cero cookies. Nada que identifique directamente a una persona. Medido, no modelado. Construida por un equipo que vivió el problema durante dos décadas — y decidió dejar de parchearlo.
            </p>
          </div>

          <div className="mt-10 p-8 bg-paper-white border border-line-light rounded-card flex gap-5 items-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-ink text-h3 shrink-0" style={{ background: "var(--color-acid)", letterSpacing: "-0.02em" }}>
              RJ
            </div>
            <div>
              <div className="text-body font-semibold text-ink">Rafa Jiménez</div>
              <div className="text-small text-muted-light">Founder & CEO · Sealmetrics</div>
              <div className="mt-2 flex gap-4 text-small">
                <a href="https://www.linkedin.com/in/rafajimenez/" className="text-brand hover:underline">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-12">
            <div>
              <span className="eyebrow mb-5">Los números</span>
              <h2 className="h-section mt-5">Lo que <em>hemos probado hasta ahora.</em></h2>
            </div>
            <p className="text-body leading-[1.55] text-muted-light max-w-[54ch]">
              No proyecciones, no aspiraciones.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { n: "2024", l: "Fundada" },
              { n: "UE", l: "Analítica alojada solo en la UE" },
              { n: "99,9 %", l: "SLA de uptime en planes de pago" },
            ].map((s) => (
              <div key={s.l} className="bg-paper-white border border-line-light rounded-card p-6">
                <div className="font-semibold text-ink tracking-[-0.025em] leading-none tabular-nums" style={{ fontSize: "var(--text-h1)" }}>
                  {s.n}
                </div>
                <div className="font-mono text-label font-semibold uppercase tracking-[0.1em] text-muted-light mt-3">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="es"
        titleEn={<>Start on your own site.</>}
        titleEs={<>Empieza en <em className="italic-accent">tu propia web.</em></>}
        ledeEn="Connect Sealmetrics to your assistant and create the account there. No card; the first million human events are free, in total."
        ledeEs="Conecta Sealmetrics a tu asistente y crea la cuenta ahí mismo. Sin tarjeta; el primer millón de eventos humanos es gratis, en total."
      />
    </V5Page>
  );
}
