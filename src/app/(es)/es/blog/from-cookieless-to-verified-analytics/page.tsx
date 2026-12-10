import type { Metadata } from "next";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import Link from "next/link";
import { getAlternates } from "@/lib/i18n/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/ui/FaqSection";
import { articleSchema, breadcrumbSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { ogImageEs } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

/** Spanish edition of /blog/from-cookieless-to-verified-analytics; sources and open gaps listed there. */

const SLUG = "from-cookieless-to-verified-analytics";
const URL = `/es/blog/${SLUG}`;
const HEADLINE = "Por qué Sealmetrics pasó de la analítica sin cookies a la analítica verificada para agentes de IA";
const DESCRIPTION =
  "Los equipos consultan su analítica con agentes de IA y necesitan cifras que puedan comprobar con sus ventas. Por qué Sealmetrics cambia de enfoque y qué sigue igual.";
const SOCIAL =
  "Medido, no modelado: por qué el enfoque pasa de analítica sin cookies a analítica verificada para agentes de IA, y por qué la privacidad es ahora la base del producto.";

export const metadata: Metadata = {
  title: "De cookieless a analítica verificada para agentes de IA",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
    type: "article",
    images: [ogImageEs(`/blog/${SLUG}/`)],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: SOCIAL,
    images: [ogImageEs(`/blog/${SLUG}/`)],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates(`/blog/${SLUG}`),
  },
};

const FAQ = [
  {
    question: "¿Qué es la analítica verificada?",
    answer:
      "Es una analítica cuyas cifras puedes comparar con lo que registra tu propio negocio, como los pedidos del backend de tu tienda o las reservas de tu sistema hotelero. En Sealmetrics, verificada significa comparable con tus propios registros. No es una certificación ni una comprobación de un tercero.",
  },
  {
    question: "¿Por qué Sealmetrics pone ahora en primer plano la analítica verificada para agentes de IA?",
    answer:
      "Cookieless describe cómo se recogen los datos, no lo que obtienes con ellos. Sealmetrics sigue midiendo sin cookies y sin guardar nada en el dispositivo. Pero la pregunta de los equipos ahora es si pueden fiarse de la cifra que un agente de IA lee en su analítica, así que Sealmetrics pone en primer plano los datos verificados para agentes de IA, y «sin cookies» sigue describiendo cómo recoge los datos.",
  },
  {
    question: "¿Sealmetrics sigue siendo privacy-first?",
    answer:
      "Sí. Sealmetrics no usa cookies ni guarda nada en el dispositivo. Los datos de los visitantes son seudonimizados, no anónimos, y se alojan y procesan en la UE. Está diseñado pensando en el RGPD, como autoevaluación y no como certificación. Lo que cambia es el papel de la privacidad: es la base del producto, no el argumento de venta.",
  },
  {
    question: "¿Qué diferencia hay entre datos medidos y datos modelados?",
    answer:
      "Los datos medidos salen de eventos que se registraron. Los modelados se estiman: por ejemplo, el modelado de comportamiento de GA4 para Consent Mode usa aprendizaje automático para estimar a los usuarios que rechazan las cookies de analítica a partir de usuarios parecidos que las aceptan. Sealmetrics no muestrea ni modela sus cifras.",
  },
  {
    question: "¿Cómo consultan los agentes de IA los datos de Sealmetrics?",
    answer:
      "Mediante un servidor MCP alojado de solo lectura, que funciona con Claude, ChatGPT, Cursor, Codex y VS Code, y mediante la API REST. El servidor alojado no puede escribir datos. Sealmetrics está además en el directorio de conectores de Claude.",
  },
  {
    question: "¿Para quién es Sealmetrics?",
    answer:
      "Sealmetrics es una plataforma de analítica web sin cookies para equipos de eCommerce y hoteles que necesitan atribuir ingresos y consultar sus datos con asistentes de IA.",
  },
];

const link =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2 = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";

export default function FromCookielessToVerifiedAnalyticsPage() {
  const dates = postDates(SLUG, "es");

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/es/blog" }, { label: "Analítica verificada" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Producto",
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/es/blog" }, { name: "Analítica verificada", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".key-takeaways", ".tldr"] })} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Producto
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">{HEADLINE}</h1>
            <PostByline {...dates} readTime="7 min de lectura" authorName="Sealmetrics" authorUrl="/es/about" locale="es" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            <Link href="/es" className={link}>Sealmetrics, analítica verificada para agentes de IA</Link>, cambió su
            enfoque en diciembre de 2026. Apostamos a que el próximo lector de tu analítica es un agente que decide con
            ella cada hora, y que un agente es tan bueno como los datos en los que confía. Por eso construimos para
            eso: datos medidos, no modelados, y que puedes comprobar con tus propias ventas. La privacidad no
            desaparece. Pasa a ser el core del producto.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Conclusiones clave</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li>Nuestra apuesta: el próximo lector de tu analítica es un agente que decide con ella, hora tras hora.</li>
              <li>Un agente que actúa con datos incorrectos se desvía más con cada decisión. Necesita datos en los que confiar: medidos, no modelados.</li>
              <li>Verificada significa que puedes comparar las cifras con tus propios registros. No es una certificación.</li>
              <li>Sealmetrics sigue siendo privacy-first: sin cookies, sin nada guardado en el dispositivo y con los datos de analítica alojados y procesados en la UE.</li>
              <li>Puedes probarlo hoy: conecta tu asistente gratis y compara su respuesta con tus propios pedidos.</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <h2 className={h2}>El próximo lector de tu analítica es un agente</h2>
            <p>
              Un equipo ya no tiene que abrir un panel para encontrar una respuesta. Puede preguntar a un asistente de
              IA qué campaña trajo más ingresos la semana pasada, dónde pierde gente el embudo o qué cambió desde el
              lunes. Y el paso siguiente a preguntar es actuar: agentes que ajustan, informan y lanzan trabajo por su
              cuenta. Apostamos a que la analítica va hacia ahí, y queremos que Sealmetrics sea el dato sobre el que se
              apoyen esos agentes. La parte de los datos ya existe: Sealmetrics tiene un{" "}
              <Link href="/docs/integrations/mcp-server" className={link}>servidor MCP de solo lectura</Link> alojado,
              que funciona con Claude, ChatGPT, Cursor, Codex y VS Code, y está en el directorio de conectores de Claude
              desde octubre de 2026. El servidor alojado no puede escribir nada.
            </p>

            <h2 className={h2}>Un agente que decide cada hora multiplica cada error</h2>
            <p>
              Una persona que lee una cifra equivocada una vez toma una decisión equivocada. Un agente que toma una
              decisión cada hora con datos incorrectos se desvía mucho al final de la semana (es un ejemplo, no una
              cifra medida). La pregunta deja de ser lo bonito que es el panel y pasa a ser si el agente puede fiarse de
              lo que lee. Por eso lo decimos en nuestra home: tus agentes serán tan buenos como los datos con los que los
              alimentes.
            </p>

            <h2 className={h2}>«Sin cookies» fue la respuesta correcta al problema anterior</h2>
            <p>
              Presentamos Sealmetrics como <Link href="/es/cookieless-analytics" className={link}>analítica sin cookies</Link>,
              y lo sigue siendo: sin cookies y sin guardar nada en el dispositivo del visitante. Pero la etiqueta describe
              cómo se recogen los datos, no en qué puedes confiar. Las herramientas que se llaman «sin cookies» pueden
              comportarse de forma muy distinta cuando un visitante rechaza el seguimiento: unas dejan de contarlo y otras
              lo estiman. La etiqueta no te dice cuál de las dos, y un agente tampoco lo sabe.
            </p>

            <h2 className={h2}>Datos verificados frente a datos modelados</h2>
            <p>
              <strong>Qué significa verificada.</strong> Las cifras se pueden comparar con lo que registró el backend de
              tu tienda o de tu hotel. Verificada no es una auditoría de un tercero ni una certificación. La comparación
              la haces tú, y ese es el punto: puedes comprobar sus cifras con lo que registra tu tienda.
            </p>
            <p>
              <strong>Un caso, con sus límites.</strong> En Incapto, una tienda Shopify, Sealmetrics y GA4 midieron en
              paralelo durante 48 días (del 14 de junio al 31 de julio de 2026). Sealmetrics registró el 96,53 % de los
              ingresos y el 95,71 % de los pedidos del canal Online Store de Shopify, y en esos mismos 48 días GA4 no
              registró el 29 % de las visitas que midió Sealmetrics. Es una tienda y un periodo, no una media del
              mercado. Las cifras completas están en el{" "}
              <Link href="/es/case-studies/incapto" className={link}>caso de Incapto</Link>.
            </p>
            <p>
              <strong>Qué significa modelado.</strong> Tomemos GA4 con Consent Mode. Según la propia página de ayuda de
              Google (consultada el 9 de diciembre de 2026), el modelado de comportamiento usa aprendizaje automático
              para modelar a los usuarios que rechazan las cookies de analítica a partir de usuarios parecidos que las
              aceptan, y se aplica a usuarios, sesiones y usuarios nuevos. Es un método legítimo. También es una
              estimación, y no decimos que todas las herramientas funcionen así. Sealmetrics no muestrea ni modela: las
              cifras son medidas, no modeladas. Para la comparación, mira{" "}
              <Link href="/es/vs-ga4" className={link}>cómo se compara Sealmetrics con GA4</Link> y las{" "}
              <Link href="/es/alternatives/google-analytics" className={link}>alternativas a Google Analytics</Link>.
            </p>

            <h2 className={h2}>Qué cambió y por qué</h2>
            <p>
              El cambio es de enfoque, no de funciones: la API y el MCP ya existían, y lo nuevo es que ponemos a los
              agentes en el centro. Algunos de nuestros clientes usan mucho la API y el MCP, no solo para su propio uso,
              sino también para crear automatizaciones con sus agentes de marketing. Los agentes necesitan datos en los
              que confiar. Queremos ser punta de lanza en la analítica verificada para agentes de IA. Hoy eso significa
              una API REST, un servidor MCP de solo lectura, exportación a BigQuery en todos los planes (pagas a Google el
              almacenamiento y las consultas) y 9 informes.
            </p>

            <h2 className={h2}>La privacidad ya no es nuestro motor. Es nuestro core.</h2>
            <blockquote className="border-l-2 border-warm-200 pl-5 font-serif italic text-text-secondary">
              «Nunca dejaremos de ser privacy-first. Siempre lo seremos. Pero privacy ya no es nuestro motor, es nuestro
              core.»
              <footer className="mt-2 text-[0.9rem] not-italic text-text-tertiary">Rafa Jiménez, fundador</footer>
            </blockquote>
            <p>
              No dejamos atrás la privacidad. La pasamos del argumento de venta a la base del producto. Sealmetrics no
              pone cookies ni guarda nada en el dispositivo. Donde la medición de audiencia no exige consentimiento, se
              cuentan también las visitas que rechazan el banner; que eso se aplique a ti depende de tu autoridad y de lo
              que midas, y la página sobre{" "}
              <Link href="/es/gdpr-analytics" className={link}>cómo abordamos el RGPD</Link> lo explica. Los datos de
              analítica son seudonimizados, no anónimos, y se alojan y procesan en la UE. Sealmetrics está diseñado
              pensando en el RGPD. Es una autoevaluación, no una certificación, y esto no es asesoramiento jurídico.
            </p>

            <h2 className={h2}>Pruébalo con tus propios pedidos</h2>
            <p>No nos creas a nosotros. Haz la comprobación tú, con tu tienda:</p>
            <ol className="space-y-2 list-decimal pl-6">
              <li>
                <a href="https://my.sealmetrics.com/register" className={link}>Abre una cuenta gratis</a>. El primer
                millón de eventos humanos es gratis, en total y sin tarjeta.
              </li>
              <li>Conecta Claude, ChatGPT o tu propio agente mediante el servidor MCP de solo lectura.</li>
              <li>Pídele los ingresos de la semana pasada por campaña y compara la respuesta con lo que registró tu tienda.</li>
            </ol>
            <p>
              Si las cifras cuadran, tus agentes tienen datos sobre los que apoyarse, y puedes repetir la comprobación
              cuando quieras. Si no cuadran, lo sabrás antes de que un agente haya decidido nada con ellos.
            </p>

            <h2 className={h2}>Lo que no cambia</h2>
            <ul className={dashList}>
              <li>La atribución es last-click por sesión.</li>
              <li>
                Sealmetrics no tiene ROAS propio y no importa costes. Si quieres el ROAS, divides los ingresos que
                muestra Sealmetrics entre el gasto de tu plataforma de anuncios.
              </li>
              <li>No hay datos a nivel de usuario.</li>
              <li>
                Los mismos <Link href="/es/pricing" className={link}>precios</Link> y el mismo plan Agentic gratis: 1
                millón de eventos humanos en total, sin tarjeta.
              </li>
              <li>Sealmetrics sigue siendo analítica web sin cookies para eCommerce y hoteles.</li>
              <li>El público sigue siendo eCommerce y hoteles.</li>
            </ul>
          </div>

          <CommercialModule
            locale="es"
            hook="Antes de que un agente decida nada con tus datos, comprueba los datos. Abre una cuenta gratis, conecta tu asistente y compara sus respuestas con tus propios pedidos. El primer millón de eventos humanos es gratis, en total y sin tarjeta."
            primaryHref="https://my.sealmetrics.com/register"
            primaryLabel="Abrir mi cuenta gratis"
          />

          <section className="mt-16 pt-10 border-t border-warm-100">
            <h2 className="text-[0.75rem] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-5">
              Lecturas relacionadas
            </h2>
            <div className="space-y-4">
              <div>
                <Link href="/es/blog/consent-mode-measured-vs-modelled" className={`text-[0.95rem] ${link}`}>
                  Consent Mode: qué mide GA4 y qué modela
                </Link>
              </div>
              <div>
                <Link href="/es/blog/last-click-vs-modelled-attribution" className={`text-[0.95rem] ${link}`}>
                  Último clic frente a atribución modelada: en qué acierta cada una
                </Link>
              </div>
            </div>
          </section>

          <FaqSection items={FAQ} locale="es" heading="Preguntas sobre la analítica verificada" />
        </div>
      </article>
    </V5Page>
  );
}
