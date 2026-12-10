import type { Metadata } from "next";
import { competitor } from "@/lib/content/competitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema, comparisonPageSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { LogosStripEs } from "@/components/sections/v3/HomeV3Es";
import {
  VsGA4HeroV3,
  VsGA4GapStatsV3,
  DashboardPatternsV3,
  VsGA4TableV3,
  RunBothV3,
} from "@/components/sections/v3/VsGA4V3Sections";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ComparisonByline } from "@/components/sections/v3/ComparisonByline";
import { ComparisonMethodology } from "@/components/sections/v3/ComparisonMethodology";
import { quotationSchema } from "@/lib/schema";
import Link from "next/link";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const VS_GA4_DATE_MODIFIED = "2026-09-21";

export const metadata: Metadata = {
  title: "Sealmetrics vs Google Analytics 4 — Sin cookies",
  description:
    "Comparativa honesta. En nuestra experiencia, el 40–60% del tráfico rechaza cookies y GA4 no lo ve. Sealmetrics no usa cookies y aloja los datos en la UE.",
  openGraph: {
    title: "Sealmetrics vs Google Analytics 4 — Sin cookies",
    description: "Comparativa feature a feature. Honesta.",
    type: "website",
    images: [ogImage("/es/vs-ga4/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/vs-ga4/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics vs Google Analytics 4 — Sin cookies",
    description: "Comparativa feature a feature. Honesta.",
    images: [ogImage("/es/vs-ga4/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/vs-ga4/",
    languages: getAlternatesEs("/vs-ga4"),
  },
};

const faqs = [
  { q: "¿Tengo que reemplazar GA4?", a: "No. La mayoría de clientes corren Sealmetrics junto a GA4 — de hecho lo recomendamos los primeros 30 días para comparar en paralelo con tus propios números del CRM." },
  { q: "¿Sealmetrics se conecta a Google Ads?", a: "Sí, vía export BigQuery y API. Para import nativo de conversiones en Google Ads, puedes mantener GA4 — Sealmetrics es tu fuente de verdad para decisiones, GA4 tu conducto a Google Ads." },
  { q: "¿Usa cookies o guarda algo en el dispositivo?", a: "No. Sin cookies, sin localStorage, nada guardado en el dispositivo. No se guarda ningún identificador persistente: el hash del dispositivo que calcula el navegador se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye, así que no se pueden enlazar visitas de días distintos. Los eventos se agregan en totales por canal. El dato está seudonimizado, no es anónimo. Si hace falta consentimiento depende de tu autoridad y de lo que midas; ver /es/gdpr-analytics." },
  { q: "¿Cuánto cuesta la migración?", a: "Nada. No hay migración. Añade un script a tu web y corre los dos en paralelo. La mayoría de equipos nunca quitan GA4 del todo — simplemente dejan de tomar decisiones con él." },
  { q: "¿De dónde sale la cifra del 40–60% de rechazo de cookies?", a: "Es nuestra experiencia con clientes, no una media del mercado, y es un rango: entre el 40% y el 60% del tráfico no acepta cookies, y de quienes las aceptan, el 40% no lo hace en la primera página vista. Dónde cae cada web depende del sector, la fuerza de la marca y el mix de tráfico: una marca reconocida cuyas visitas llegan sobre todo en directo se queda en la parte baja; una web que vive de captación de pago en frío en un mercado sensible a la privacidad, en la alta. Como caso medido, en la tienda Shopify de Incapto Sealmetrics registró un 41% más de visitas y un 83% más de páginas vistas que GA4 durante 48 días. Corre las dos herramientas en paralelo para conocer tu cifra." },
  { q: "¿Puedo usar los datos en mi BigQuery?", a: "Sí. El export a BigQuery está incluido en todos los planes, también en el Agentic gratuito — sin ETL, sin muestreo. Tu warehouse recibe tablas diarias y horarias de tráfico, páginas y landings, y una fila por cada conversión y microconversión, con los mismos datos que tu dashboard. No se exportan pageviews ni sesiones individuales." },
  { q: "¿Y el tier gratis de GA4? ¿No es una barrera?", a: "GA4 es gratis porque tú eres el producto — tus datos entrenan los modelos de Google Ads. Sealmetrics desde €499/mes anual. Para un equipo que invierte €20K+/mes en paid media, es un error de redondeo comparado con el coste de inversión mal asignada sobre datos incompletos." },
];

export default function VsGA4PageEs() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "vs Google Analytics 4" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "vs Google Analytics 4", url: "/es/vs-ga4" }])} />
      <JsonLd data={comparisonPageSchema({ name: "Sealmetrics vs Google Analytics 4 (GA4)", description: "Comparativa honesta: Sealmetrics vs GA4 en el hueco de consentimiento de la analítica con cookies, medición cookieless, atribución y disposición IA.", url: "/es/vs-ga4", competitor: competitor("google-analytics-4"), datePublished: "2026-04-15", dateModified: VS_GA4_DATE_MODIFIED, author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez" }, criteria: ["Arquitectura basada en cookies vs cookieless", "Umbrales de muestreo de datos en informes estándar", "Atribución last-click sobre eventos observados", "Residencia del dato y postura Schrems II", "Precio para eCommerce enterprise", "Qué puede leer un agente IA (API, MCP y export a BigQuery)", "Tiempo hasta el primer informe de decisión"] })} />
      <JsonLd data={quotationSchema({
        text: "Los datos que da Sealmetrics son agnósticos, no están sesgados y son neutrales. No hay caja negra.",
        spokenBy: "Toni Andújar",
        spokenByRole: "Director Digital y Venta Directa, Palladium Hotel Group",
        url: "/es/vs-ga4",
      })} />

      <VsGA4HeroV3 locale="es" />
      <div className="-mt-12 mb-2 mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <ComparisonByline dateModified={VS_GA4_DATE_MODIFIED} locale="es" />
      </div>
      <TldrBlock
        label="En resumen"
        answer={
          <>GA4 no ve a quien rechaza el consentimiento: en nuestra experiencia con clientes, <strong>entre el 40% y el 60% del tráfico no acepta cookies</strong>; los ad-blockers y la Intelligent Tracking Prevention de Apple restan más, y GA4 reconstruye parte con modelado estadístico. Sealmetrics mide el tráfico con un píxel first-party sin cookies y sin guardar nada en el dispositivo, atribuye ingresos last-click sobre eventos observados y está diseñada para cumplir el RGPD (autoevaluado, no certificado). La mayoría de equipos corren ambos 30 días en paralelo y toman decisiones con Sealmetrics.</>
        }
        bullets={[
          <>GA4: limitado por consentimiento, muestreado, US-hosted, propiedad de Google — ideal como conducto a Google Ads.</>,
          <>Sealmetrics: sin cookies, sin muestreo, datos de visitantes alojados y procesados en la UE — ideal para decidir con ingresos.</>,
          <>Sin migración — instala el pixel junto a GA4 y compara con tus propios números.</>,
        ]}
      />
      <LogosStripEs />
      <VsGA4GapStatsV3 locale="es" />
      <DashboardPatternsV3 locale="es" />
      <VsGA4TableV3 locale="es" />
      <RunBothV3 locale="es" />
      <section className="bg-paper-white border-t border-line-light py-12">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <QuickAnswer label="Respuesta rápida">
            <p>
              Sealmetrics vs Google Analytics 4 (GA4): GA4 es la plataforma de analítica gratuita de Google — alojada en EE. UU., basada en cookies, muestreada a escala y dependiente de un banner de consentimiento en toda la UE. Sealmetrics es una plataforma cookieless alojada en la UE que mide el tráfico entrante sin cookies y atribuye cada conversión last-click sobre eventos observados, desde 499€/mes con facturación anual.
            </p>
            <p>
              Para el eCommerce europeo el gap es estructural: GA4 no ve a quien rechaza el consentimiento — en nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies — y reconstruye parte de ese hueco con modelado estadístico, mientras la ITP de Safari y los ad blockers erosionan más. Sealmetrics mide con un píxel first-party ligero — sin cookies, sin muestreo, con los datos de visitantes alojados y procesados en la UE — y puedes contrastar el revenue de sus informes con Shopify. La mayoría corre ambos en paralelo 30 días, concilia con su CRM y mueve las decisiones de revenue a Sealmetrics manteniendo GA4 como conducto de Google Ads.
            </p>
          </QuickAnswer>
          <p className="mt-6 text-small leading-[1.65] text-ink">
            ¿Comparas más de dos herramientas? Mira las{" "}
            <Link href="/es/alternatives/google-analytics" className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors">alternativas a Google Analytics</Link>:
            nueve opciones comparadas para empresas europeas, con los datos de cada fabricante fechados.
          </p>
        </div>
      </section>
      <FaqAccordionV3
        locale="es"
        items={faqs}
        titleEs={<>Las <em>objeciones</em>, respondidas.</>}
        ledeEs="Lo que CMOs y CTOs realmente preguntan antes de reemplazar (o complementar) GA4."
      />
      {/* Migración — Palladium Hotel Group cambió desde un stack GA */}
      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <span className="font-mono text-label uppercase tracking-[0.14em] text-brand font-semibold">
            Cambiaron desde un stack Google Analytics
          </span>
          <h2 className="text-h3 sm:text-title font-semibold tracking-[-0.02em] text-ink mt-3 mb-6 leading-[1.15]">
            Cómo Palladium Hotel Group recuperó <em className="italic-accent">el 40% de tráfico sin atribuir</em>.
          </h2>
          <blockquote
            className="border-l-[3px] pl-6 py-1 italic"
            style={{ borderColor: "var(--color-quote)", color: "var(--color-ink)" }}
          >
            <p className="text-lede leading-[1.45] tracking-[-0.01em] font-medium">
              &ldquo;Los datos que da Sealmetrics son agnósticos, no están sesgados y son neutrales. No hay caja negra.&rdquo;
            </p>
            <cite className="block mt-4 not-italic font-mono text-label uppercase tracking-[0.1em] text-muted-light font-semibold">
              Toni Andújar · Director Digital y Venta Directa · Palladium Hotel Group
            </cite>
          </blockquote>
          <p className="mt-6 text-small leading-[1.65] text-ink">
            Palladium corrió Sealmetrics junto a su stack GA. La auditoría reveló un
            40% del tráfico entrante sin atribución de source/medium, un 35% de las
            reservas sin asignar a canal en GA4, y una mejora del +165% en
            Coste-por-Búsqueda en Display tras dirigir las decisiones de DV360 con el
            modelo de medición de Sealmetrics. Mantuvieron GA4 como conducto a
            Google Ads y empezaron a decidir ingresos con Sealmetrics.
          </p>
          <Link
            href="/es/case-studies/palladium-hotel-group"
            className="inline-flex items-center gap-2 mt-6 text-ink font-semibold no-underline border-b border-line-light-2 pb-px hover:border-ink"
          >
            Lee el caso completo de Palladium →
          </Link>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="es"
        titleEn={<>Run both for 30 days. <em className="italic-accent">Then decide.</em></>}
        titleEs={<>Corre los dos 30 días. <em className="italic-accent">Y entonces decide.</em></>}
        ledeEn="Install Sealmetrics alongside GA4. Compare with your own CRM."
        ledeEs="Instala Sealmetrics junto a GA4. Compara con tu propio CRM. Si el gap no es real, no nos debes nada."
      />

      <ComparisonMethodology
        locale="es"
        competitor="Google Analytics 4"
        dateModified={VS_GA4_DATE_MODIFIED}
      />
    </V5Page>
  );
}
