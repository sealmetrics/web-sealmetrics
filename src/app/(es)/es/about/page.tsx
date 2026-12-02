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
  description: "Fundada tras 20+ años viendo a equipos eCommerce europeos decidir con datos que no se creían. UE-founded, UE-hosted, founder-led.",
  openGraph: {
    title: "Sobre Sealmetrics — Analítica founder-led para Europa",
    description: "Fundada tras 20+ años viendo a equipos eCommerce europeos decidir con datos que no se creían. UE-founded, UE-hosted, founder-led.",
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
    description: "Fundada tras 20+ años viendo a equipos eCommerce europeos decidir con datos que no se creían. UE-founded, UE-hosted, founder-led.",
    images: [ogImage("/es/about/")],
  },
  alternates: { canonical: "https://sealmetrics.com/es/about/", languages: getAlternatesEs("/about") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Sobre nosotros" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Sobre nosotros", url: "/es/about" }])} />

      <section className="relative overflow-hidden bg-v5-paper pt-28 md:pt-32 pb-16">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>Sobre Sealmetrics</span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Construido para que equipos europeos <em>volvieran a fiarse de sus datos.</em>
          </h1>
          <p className="text-v5-muted-light mt-8 mx-auto max-w-[62ch] leading-[1.55]" style={{ fontSize: "clamp(17px, 1.4vw, 20px)" }}>
            Sealmetrics es una plataforma de analítica UE-founded y UE-hosted que sirve a 2.000+ clientes entre hoteles, eCommerce DTC, medios e instituciones públicas.
          </p>
        </div>
      </section>

      <LogosStripEs />
      <WhatIsV3 locale="es" muted />

      <section className="py-28 bg-v5-paper border-t border-v5-line-light">
        <div className="max-w-[900px] mx-auto px-5 sm:px-10">
          <span className="eyebrow mb-5" style={{ display: "inline-flex" }}>El founder</span>
          <h2 className="h-section mt-5" style={{ maxWidth: "22ch" }}>
            20 años viendo a equipos decidir con <em>datos en los que no confiaban.</em>
          </h2>
          <div className="mt-10 space-y-6 text-[17px] leading-[1.7] text-v5-ink">
            <p>
              Rafa Jiménez pasó dos décadas en eCommerce europeo — primero como marketer digital, luego fundando una agencia, luego asesorando grupos retail. Cada reunión seguía el mismo patrón: el número de GA4, el del pixel, el del CRM. Todos distintos. Todos defendidos. Ninguno fiable.
            </p>
            <p>
              El problema nunca fueron los analistas. Era la arquitectura. Cada herramienta optimizando para su propio reporte. El rechazo de consentimiento dejaba invisible una parte grande del tráfico: en nuestra experiencia con clientes, entre el 40% y el 60% no acepta cookies. Las cadenas de sub-procesadores se extendían por tres continentes. Los equipos pasaban más tiempo cuadrando números que actuando sobre ellos.
            </p>
            <p>
              Sealmetrics se construyó para el comité. Una capa neutral que marca, finanzas y agencias firman. Alojada en Dublín. Cero cookies. Ningún dato que identifique a nadie. Resolución completa. Construida por un equipo que vivió el problema durante dos décadas — y decidió dejar de parchearlo.
            </p>
          </div>

          <div className="mt-10 p-8 bg-v5-paper-white border border-v5-line-light rounded-v5-lg flex gap-5 items-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-v5-ink text-[22px] shrink-0" style={{ background: "var(--color-v5-acid)", letterSpacing: "-0.02em" }}>
              RJ
            </div>
            <div>
              <div className="text-[17px] font-semibold text-v5-ink">Rafa Jiménez</div>
              <div className="text-[13px] text-v5-muted-light">Founder & CEO · Sealmetrics</div>
              <div className="mt-2 flex gap-4 text-[13px]">
                <a href="https://www.linkedin.com/in/rafajimenez/" className="text-brand hover:underline">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 bg-v5-paper-white border-t border-v5-line-light">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-12">
            <div>
              <span className="eyebrow mb-5">Los números</span>
              <h2 className="h-section mt-5">Lo que <em>hemos probado hasta ahora.</em></h2>
            </div>
            <p className="text-[18px] leading-[1.55] text-v5-muted-light max-w-[54ch]">
              No proyecciones, no aspiraciones. Lo que 2.000+ equipos europeos usan con Sealmetrics hoy.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { n: "2.000+", l: "Cuentas activas" },
              { n: "+5 años", l: "En producción" },
              { n: "UE", l: "Analítica alojada solo en la UE" },
              { n: "99,99%", l: "SLA de uptime" },
            ].map((s) => (
              <div key={s.l} className="bg-v5-paper-white border border-v5-line-light rounded-v5-lg p-6">
                <div className="font-semibold text-v5-ink tracking-[-0.025em] leading-none tabular-nums" style={{ fontSize: "clamp(36px, 4vw, 52px)" }}>
                  {s.n}
                </div>
                <div className="font-v5-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-v5-muted-light mt-3">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="es"
        titleEn={<>Talk to the founder.</>}
        titleEs={<>Habla directamente con <em className="italic-accent">el founder.</em></>}
        ledeEn="Book 30 minutes."
        ledeEs="30 min de walkthrough. Rafa lleva personalmente cada llamada. Cuando algo falle, le escribes directamente — no a un ticket."
      />
    </V5Page>
  );
}
