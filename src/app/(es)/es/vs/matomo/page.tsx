import type { Metadata } from "next";
import { competitor } from "@/lib/content/competitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { breadcrumbSchema, comparisonPageSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { LogosStripEs } from "@/components/sections/v3/HomeV3Es";
import { VsComparisonV3 } from "@/components/sections/v3/VsComparisonV3";
import { RelatedPagesV3 } from "@/components/sections/v3/RelatedPagesV3";
import { getVsData } from "@/components/sections/v3/VsData";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Sealmetrics vs Matomo — lo que cuesta la exención CNIL",
  description:
    "Matomo puede quitar el banner en Francia con los criterios CNIL, a cambio de tus UTMs, el eCommerce y el dato por visita. Sealmetrics no usa cookies.",
  openGraph: {
    title: "Sealmetrics vs Matomo — lo que cuesta la exención CNIL",
    description:
      "La configuración exenta de Matomo elimina los UTMs, apaga el eCommerce y solo se sostiene bajo los criterios CNIL de Francia, no bajo la TDDDG alemana.",
    type: "website",
    images: [ogImage("/es/vs/matomo/")],
    url: "https://sealmetrics.com/es/vs/matomo/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics vs Matomo — lo que cuesta la exención CNIL",
    description: "La configuración exenta de Matomo elimina los UTMs, apaga el eCommerce y solo se sostiene bajo los criterios CNIL de Francia, no bajo la TDDDG alemana.",
    images: [ogImage("/es/vs/matomo/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/vs/matomo/",
    languages: getAlternatesEs("/vs/matomo"),
  },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "vs Matomo" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "vs Matomo", url: "/es/vs/matomo" }])} />
      <JsonLd
        data={comparisonPageSchema({
          name: "Sealmetrics vs Matomo",
          description:
            "Comparativa lado a lado: Sealmetrics vs Matomo sobre la configuración de exención y lo que cuesta (parámetros UTM, tracking de eCommerce, dato a nivel de visita), su alcance bajo los criterios CNIL y el §25 de la TDDDG alemana, exposición al art. 5(3) de ePrivacy, coste de self-hosting y hosting en la UE.",
          url: "/es/vs/matomo",
          competitor: competitor("matomo"),
          datePublished: "2026-05-06",
          dateModified: "2026-08-27",
          author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez" },
          criteria: [
            "Alcance de la exención (criterios CNIL vs §25 de la TDDDG alemana)",
            "Parámetros UTM y de campaña conservados en la configuración exenta",
            "Tracking de eCommerce disponible en la configuración exenta",
            "Disponibilidad de informes a nivel de visita y export crudo",
            "Identificador usado sin cookies (config_id vs ninguno)",
            "Exposición al art. 5(3) de ePrivacy",
            "Coste operativo del self-hosting (TCO)",
            "Transparencia de precio Cloud a volumen eCommerce",
          ],
        })}
      />
      <VsComparisonV3
        data={getVsData("matomo", "es")}
        dateModified="2026-08-27"
        beforeFaq={
          <section className="bg-paper-white border-t border-line-light py-12">
            <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
              <QuickAnswer label="Respuesta rápida">
                <p>
                  Sealmetrics vs Matomo: Matomo es una plataforma de analítica open-source que puede operar sin banner en Francia bajo los criterios de exención de la CNIL, con las cookies aún activas y con un coste operativo real de self-hosting. Sealmetrics es una plataforma cookieless totalmente gestionada que mide el tráfico entrante sin cookies y sin guardar nada en el dispositivo, y atribuye cada conversión last-click sobre eventos observados, alojada en la UE, desde 499€/mes con facturación anual.
                </p>
                <p>
                  El trade-off es lo que cuesta la exención. Matomo opera sin banner solo bajo una configuración de exención — permitida por los criterios de la CNIL en Francia, no por el &sect;25 de la TDDDG alemana — y esa configuración elimina los parámetros UTM y de campaña, reduce el referrer al dominio, deshabilita informes y APIs a nivel de visita y recomienda apagar el tracking de eCommerce. Fuera de ella, el banner pierde a todo visitante que rechaza, y la infraestructura la sigues llevando tú. Sealmetrics no usa cookies y conserva los parámetros UTM y de campaña: mide con un píxel first-party ligero, sin nada que self-hostear, y con un stack IA-nativo — un servidor MCP de solo lectura para tu asistente.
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
          { href: "/es/vs/piwik-pro", title: "vs Piwik PRO", desc: "Fork comercial de Matomo — mismo origen cookies." },
          { href: "/es/vs-ga4", title: "vs Google Analytics 4", desc: "El default gratis — y su punto ciego UE." },
          { href: "/es/vs/ga360", title: "vs Google Analytics 360", desc: "Datos enterprise sin la factura de seis cifras." },
        ]}
      />
      <LogosStripEs />
    </V5Page>
  );
}
