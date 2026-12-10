import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStripEs } from "@/components/sections/v3/HomeV3Es";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Analítica Web Moderna — Datos limpios para IA",
  description:
    "Analítica web moderna vs. legacy: sin cookies, sin sampling, agnóstica de canal, diseñada para cumplir el RGPD (autoevaluación) y lista para IA.",
  openGraph: {
    title: "Analítica Web Moderna — Datos limpios para IA",
    description:
      "El fin de la analítica basada en cookies. Datos limpios, sin sampling, lista para IA vía MCP. Comprueba la diferencia.",
    type: "website",
    images: [ogImage("/es/modern-analytics/")],
    url: "https://sealmetrics.com/es/modern-analytics/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Analítica Web Moderna — Datos limpios para IA",
    description: "La vanguardia de la analítica web. Sin cookies. Sin sampling. Sin modelado.",
    images: [ogImage("/es/modern-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/modern-analytics/",
    languages: getAlternates("/modern-analytics"),
  },
  keywords: [
    "analitica web moderna",
    "analitica sin cookies",
    "analitica first party",
    "analitica para agentes ia",
    "mcp analitica",
    "analitica sin modelado",
    "analitica sin sampling",
    "analitica gdpr",
    "alternativa a google analytics",
  ],
};

const faqs = [
  {
    q: "¿Qué significa exactamente \"analítica moderna\"?",
    a: "La analítica moderna es la nueva generación de medición web: cookieless por arquitectura, mide eventos en servidor sin cookies y sin guardar nada en el dispositivo, nunca samplea, nunca modela datos faltantes y expone datos limpios a nivel de evento a humanos y agentes IA mediante estándares como MCP. Sealmetrics es la implementación production-grade de ese enfoque.",
  },
  {
    q: "¿En qué se diferencia de herramientas cookieless como Plausible o Fathom?",
    a: "Las herramientas cookieless ligeras se centran en privacidad y simplicidad pero se quedan en métricas de página. La analítica moderna añade atribución last-click completa, conversion items con propiedades denormalizadas, microconversiones, content groups y un servidor MCP para que los agentes IA consulten directamente. Es la diferencia entre un contador privacy-friendly y un warehouse analítico decision-grade.",
  },
  {
    q: "¿Por qué importa el \"sin modelado\"?",
    a: "GA4 rellena los huecos por consentimiento rechazado con modelos estadísticos. El output parece completo pero es una estimación sintética, no medición. Cuando optimizas inversión publicitaria sobre datos modelados, el algoritmo persigue fantasmas. La analítica moderna solo reporta eventos observados, así cada decisión se basa en comportamiento observado.",
  },
  {
    q: "¿Qué quiere decir lista para agentes IA?",
    a: "Significa que un LLM o agente autónomo (Claude, ChatGPT Operator, copilots internos) puede conectar a la plataforma analítica mediante el Model Context Protocol (MCP) y consultar revenue, conversiones, embudos y propiedades en lenguaje natural — sin que tengas que construir dashboards. Sealmetrics incluye un servidor MCP con 40+ herramientas listas.",
  },
  {
    q: "¿Cómo encaja este enfoque con el RGPD y ePrivacy?",
    a: "Está diseñada para cumplir el RGPD; es nuestra autoevaluación, no una certificación. Sin cookies, sin localStorage, sin guardar nada en el dispositivo y sin identificador persistente guardado: el hash del dispositivo que calcula el navegador se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye, así que no se pueden enlazar visitas de días distintos. El dato está seudonimizado, no es anónimo, y los eventos se agregan en totales por canal en servidor. Si hace falta consentimiento depende de tu autoridad y de lo que midas; ver /es/gdpr-analytics.",
  },
  {
    q: "¿Cómo migro desde mi analítica actual?",
    a: "No migras — añades. Coloca el píxel de Sealmetrics junto a tu GA4 o Adobe actual, corre ambos durante 30 días y compara con tu CRM. La mayoría de equipos mantiene la herramienta legacy como conducto a Google Ads y empieza a tomar decisiones con Sealmetrics.",
  },
  {
    q: "¿Escala para tráfico enterprise?",
    a: "Sí. El píxel maneja miles de millones de eventos al mes en un servicio Go horizontalmente escalable respaldado por ClickHouse. Entre los clientes hay grupos hoteleros europeos y otras marcas enterprise multipropiedad. Hosted en la UE por defecto.",
  },
];

const pillars = [
  {
    eyebrow: "Sin cookies",
    title: "Datos limpios",
    body: "Sin cookies y sin guardar nada en el dispositivo. El conteo first-party en servidor reduce mucho lo que borran los ad-blockers y los bloqueadores de JS.",
    metric: "40–60%",
    metricLabel: "del tráfico no acepta cookies en las herramientas que las usan, en nuestra experiencia con clientes",
  },
  {
    eyebrow: "Agnóstica de fuente",
    title: "Agnóstica de canal",
    body: "Atribución last-click computada sobre eventos crudos, no sobre conversiones reportadas por la plataforma. Google Ads, Meta, orgánico, directo, dark social — todos medidos igual, en igualdad de condiciones.",
    metric: "1 fuente",
    metricLabel: "de verdad, no siete",
  },
  {
    eyebrow: "Sin modelado",
    title: "Sin sintéticos",
    body: "Nunca inventamos datos. Sin relleno estadístico, sin \"conversiones modeladas\", sin imputación conductual. Si lo reportamos, ocurrió. Auditable hasta el ID del evento.",
    metric: "0 fantasmas",
    metricLabel: "en tu dashboard",
  },
  {
    eyebrow: "Sin sampling",
    title: "Resolución completa",
    body: "Cada evento aterriza en ClickHouse. Sin sampling Card-2, sin umbrales de \"alta cardinalidad\". Consulta la cola larga de SKUs, terms, países y microconversiones sin truncar.",
    metric: "0%",
    metricLabel: "de consultas muestreadas",
  },
  {
    eyebrow: "AI native",
    title: "Lista para agentes IA",
    body: "Servidor Model Context Protocol (MCP) nativo con 40+ tools. Claude, copilots internos y agentes IA pueden tirar de revenue, conversiones, embudos y propiedades en lenguaje natural.",
    metric: "40+ tools",
    metricLabel: "vía MCP de serie",
  },
  {
    eyebrow: "Cumplimiento",
    title: "Diseñada para el RGPD",
    body: "Sin cookies. Sin localStorage. Sin identificador persistente. Seudonimizado, no anónimo. Datos de visitantes alojados y procesados en la UE. Diseñado para cumplir el RGPD (autoevaluación, no certificación).",
    metric: "0 cookies",
    metricLabel: "nada guardado en el dispositivo",
  },
];

const comparisonRows: Array<{ feature: string; legacy: string; modern: string }> = [
  { feature: "Cookies / identificadores persistentes", legacy: "Requerido", modern: "Ninguno" },
  { feature: "Guardado en el dispositivo", legacy: "Cookies", modern: "Nada" },
  { feature: "Aceptación de cookies", legacy: "Necesaria para medir la visita (el 40–60% del tráfico no acepta cookies, en nuestra experiencia con clientes)", modern: "No depende de cookies" },
  { feature: "Sampling en queries pesadas", legacy: "Sí (Card-2 / umbrales)", modern: "No" },
  { feature: "Datos modelados / sintéticos", legacy: "Sí, % no revelado", modern: "Nunca" },
  { feature: "Modelo de atribución", legacy: "Data-driven (caja negra)", modern: "Last-click sobre eventos crudos" },
  { feature: "Detalle de conversion items", legacy: "Agregado", modern: "1 fila por ítem, denormalizado" },
  { feature: "Propiedades custom", legacy: "Claves limitadas, sampleadas", modern: "Map(String, String), sin sampling" },
  { feature: "Acceso MCP / agente IA", legacy: "No", modern: "Sí — 40+ tools" },
  { feature: "Residencia de datos", legacy: "Mayoritariamente US", modern: "UE" },
  { feature: "Modelo de pricing", legacy: "Gratis (tú eres el producto)", modern: "Transparente, con tope" },
];

const useCases = [
  {
    role: "CMO",
    headline: "Decisiones sobre la verdad, no sobre estimaciones",
    body: "Deja de redistribuir presupuesto sobre conversiones modeladas. Mira los ingresos por canal, a último clic, y cuádralos con los pedidos de tu tienda antes del cierre de trimestre.",
  },
  {
    role: "eCommerce Manager",
    headline: "Cada SKU, cada variante, consultable",
    body: "Profundiza en talla, color, bucket de precio y ratio cart-to-purchase por categoría — sin que los umbrales de sampling oculten la cola larga.",
  },
  {
    role: "Director Comercial / Direct",
    headline: "Curva de pickup directa y desplazamiento OTA",
    body: "Sigue el share de huéspedes directos vs OTA, mix de países en reservas premium y la distribución de días-a-check-in.",
  },
  {
    role: "Builder de IA",
    headline: "Despliega un analista Claude en una tarde",
    body: "Conecta el servidor MCP de Sealmetrics a Claude o a tu copilot interno y deja que responda preguntas de revenue en lenguaje natural.",
  },
];

export default function ModernAnalyticsPageEs() {
  return (
    <V5Page>
      <Breadcrumbs width={1280} items={[{ label: "Analítica Web Moderna" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Analítica Web Moderna", url: "/es/modern-analytics" },
        ])}
      />

      {/* HERO */}
      <section className="bg-paper border-b border-line-light">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-20 pb-20 md:pt-28 pb-20">
          <div className="max-w-mid">
            <span className="eyebrow mb-6 block">Analítica web moderna</span>
            <h1
              className="font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "var(--text-close)" }}
            >
              El fin de la analítica con cookies.{" "}
              <em className="italic-accent">
                Los datos limpios son el nuevo estándar.
              </em>
            </h1>
            <p className="mt-8 text-lede leading-[1.6] text-muted-light max-w-[68ch]">
              La analítica legacy depende de cookies, sampling y modelado. La analítica
              moderna mide eventos observados en servidor, atribuye revenue last-click sobre datos crudos
              y los expone a humanos y agentes IA mediante MCP. Sin cookies, sin estimaciones, sin sampling.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 flex-wrap">
              <Link
                href="/es/demo"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                Pruébalo gratis →
              </Link>
              <Link
                href="/es/audit"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white"
              >
                Auditoría gratuita de medición
              </Link>
            </div>
            <p className="font-mono text-label text-muted-light uppercase tracking-[0.12em] mt-8">
              30 días en paralelo · Hosted en UE
            </p>
          </div>
        </div>
      </section>

      <TldrBlock
        label="TL;DR"
        answer={
          <>
            La analítica web moderna mide el tráfico <strong>de forma agregada y sin cookies</strong>, nunca
            samplea, nunca modela, y expone datos limpios a nivel de evento a agentes IA mediante el{" "}
            <strong>Model Context Protocol</strong>. Sealmetrics es esa plataforma — production-grade,
            hosted en UE y lista para la era post-cookie y first-AI.
          </>
        }
        bullets={[
          <>Analítica legacy con cookies: ciega ante quien rechaza el consentimiento (en nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies), huecos modelados, hosted en US.</>,
          <>Analítica moderna: medición agregada y sin cookies, last-click sobre datos crudos, hosted en UE, lista para agentes IA.</>,
          <>Sin migración. Corre las dos durante 30 días. Decide con tus propios números.</>,
        ]}
      />

      <LogosStripEs />

      {/* SIX PILLARS */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-16">
            <span className="eyebrow mb-5 block">Qué significa moderna</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Seis propiedades que separan{" "}
              <em className="italic-accent">
                lo moderno de lo legacy.
              </em>
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Cualquier plataforma de analítica moderna debería pasar las seis. La mayoría de las legacy no pasan ninguna.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-card border border-line-light bg-paper p-7 hover:border-line-light-2 transition-colors"
              >
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {p.eyebrow}
                </span>
                <h3 className="mt-3 text-h3 font-semibold text-ink leading-[1.2]">
                  {p.title}
                </h3>
                <p className="mt-3 text-small leading-[1.6] text-muted-light">{p.body}</p>
                <div className="mt-6 pt-5 border-t border-line-light">
                  <span className="block text-title font-semibold text-ink leading-none">
                    {p.metric}
                  </span>
                  <span className="font-mono text-label uppercase tracking-[0.1em] text-muted-light mt-2 block">
                    {p.metricLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Comparativa directa</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Legacy basada en cookies vs analítica moderna.
            </h2>
          </div>
          <div className="overflow-x-auto rounded-card border border-line-light bg-paper-white">
            <table className="w-full text-left">
              <thead className="bg-paper border-b border-line-light">
                <tr>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-muted-light">
                    Propiedad
                  </th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-muted-light">
                    Legacy con cookies
                  </th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-brand">
                    Moderna (Sealmetrics)
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`${i !== comparisonRows.length - 1 ? "border-b border-line-light" : ""}`}
                  >
                    <td className="px-6 py-4 text-small text-ink font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-small text-muted-light">{row.legacy}</td>
                    <td className="px-6 py-4 text-small text-ink font-semibold">{row.modern}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AI AGENTS / MCP */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="eyebrow mb-5 block">Lista para agentes IA</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Tus datos, consultables en lenguaje natural.
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Sealmetrics incluye un servidor MCP (Model Context Protocol) nativo con 40+ tools.
              Conecta Claude, ChatGPT o tu copilot interno y deja que tire de revenue, conversiones,
              performance de landings y propiedades de producto bajo demanda.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Conecta con Claude Desktop, Claude Code o cualquier cliente compatible con MCP",
                "40+ herramientas de solo lectura: overview, canales, conversiones, embudos, landings, propiedades",
                "Combina con MCPs de Google Ads, Meta Ads o Search Console para cruzar inversión y búsquedas con los ingresos medidos",
                "Solo lectura, limitado a los sitios que puede abrir la cuenta, con límite de peticiones según el plan",
              ].map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-small leading-[1.55] text-muted-light"
                >
                  <span className="text-brand font-bold mt-0.5" aria-hidden>
                    →
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link
                href="/es/demo"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                Pruébalo gratis →
              </Link>
              <Link
                href="/docs/web-analytics-prompts/"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white"
              >
                Ver 130+ prompts →
              </Link>
            </div>
          </div>
          <div className="rounded-card border border-line-light bg-night p-8 text-white shadow-[0_24px_60px_-24px_rgba(14,14,12,0.5)]">
            <div className="font-mono text-label text-white/50 uppercase tracking-[0.12em] mb-4">
              Claude · MCP · Sealmetrics
            </div>
            <p className="font-mono text-small leading-[1.7] text-white/90">
              <span className="text-acid">{">"}</span> Dame las 10 landings con bounce rate
              {" >"} 70% y más de 500 visitas la semana pasada.
            </p>
            <div className="my-6 h-px bg-white/10" />
            <p className="text-small leading-[1.7] text-white/80">
              Consultando Sealmetrics para el sitio <code className="text-warn">acme.com</code>… 14
              landings coinciden. Top 3 por entradas perdidas:{" "}
              <code className="text-warn">/black-friday-2026</code>,{" "}
              <code className="text-warn">/promo-cyber</code>,{" "}
              <code className="text-warn">/sale-electronics</code>. Causa probable: mismatch de tráfico
              paid — 78% mobile, LCP lento. ¿Quieres que prepare propuestas de fix?
            </p>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Pensada para el equipo moderno</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Una plataforma, varios roles.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((u) => (
              <div
                key={u.role}
                className="rounded-card border border-line-light bg-paper-white p-8"
              >
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {u.role}
                </span>
                <h3 className="mt-3 text-h3 font-semibold text-ink leading-[1.25]">
                  {u.headline}
                </h3>
                <p className="mt-3 text-small leading-[1.6] text-muted-light">{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordionV3
        locale="es"
        items={faqs}
        titleEs={
          <>
            Las <em>preguntas</em> que hace primero un CMO.
          </>
        }
        ledeEs="Respuestas honestas sobre analítica moderna, agentes IA y qué cambia cuando dejas de medir con cookies."
      />

      <FinalCtaSharedV3
        locale="es"
        titleEn={
          <>
            Stop deciding on estimates.{" "}
            <em className="italic-accent">
              Start deciding on truth.
            </em>
          </>
        }
        titleEs={
          <>
            Deja de decidir con estimaciones.{" "}
            <em className="italic-accent">
              Empieza a decidir con la verdad.
            </em>
          </>
        }
        ledeEn="Install Sealmetrics alongside your current analytics. Run both for 30 days. Compare with your own CRM. If the gap isn't real, you owe us nothing."
        ledeEs="Instala Sealmetrics junto a tu analítica actual. Corre los dos 30 días. Compara con tu propio CRM. Si el gap no es real, no nos debes nada."
        primaryTextEn="Try free →"
        primaryTextEs="Pruébalo gratis →"
      />
    </V5Page>
  );
}
