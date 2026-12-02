import type { Metadata } from "next";
import { ComparisonByline } from "@/components/sections/v3/ComparisonByline";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import {
  articleSchema,
  breadcrumbSchema,
  speakableWebPageSchema,
} from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const PILLAR_DATE_PUBLISHED = "2026-05-29";
const PILLAR_DATE_MODIFIED = "2026-09-21";

export const metadata: Metadata = {
  title: "Analítica sin cookies, explicada — Sealmetrics",
  description:
    "Analítica sin cookies con recolección first-party server-side: mide el tráfico sin depender del consentimiento. Nada en el dispositivo, sin muestreo.",
  openGraph: {
    title: "Analítica sin cookies, explicada",
    description:
      "Qué es, por qué fallan las cookies en 2026, qué se mide y dónde encaja en tu stack.",
    type: "article",
    images: [ogImage("/es/cookieless-analytics/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/cookieless-analytics/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Analítica sin cookies, explicada",
    description: "Qué es, por qué fallan las cookies en 2026, qué se mide y dónde encaja en tu stack.",
    images: [ogImage("/es/cookieless-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/cookieless-analytics/",
    languages: getAlternatesEs("/cookieless-analytics"),
  },
};

const faqs = [
  {
    q: "¿La analítica sin cookies es legal bajo RGPD?",
    a: "Puede serlo, y la vía es arquitectónica, no contractual. Cuando no se conserva nada que identifique a nadie ni identificadores persistentes, nada se guarda en el dispositivo y la medición solo sirve para las estadísticas de audiencia de la propia web, las obligaciones del RGPD se reducen a un identificador de sesión seudonimizado con base jurídica, y el uso encaja en la exención de medición de audiencia de la regla de almacenamiento y acceso de ePrivacy. Que una implantación concreta quede exenta de consentimiento depende aun así de su configuración y de los criterios de cada autoridad: la CNIL, la DSK alemana y el ICO británico publican los suyos, y no son idénticos. Sealmetrics incluye DPA, procesamiento exclusivo en la UE (Dublín) y un paquete TPSR para revisión legal.",
  },
  {
    q: "¿Qué precisión tiene comparada con GA4?",
    a: "Captura más, no lo mismo. Las herramientas basadas en cookies pierden datos tres veces en Europa: en nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies, los ad-blockers eliminan el script en una proporción de visitantes que depende de la audiencia, y Safari/Firefox limitan las cookies first-party a 7 días. La recolección sin cookies evita las pérdidas por consentimiento y por expiración de cookies, y servida desde tu propio subdominio queda mucho menos expuesta a los ad-blockers. Casos medidos: Dreamplace Hotels ve aproximadamente un 30% más de tráfico que Google Analytics y atribuye un 15–20% más de ventas contra su CRM; en la tienda Shopify de Incapto, GA4 no registró el 29% de las visitas y Sealmetrics registró el 96% de los pedidos reales.",
  },
  {
    q: "¿Puedo correrla junto a Google Analytics 4?",
    a: "Sí — lo recomendamos para los primeros 30 días. La mayoría de equipos mantienen GA4 para el import de conversiones de Google Ads y el legacy de BigQuery, y usan Sealmetrics como fuente de verdad para decisiones a nivel directivo. No hay migración. Un tag, corren en paralelo.",
  },
  {
    q: "¿Qué NO puede hacer la analítica sin cookies?",
    a: "No puede identificar a un visitante recurrente. No puede seguir a una persona individual entre páginas o sesiones. No construye perfiles de comportamiento por usuario. Si tu caso de uso requiere identificación a nivel de usuario (product analytics autenticado, triggers de CRM basados en navegación individual), necesitas otra categoría de herramienta — probablemente Mixpanel, Amplitude o un CDP. Sealmetrics cuenta eventos de forma agregada y atribuye conversiones al canal que las generó, en agregado.",
  },
  {
    q: "¿Y el Consent Mode v2 de Google?",
    a: "Consent Mode es una capa de modelado: cuando los visitantes rechazan cookies, Google estima los datos que faltan estadísticamente. Sigue siendo basado en cookies. Parte de lo que ves en GA4 con Consent Mode es un modelo del tráfico que no puedes medir. La analítica sin cookies es una capa de medición — los visitantes se cuentan acepten o no el banner, sin modelo. Responden preguntas distintas.",
  },
  {
    q: "¿Cuánto tarda la implementación?",
    a: "De 5 a 30 minutos para instalar el pixel first-party de 846 bytes, según la plataforma — cualquier CMS, SPA o setup headless. Primeros datos en la primera hora. Calibración completa en una semana. Side-by-side con GA4 desde el día uno — sin rip-and-replace.",
  },
];

export default function CookielessAnalyticsPillarEs() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Analítica sin cookies" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Analítica sin cookies", url: "/es/cookieless-analytics" },
        ])}
      />
      <JsonLd
        data={speakableWebPageSchema({
          url: "/es/cookieless-analytics",
          name: "Analítica sin cookies — qué es y qué captura",
        })}
      />
      <JsonLd
        data={articleSchema({
          headline:
            "Analítica sin cookies, explicada — qué es, qué captura y qué no",
          description:
            "Guía definitiva de la analítica web sin cookies: arquitectura, precisión, base RGPD, y dónde encaja en un stack eCommerce.",
          datePublished: PILLAR_DATE_PUBLISHED,
          dateModified: PILLAR_DATE_MODIFIED,
          url: "/es/cookieless-analytics",
          category: "Analytics",
          author: {
            name: "Rafa Jiménez",
            url: "/es/authors/rafa-jimenez",
            jobTitle: "Founder, Sealmetrics",
          },
        })}
      />

      <section className="relative overflow-hidden bg-v5-paper pt-28 md:pt-32 pb-12">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>
            Pillar — Analítica sin cookies
          </span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Analítica sin cookies.{" "}
            <em className="italic-accent">
              Datos completos, por arquitectura.
            </em>
          </h1>
          <ComparisonByline dateModified={PILLAR_DATE_MODIFIED} locale="es" />
          <p className="text-v5-muted-light mt-8 mx-auto max-w-[64ch] leading-[1.55]" style={{ fontSize: "clamp(17px, 1.4vw, 20px)" }}>
            En 2026, la analítica basada en cookies pierde una parte grande y
            desigual del tráfico europeo: en la tienda Shopify de Incapto,
            medida durante 48 días, GA4 no registró el 29% de las visitas, y el
            tamaño del hueco es distinto en cada web. Esta es una guía sobre
            la alternativa — qué es la analítica sin cookies, qué cuenta,
            qué deliberadamente no, y dónde encaja junto al resto de tu stack.
          </p>
        </div>
      </section>

      <TldrBlock
        answer={
          <>
            La analítica sin cookies es analítica web que captura
            páginas vistas, eventos y conversiones{" "}
            <strong>de forma agregada, en el lado servidor</strong>, opcionalmente
            desde un subdominio de tu propio dominio — sin cookies y sin
            identificadores persistentes. No pierde visitas
            por el rechazo del consentimiento porque no hay cookie que el
            navegador expire ni que el visitante rechace, y servida first-party
            reduce la pérdida por ad-blockers. El trade-off es honesto:
            mides canales y conversiones en agregado, no a personas
            individuales entre sesiones. Para un negocio eCommerce o
            media que toma decisiones de inversión sobre mix de tráfico,
            ese trade-off suele ser el correcto.
          </>
        }
        bullets={[
          <><strong>No pierde visitas</strong> por el rechazo del consentimiento — sin caída por ad-blocker, sin expiración de cookies a 7 días.</>,
          <><strong>Diseñada para el RGPD desde la arquitectura</strong> (autoevaluación) — sin cookies, sin datos que identifiquen a nadie, sin identificadores entre sesiones. Procesamiento sólo en la UE.</>,
          <><strong>Atribución de ingresos last-click</strong> a nivel de canal y campaña, sobre quienes aceptan y rechazan el banner por igual.</>,
          <><strong>Lo que no hace</strong> — identificar visitantes recurrentes, seguir individuos entre sesiones o construir perfiles por usuario. Si lo necesitas, usa un CDP.</>,
        ]}
      />

      <section className="py-20 bg-v5-paper-white border-t border-v5-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section">Por qué la analítica basada en cookies falla en 2026</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-v5-muted-light">
            La cookie se diseñó en 1994 para continuidad de sesión —
            mantenerte logueado, guardar un carrito. Su uso para analítica
            fue una adaptación posterior que dependía de condiciones que
            ya no existen. Tres cambios estructurales han hecho de la
            cookie una primitiva de medición poco fiable en Europa, y se
            componen:
          </p>

          <div className="mt-10 space-y-8">
            <div>
              <h3 className="text-[18px] font-semibold text-v5-ink mb-2">1. Rechazo de consentimiento — del 40 al 60% del tráfico, en nuestra experiencia</h3>
              <p className="text-[16px] leading-[1.7] text-v5-muted-light">
                Desde que la guía CNIL/ICO de 2019 se endureció, se
                requiere un banner de consentimiento antes de instalar
                cualquier cookie no esencial. En nuestra experiencia con
                clientes, entre el 40% y el 60% del tráfico no acepta cookies,
                y de quienes las aceptan, el 40% no lo hace en la primera
                página vista. Esos visitantes siguen en tu sitio,
                comprando, marchándose — pero invisibles para tu analítica.
              </p>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-v5-ink mb-2">2. Ad-blockers — una proporción que depende de la audiencia</h3>
              <p className="text-[16px] leading-[1.7] text-v5-muted-light">
                uBlock, AdBlock Plus y el navegador Brave incorporan
                listas de reglas que eliminan scripts de analítica
                third-party antes de que ejecuten. El visitante nunca
                aparece en tu propiedad de GA4 — no hay consentimiento
                que rechazar porque no hay petición. Esta pérdida es
                silenciosa. No se ve como un opt-in fallido; se ve
                como sesiones que faltan.
              </p>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-v5-ink mb-2">3. Safari ITP y Firefox ETP — límite de 7 días en cookies first-party</h3>
              <p className="text-[16px] leading-[1.7] text-v5-muted-light">
                Incluso cuando el visitante consiente, la Intelligent
                Tracking Prevention de Safari limita las cookies
                first-party de analítica a 7 días. Firefox hace lo mismo.
                Un usuario que navega el martes y convierte el jueves de
                la semana siguiente aparece como visitante nuevo. Las
                ventanas de atribución colapsan. La identificación de
                visitantes recurrentes deja de funcionar a escala.
              </p>
            </div>
          </div>

          <p className="mt-10 text-[17px] leading-[1.75] text-v5-muted-light">
            Suma esas pérdidas y{" "}
            <Link href="/es/blog/why-ga4-misses-traffic" className="text-brand underline decoration-1 underline-offset-2">
              GA4 no ve parte de tu tráfico
            </Link>
            : se rechaza, se bloquea o expira antes de empezar la medición.
            Cuánto depende de la tienda y del canal, así que hay que medirlo,
            no suponerlo. La respuesta de Google — Consent Mode
            v2 — es modelar estadísticamente los datos que faltan. Es
            una estimación útil para algunas preguntas. No es una medición.
          </p>
        </div>
      </section>

      <section className="py-20 bg-v5-paper-white border-t border-v5-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section">Cómo funciona la analítica sin cookies</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-v5-muted-light">
            La arquitectura elimina la cookie como primitiva de tracking
            y la reemplaza por conteo agregado de eventos first-party.
            Tres capas, un pipeline:
          </p>

          <ol className="mt-10 space-y-6 list-none pl-0">
            <li className="pl-12 relative">
              <span className="absolute left-0 top-0 font-v5-mono text-[13px] font-semibold text-brand">01</span>
              <h3 className="text-[18px] font-semibold text-v5-ink mb-2">Pixel first-party en tu propio subdominio</h3>
              <p className="text-[16px] leading-[1.7] text-v5-muted-light">
                Un tag JavaScript pequeño (846 bytes en nuestro caso)
                envía cada pageview a{" "}
                <code className="font-v5-mono text-[14px] bg-v5-line-light px-1.5 py-0.5 rounded-v5-sm">pixel.tudominio.com</code>
                {" "}— un subdominio de tu propio dominio, no un host third-party,
                una vez configurado el tracking first-party (la instalación
                por defecto carga desde t.sealmetrics.com). Como la petición
                sale desde el origen first-party, las listas de ad-block
                tienen muchas menos probabilidades de reconocerla. Como no
                se instala ni se lee cookie, no hay nada en el dispositivo
                que un gate de consentimiento tenga que proteger.
              </p>
            </li>

            <li className="pl-12 relative">
              <span className="absolute left-0 top-0 font-v5-mono text-[13px] font-semibold text-brand">02</span>
              <h3 className="text-[18px] font-semibold text-v5-ink mb-2">Conteo agregado de eventos en el servidor</h3>
              <p className="text-[16px] leading-[1.7] text-v5-muted-light">
                El endpoint del pixel corre en Dublín y cuenta eventos
                a nivel de canal, campaña y landing page. No se crea
                identificador persistente de usuario. No se almacena fingerprint de
                IP + User-Agent. El sistema sabe que llegaron 142
                pageviews desde Google CPC en una landing específica;
                no sabe que el visitante A y el visitante B eran la
                misma persona.
              </p>
            </li>

            <li className="pl-12 relative">
              <span className="absolute left-0 top-0 font-v5-mono text-[13px] font-semibold text-brand">03</span>
              <h3 className="text-[18px] font-semibold text-v5-ink mb-2">Atribución last-click y reporting agregado</h3>
              <p className="text-[16px] leading-[1.7] text-v5-muted-light">
                Cada evento de conversión se atribuye a la fuente de la
                sesión en la que ocurrió — last-click con ámbito de sesión,
                sin ventana de atribución entre sesiones. Los
                agregados fluyen a dashboards, a BigQuery, y a un MCP
                server para agentes de IA. El output es rendimiento de
                canal: qué fuentes generaron ingresos esta semana, y
                cuánto.
              </p>
            </li>
          </ol>

          <p className="mt-10 text-[17px] leading-[1.75] text-v5-muted-light">
            La arquitectura completa — pixel, pipeline, capa de reporting
            — está documentada en{" "}
            <Link href="/es/how-it-works" className="text-brand underline decoration-1 underline-offset-2">
              Cómo funciona
            </Link>
            . La entrada de glosario técnica vive en{" "}
            <Link href="/es/glossary/cookieless-analytics" className="text-brand underline decoration-1 underline-offset-2">
              analítica sin cookies
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-20 bg-v5-paper-white border-t border-v5-line-light">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          <h2 className="h-section text-center">Qué mides — y qué no</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-v5-muted-light text-center max-w-[64ch] mx-auto">
            La honestidad importa. Quien te diga que la analítica sin
            cookies hace todo lo que hacía la basada en cookies está
            vendiendo, no informando.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div className="border border-v5-line-light rounded-v5-lg p-7 bg-v5-paper-white">
              <h3 className="font-v5-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-4">Lo que captura</h3>
              <ul className="space-y-3 text-[15px] leading-[1.7] text-v5-ink list-none pl-0">
                {[
                  "Pageviews, sesiones y eventos de conversión, sin pérdida por consentimiento.",
                  "Canal, campaña, source y medium para cada evento.",
                  "Atribución last-click de ingresos a nivel de canal.",
                  "Conteos de pasos de embudo — cuántos visitantes llegaron al paso 1, paso 2, paso 3.",
                  "Rendimiento por landing, distribución geográfica (a nivel país), tipo de dispositivo.",
                  "Eventos de conversión de Shopify, WooCommerce, Magento, PrestaShop y checkouts custom vía dataLayer.",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="text-brand" aria-hidden>—</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-v5-line-light rounded-v5-lg p-7 bg-v5-paper-white">
              <h3 className="font-v5-mono text-[11px] font-semibold uppercase tracking-[0.14em] mb-4" style={{ color: "var(--color-v5-negative-light)" }}>Lo que no</h3>
              <ul className="space-y-3 text-[15px] leading-[1.7] text-v5-ink list-none pl-0">
                {[
                  "Identificar visitantes recurrentes entre sesiones.",
                  "Construir perfiles de comportamiento por usuario.",
                  "Reconstruir la ruta de un individuo por tu sitio.",
                  "Disparar acciones de CRM por usuario basadas en historial de navegación.",
                  "Reemplazar a un CDP para product analytics autenticado.",
                  "Generar audiencias de retargeting individuales (usa los pixels de Google/Meta para eso, en paralelo).",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span style={{ color: "var(--color-v5-negative-light)" }} aria-hidden>—</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-12 text-[17px] leading-[1.75] text-v5-muted-light max-w-[64ch] mx-auto text-center">
            Para un CMO defendiendo gasto de medios, un CFO conciliando
            ingresos por canal con la P&amp;L, o un eCommerce manager
            cuyas decisiones viven o mueren por el mix de tráfico, la
            columna izquierda es la respuesta. Para product analytics
            sobre una app autenticada, la columna derecha es la
            herramienta equivocada — combina con Mixpanel o Amplitude.
          </p>
        </div>
      </section>

      <section className="py-20 bg-v5-paper-white border-t border-v5-line-light">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <h2 className="h-section text-center">Lectura relacionada</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-v5-muted-light text-center max-w-[60ch] mx-auto">
            La arquitectura es la misma. La interpretación según tu
            modelo cambia.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
            <Link
              href="/es/blog/cookieless-analytics-explained"
              className="group block border border-v5-line-light rounded-v5-lg p-7 bg-v5-paper-white no-underline transition-all hover:border-v5-line-light-2 hover:-translate-y-0.5"
            >
              <span className="font-v5-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Explicación</span>
              <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-v5-ink leading-[1.25] group-hover:text-v5-acid-ink transition-colors">
                Analítica sin cookies, explicada
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-v5-muted-light">
                Cómo funciona la analítica web sin cookies, sin consentimiento y sin tracking por usuario.
              </p>
              <span className="inline-flex items-center gap-1.5 mt-5 font-v5-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-brand">Leer →</span>
            </Link>

            <Link
              href="/es/consentless-analytics"
              className="group block border border-v5-line-light rounded-v5-lg p-7 bg-v5-paper-white no-underline transition-all hover:border-v5-line-light-2 hover:-translate-y-0.5"
            >
              <span className="font-v5-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Pillar legal</span>
              <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-v5-ink leading-[1.25] group-hover:text-v5-acid-ink transition-colors">
                Analítica sin consentimiento
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-v5-muted-light">
                La ruta arquitectónica a la legalidad bajo RGPD y ePrivacy. Guía de autoridades por país.
              </p>
              <span className="inline-flex items-center gap-1.5 mt-5 font-v5-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-brand">Leer pillar →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-v5-paper-white border-t border-v5-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section text-center">Preguntas frecuentes</h2>
          <dl className="mt-12 divide-y divide-v5-line-light border-y border-v5-line-light">
            {faqs.map((f) => (
              <div key={f.q} className="py-7">
                <dt className="text-[17px] font-semibold text-v5-ink mb-3">{f.q}</dt>
                <dd data-speakable className="faq-answer text-[15.5px] leading-[1.7] text-v5-muted-light max-w-[68ch]">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="es"
        titleEn={<>See your <em className="italic-accent">complete data</em> in 30 minutes.</>}
        titleEs={<>Ve tus <em className="italic-accent">datos completos</em> en 30 minutos.</>}
        ledeEn="Book a walkthrough with the founder. We run the gap calculator on your real traffic."
        ledeEs="Reserva 30 min con el founder. Pasamos tu tráfico real por la calculadora y te enseñamos lo que GA4 no ve este mes."
      />
    </V5Page>
  );
}
