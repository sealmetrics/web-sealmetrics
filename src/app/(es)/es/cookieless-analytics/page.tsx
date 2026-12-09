import type { Metadata } from "next";
import Link from "next/link";
import { ComparisonByline } from "@/components/sections/v3/ComparisonByline";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { FaqSection } from "@/components/ui/FaqSection";
import { categoryPageSchemas } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import {
  V5Page,
  Section,
  Container,
  Eyebrow,
  H1,
  H2,
  H3,
  Lede,
  Button,
  Actions,
  Card,
} from "@/components/v5";

const PILLAR_DATE_PUBLISHED = "2026-05-29";
// Reescrita completa como página comercial de categoría (brief 04, 7 dic 2026):
// es una revisión real del contenido, así que la fecha visible y la del schema
// se mueven con ella.
const PILLAR_DATE_MODIFIED = "2026-12-07";

const TITLE = "Plataforma de analítica sin cookies: eCommerce y hoteles";
const DESCRIPTION =
  "Analítica web sin cookies para equipos de eCommerce y hoteles: ingresos por canal a último clic, nada guardado en el dispositivo, datos en la UE. Empieza gratis.";
const H1_TEXT = "Analítica web sin cookies que atribuye ingresos";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: H1_TEXT,
    description: DESCRIPTION,
    type: "website",
    images: [ogImage("/es/cookieless-analytics/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/cookieless-analytics/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: H1_TEXT,
    description: DESCRIPTION,
    images: [ogImage("/es/cookieless-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/cookieless-analytics/",
    languages: getAlternatesEs("/cookieless-analytics"),
  },
};

const FAQ = [
  {
    question: "¿La analítica sin cookies cumple el RGPD?",
    answer:
      "No por sí sola. Quitar las cookies resuelve lo que se guarda en el dispositivo, pero el RGPD sigue aplicándose a los datos seudonimizados, y los datos de sesión de Sealmetrics lo son: seudonimizados, no anónimos. Sealmetrics está diseñada pensando en el RGPD (autoevaluada, no certificada): no guarda ningún identificador persistente, aloja y procesa los datos de visitantes en la UE e incluye el DPA en todos los planes. El cumplimiento depende de tu configuración, tus finalidades y tu autoridad de control.",
  },
  {
    question: "¿Cómo funciona el tracking sin cookies?",
    answer:
      "Un script pequeño envía cada página vista y cada conversión al servidor de analítica sin escribir nada en el navegador. Para agrupar las páginas en sesiones, el tracker de Sealmetrics, de 2,2 KB, lee algunas propiedades estándar del navegador (pantalla, idiomas, zona horaria y capacidades del dispositivo) y calcula un hash. No se guarda ningún identificador persistente: el hash del dispositivo que calcula el navegador se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye, así que no se pueden enlazar visitas de días distintos. En las tiendas Shopify, el valor de sesión también se asocia al carrito para atribuir el pedido.",
  },
  {
    question: "¿Puede GA4 funcionar sin cookies?",
    answer:
      "En parte. Con Consent Mode v2 en modo avanzado, las etiquetas de Google envían pings sin cookies cuando se deniega el consentimiento, y GA4 modela usuarios y sesiones para esos visitantes cuando la propiedad supera los umbrales de Google. En modo básico, un rechazo no envía nada. En los dos casos, el hueco se rellena con una estimación, no con una medición.",
  },
  {
    question: "¿Es precisa la analítica sin cookies?",
    answer:
      "Es medida, no modelada: Sealmetrics cuenta las sesiones y conversiones que recibe, sin muestreo. Pero no tiene cobertura total: los bloqueadores de anuncios, el JavaScript desactivado y el filtrado de bots quitan tráfico, y el resultado depende de la implantación. Compárala con tus pedidos o reservas. En la tienda Shopify de Incapto, con las dos herramientas en paralelo durante 48 días, GA4 no registró el 29% de las visitas.",
  },
  {
    question: "¿La analítica sin cookies necesita banner de consentimiento?",
    answer:
      "Depende. Si hace falta consentimiento depende de tu autoridad de control y de lo que midas: la medición de audiencia y la atribución de ingresos se evalúan por separado, cada autoridad pone sus condiciones y en Alemania la cuestión no está resuelta. El resto de etiquetas de la página, como GA4, los píxeles publicitarios o un chat de terceros, siguen necesitando su propio consentimiento.",
  },
  {
    question: "¿Cuánto cuesta una plataforma de analítica sin cookies?",
    answer:
      "Depende de lo que atribuya y de lo que puedas sacar de la herramienta. Sealmetrics atribuye ingresos por canal y campaña, con datos de eCommerce a nivel de producto, y se puede empezar gratis hasta 1 millón de eventos humanos en total, sin tarjeta. Growth cuesta 499 € al mes en pago anual o 599 € en mensual, Scale 899 € o 1.079 €, y Enterprise va a medida. Los precios no incluyen IVA, y todos los planes incluyen usuarios y sitios ilimitados, la API, el servidor MCP, la exportación a BigQuery y el DPA.",
  },
];

const link = "text-acid-ink underline decoration-1 underline-offset-2";
const linkDark = "text-acid underline decoration-1 underline-offset-2";
const body = "mt-5 text-[17px] leading-[1.7] text-muted-light max-w-[72ch]";
const bodyDark = "mt-4 text-[16px] leading-[1.7] text-muted-dark max-w-[72ch]";

const MEASURE_ROWS: [string, string, string][] = [
  [
    "Tráfico",
    "Entradas (sesiones), páginas vistas, tasa de rebote y de interacción, páginas por sesión",
    "Usuarios únicos, visitantes recurrentes, duración de la sesión",
  ],
  [
    "Fuentes",
    "Canal, fuente, medio, campaña, término, contenido y referente, cada uno con sus ingresos",
    "Recorridos entre dispositivos",
  ],
  [
    "Ingresos",
    "Conversiones con su importe, ingresos, ticket medio e ingresos por entrada, atribuidos al último clic de la sesión",
    "Atribución multitoque o basada en datos entre sesiones",
  ],
  [
    "Embudos",
    "Un embudo de eCommerce fijo de cinco pasos en el panel; embudos propios de 2 a 10 pasos por API",
    "Recorridos individuales por la web, grabación de sesiones, cohortes",
  ],
  [
    "Frescura",
    "Los datos son en tiempo real, en minutos desde el hit. La marca Last hit del Overview muestra la hora del último hit recibido y se actualiza en torno a un minuto después de una visita registrada",
    "Recuento de visitantes activos",
  ],
  [
    "Inversión publicitaria",
    "Ingresos por campaña y creatividad, listos para dividirlos por el gasto que te dan las plataformas",
    "Importación de costes o un informe de ROAS propio",
  ],
];

const GA4_ROWS: [string, string, string][] = [
  [
    "Un visitante rechaza las cookies",
    "Modo básico: no se envía nada. Modo avanzado: pings sin cookies que se modelan como usuarios y sesiones por encima de los umbrales de Google",
    "No interviene ninguna cookie; las sesiones que recibe se registran, no se modelan",
  ],
  [
    "Qué se guarda en el dispositivo",
    "Cookies propias, una vez aceptado el consentimiento",
    "Nada: ni cookies, ni localStorage, ni sessionStorage, ni IndexedDB",
  ],
  [
    "Atribución",
    "Basada en datos o último clic, sobre datos observados más modelados",
    "Último clic dentro de la sesión, solo sobre datos medidos",
  ],
  [
    "Conservación del dato detallado",
    "Datos por evento para exploraciones y embudos: 2 o 14 meses en propiedades estándar",
    "Agregados diarios y conversiones: 24 meses en todos los planes",
  ],
];

export default function CookielessAnalyticsCategoryEs() {
  const schemas = categoryPageSchemas({
    url: "/es/cookieless-analytics",
    name: TITLE,
    description: DESCRIPTION,
    datePublished: PILLAR_DATE_PUBLISHED,
    dateModified: PILLAR_DATE_MODIFIED,
    breadcrumbName: "Analítica sin cookies",
    author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Fundador, Sealmetrics" },
    software: {
      description:
        "Sealmetrics es una plataforma de analítica web sin cookies para equipos de eCommerce y hoteles que necesitan atribuir ingresos y consultar sus datos con asistentes de IA.",
      featureList: [
        "Medición sin cookies: nada guardado en el dispositivo",
        "Sin identificador persistente guardado (se vuelve a cifrar cada día)",
        "Atribución de ingresos a último clic por canal, campaña y creatividad",
        "Diseñada pensando en el RGPD (autoevaluada, no certificada)",
        "Datos de visitantes alojados y procesados en la UE",
        "API REST, exportación a BigQuery y servidor MCP de solo lectura",
      ],
    },
    faq: FAQ,
  });

  return (
    <V5Page>
      {schemas.map((s) => (
        <JsonLd key={String(s["@id"])} data={s} />
      ))}

      {/* HERO */}
      <Section ground="paper" className="pt-0 sm:pt-0 pb-4 sm:pb-6">
        <Breadcrumbs items={[{ label: "Analítica sin cookies" }]} locale="es" />
        <Container className="pt-10 text-center">
          <Eyebrow>Plataforma de analítica sin cookies</Eyebrow>
          <H1 className="mx-auto max-w-[18ch]">{H1_TEXT}</H1>
          <ComparisonByline dateModified={PILLAR_DATE_MODIFIED} locale="es" />
          <Lede className="mx-auto">
            Lo que ve una herramienta con cookies lo decide tu banner, y cuánto
            lo recuerda lo decide Safari. Sealmetrics mide tráfico, conversiones
            e ingresos sin cookies ni nada guardado en el dispositivo, y asigna
            cada venta al canal y la campaña que la trajeron.
          </Lede>
        </Container>
        <div className="mt-14">
          <TldrBlock
            label="Respuesta rápida"
            answer={
              <>
                La analítica sin cookies mide visitas, conversiones e ingresos
                sin instalar cookies ni guardar nada en el dispositivo del
                visitante. Sealmetrics es una plataforma de analítica web sin
                cookies para equipos de eCommerce y hoteles que necesitan
                atribuir ingresos y consultar sus datos con asistentes de IA.
                Los informes son agregados y la atribución es a último clic
                dentro de la sesión.
              </>
            }
            bullets={[
              <>
                <strong>Sin cookies, nada guardado en el dispositivo</strong> y
                sin identificador persistente guardado (se vuelve a cifrar cada
                día).
              </>,
              <>
                <strong>Ingresos por canal, campaña y creatividad</strong>, a
                último clic dentro de la sesión, sin muestreo y conservados 24
                meses.
              </>,
              <>
                <strong>Diseñada pensando en el RGPD</strong> (autoevaluada, no
                certificada). Datos seudonimizados, no anónimos, alojados y
                procesados en la UE.
              </>,
              <>
                <strong>No sirve para</strong> visitantes recurrentes,
                atribución multitoque ni recorridos entre dispositivos.
              </>,
            ]}
          />
        </div>
      </Section>

      {/* QUÉ MIDE */}
      <Section ground="paper-white" labelledBy="mide">
        <Container>
          <Eyebrow>Lo que ganas y lo que pierdes</Eyebrow>
          <H2 id="mide" className="max-w-[22ch]">
            Qué mide la analítica sin cookies y qué no puede medir
          </H2>
          <p className={body}>
            Una cookie permite reconocer al mismo navegador la semana que viene.
            Sin ella, la medición ya no depende de que alguien acepte la cookie,
            de que Safari la conserve o de que caduque. A cambio, renuncias a
            todo lo que exige reconocer a una persona a lo largo del tiempo. En
            eso consiste, en la práctica, la{" "}
            <Link href="/es/glossary/cookieless-analytics" className={link}>
              analítica sin cookies
            </Link>
            , y así queda el reparto en Sealmetrics.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line-light-2">
                  <th scope="col" className="py-3 pr-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-muted-light">
                    Área
                  </th>
                  <th scope="col" className="py-3 px-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-acid-ink">
                    Sealmetrics mide
                  </th>
                  <th scope="col" className="py-3 pl-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-negative-light">
                    No mide
                  </th>
                </tr>
              </thead>
              <tbody className="text-ink">
                {MEASURE_ROWS.map(([area, yes, no]) => (
                  <tr key={area} className="border-b border-line-light align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold">{area}</th>
                    <td className="py-4 px-4 leading-[1.6]">{yes}</td>
                    <td className="py-4 pl-4 leading-[1.6] text-muted-light">{no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={body}>
            Si necesitas análisis por usuario (producto con sesión iniciada,
            cohortes o acciones de CRM por persona), esta no es la herramienta:
            combínala con una de analítica de producto o un CDP. Sealmetrics no
            importa costes: el ROAS lo calculas tú dividiendo sus ingresos entre
            el gasto que te dan Google Ads o Meta.
          </p>
        </Container>
      </Section>

      {/* CÓMO MIDE */}
      <Section ground="night" labelledBy="como">
        <Container>
          <Eyebrow onDark>Cómo funciona</Eyebrow>
          <H2 id="como" className="max-w-[20ch]">
            Cómo mide Sealmetrics sin cookies
          </H2>
          <p className={bodyDark}>
            La recogida es un script pequeño en el navegador y, en Shopify, un
            webhook de pedidos. Cinco datos lo explican.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card ground="night">
              <H3 className="text-[19px] text-white">Un tracker JavaScript de 2,2 KB</H3>
              <p className={bodyDark}>
                La etiqueta pesa 2,2 KB sin comprimir (medido el 3 de diciembre
                de 2026) y se instala en 5 a 30 minutos en Shopify, WooCommerce,
                PrestaShop, Magento 2, OpenCart, WordPress o Google Tag Manager.
                Como cualquier script, un bloqueador o el JavaScript desactivado
                pueden pararlo: la cobertura depende de la implantación.
              </p>
            </Card>
            <Card ground="night">
              <H3 className="text-[19px] text-white">Nada guardado en el dispositivo</H3>
              <p className={bodyDark}>
                Ni cookies, ni localStorage, ni sessionStorage, ni IndexedDB.
                Para distinguir sesiones, el tracker lee algunas propiedades
                estándar del navegador (pantalla, idiomas, zona horaria y
                capacidades del dispositivo) y calcula un hash. Leer también es
                acceder según la ePrivacy; lo tratamos más abajo.
              </p>
            </Card>
            <Card ground="night">
              <H3 className="text-[19px] text-white">Una clave diaria que se destruye</H3>
              <p className={bodyDark}>
                No se guarda ningún identificador persistente: el hash del
                dispositivo que calcula el navegador se vuelve a cifrar en
                nuestros servidores con una clave diaria que después se
                destruye, así que no se pueden enlazar visitas de días
                distintos. Una sesión se cierra tras dos horas de inactividad.
              </p>
            </Card>
            <Card ground="night">
              <H3 className="text-[19px] text-white">Pedidos de Shopify por webhook</H3>
              <p className={bodyDark}>
                En las tiendas Shopify, el valor de sesión también se asocia al
                carrito para atribuir el pedido, y la compra llega a Sealmetrics
                por su webhook de pedidos, de servidor a servidor. En el resto
                de plataformas, el tracker envía la conversión y su importe.
              </p>
            </Card>
            <Card ground="night" className="md:col-span-2">
              <H3 className="text-[19px] text-white">Datos seudonimizados, alojados en la UE</H3>
              <p className={bodyDark}>
                Lo que trata Sealmetrics son datos personales seudonimizados, no
                anónimos, y así lo dice el DPA que incluyen todos los planes.
                Los datos de visitantes se alojan y procesan en la UE. Los
                informes son agregados y sin muestreo, y los agregados diarios y
                las conversiones se conservan 24 meses.
              </p>
            </Card>
          </div>

          <p className={`${bodyDark} mt-10`}>
            Si quieres la explicación paso a paso, sin argumentos de venta, lee{" "}
            <Link href="/es/blog/cookieless-analytics-explained" className={linkDark}>
              analítica sin cookies explicada
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* VS GA4 */}
      <Section ground="paper" labelledBy="ga4">
        <Container>
          <Eyebrow>¿GA4 sin cookies?</Eyebrow>
          <H2 id="ga4" className="max-w-[22ch]">
            Analítica sin cookies frente a GA4 con Consent Mode
          </H2>
          <p className={body}>
            GA4 puede funcionar en parte sin cookies. Con Consent Mode v2 en
            modo avanzado, las etiquetas de Google se cargan con el
            consentimiento denegado y envían pings sin cookies; después, GA4
            estima usuarios y sesiones de quienes rechazaron, pero solo cuando
            la propiedad recoge al menos 1.000 eventos diarios con el
            almacenamiento de analítica denegado durante al menos 7 días, y al
            menos 1.000 usuarios diarios con él aceptado en 7 de los 28 días
            anteriores (
            <a
              href="https://support.google.com/analytics/answer/11161109"
              className={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              ayuda de Google Analytics
            </a>
            ). En modo básico, un rechazo no envía nada. En ambos casos, lo que
            corresponde a quienes dijeron que no es un modelo, no una medición.
          </p>
          <p className={body}>
            Sealmetrics responde a otra pregunta: registra las sesiones y
            conversiones que recibe y no modela nada, así que lo que ves es lo
            que se midió. Cuánto se separan las dos cifras hay que medirlo web
            a web: en la tienda Shopify de Incapto, con las dos herramientas en
            paralelo durante 48 días, GA4 no registró el 29% de las visitas que
            sí registró Sealmetrics. Es un caso, no una media del mercado. Más
            detalle en{" "}
            <Link href="/es/blog/consent-mode-measured-vs-modelled" className={link}>
              Consent Mode: datos medidos frente a modelados
            </Link>
            .
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line-light-2">
                  <th scope="col" className="py-3 pr-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-muted-light">
                    Pregunta
                  </th>
                  <th scope="col" className="py-3 px-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-muted-light">
                    GA4 con Consent Mode v2
                  </th>
                  <th scope="col" className="py-3 pl-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-acid-ink">
                    Sealmetrics
                  </th>
                </tr>
              </thead>
              <tbody className="text-ink">
                {GA4_ROWS.map(([q, ga4, sm]) => (
                  <tr key={q} className="border-b border-line-light align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold">{q}</th>
                    <td className="py-4 px-4 leading-[1.6] text-muted-light">{ga4}</td>
                    <td className="py-4 pl-4 leading-[1.6]">{sm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[14px] leading-[1.6] text-muted-light">
            Conservación en GA4:{" "}
            <a
              href="https://support.google.com/analytics/answer/7667196"
              className={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              ayuda de Google Analytics, conservación de datos
            </a>
            . Consultado el 7 de diciembre de 2026.
          </p>
          <p className={body}>
            GA4 sigue siendo mejor para las pujas de Google Ads y para el
            análisis por usuario. Lo práctico es tener las dos 30 días en
            paralelo y comparar cada una con tus pedidos o tus reservas.
          </p>
        </Container>
      </Section>

      {/* CÓMO ELEGIR */}
      <Section ground="paper-white" labelledBy="elegir">
        <Container>
          <Eyebrow>Guía de compra</Eyebrow>
          <H2 id="elegir" className="max-w-[22ch]">
            Cómo elegir una plataforma de analítica sin cookies
          </H2>
          <p className={body}>
            «Sin cookies» describe cómo se recogen los datos, no lo que puedes
            hacer con ellos. Cuatro preguntas separan unas opciones de otras.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card>
              <H3 className="text-[19px]">1. ¿Atribuye ingresos?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Comprueba que las conversiones lleven importe, que los ingresos
                se repartan por canal, campaña y creatividad, y cómo llega el
                pedido. Sealmetrics atribuye a último clic
                dentro de la sesión, recibe los pedidos de Shopify por webhook
                y tiene integración con WooCommerce, PrestaShop, Magento 2 y
                OpenCart.
              </p>
            </Card>
            <Card>
              <H3 className="text-[19px]">2. ¿Dónde se tratan los datos?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Pregunta dónde se procesan, qué subencargados intervienen y si
                el DPA va incluido. Sealmetrics aloja y procesa los datos de
                visitantes en la UE e incluye el DPA en todos los planes. Tiene
                un subencargado fuera de la UE, Resend (EE. UU.), que envía los
                emails de la cuenta y nunca recibe datos de visitantes.
              </p>
            </Card>
            <Card>
              <H3 className="text-[19px]">3. ¿Puedes sacar los datos?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Sealmetrics incluye API REST, exportación a BigQuery y un
                servidor MCP de solo lectura que pueden consultar Claude,
                ChatGPT o Cursor, en todos los planes, también en el inicio
                gratuito. Otras herramientas ya ofrecen un servidor MCP, así
                que pregunta qué devuelve: aquí son ingresos por canal y
                campaña, y datos de eCommerce hasta el producto.
              </p>
            </Card>
            <Card>
              <H3 className="text-[19px]">4. ¿Cuánto cuesta con tu volumen?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Si solo necesitas páginas vistas, referentes y objetivos
                sencillos, una herramienta ligera de privacidad te costará menos
                y puede ser mejor opción. Sealmetrics tiene precio para equipos
                que defienden decisiones de ingresos: gratis hasta 1 millón de
                eventos humanos en total y, después, Growth desde 499 € al mes
                en pago anual. Mira los{" "}
                <Link href="/es/pricing" className={link}>
                  precios
                </Link>
                .
              </p>
            </Card>
          </div>

          <p className={body}>
            Si vas a dejar Google Analytics, compara las opciones una al lado de
            otra en{" "}
            <Link href="/es/alternatives/google-analytics" className={link}>
              alternativas a Google Analytics
            </Link>
            . Para planificar la puesta en marcha, sigue la{" "}
            <Link href="/docs/guides/complete-guide-cookieless-analytics/" className={link}>
              guía completa de analítica sin cookies
            </Link>{" "}
            de nuestra documentación (en inglés).
          </p>

          <Actions>
            <Button href="/es/cuenta-gratis" variant="acid">
              Abrir mi cuenta gratis
            </Button>
            <Button href="/es/demo" variant="ghost-light">
              Reserva una demo
            </Button>
            <Button href="https://my.sealmetrics.com/register" variant="ghost-light">
              O regístrate directamente en la web
            </Button>
          </Actions>
        </Container>
      </Section>

      {/* POR SECTOR */}
      <Section ground="paper" labelledBy="sector">
        <Container>
          <Eyebrow>Por sector</Eyebrow>
          <H2 id="sector" className="max-w-[22ch]">
            Analítica sin cookies para eCommerce y hoteles
          </H2>
          <p className={body}>
            La medición es la misma. Cambia dónde se registra el ingreso y con
            qué hay que cuadrarlo.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card>
              <p className="m-0 font-mono text-[12px] uppercase tracking-[0.06em] text-acid-ink">eCommerce</p>
              <H3 className="mt-3 text-[19px]">Ingresos por canal que cuadran con tus pedidos</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Sealmetrics registra cada compra con su importe y la asigna a la
                fuente de la sesión. Incapto tuvo GA4 y Sealmetrics en paralelo
                en su tienda Shopify durante 48 días, y GA4 no registró el 29%
                de las visitas.{" "}
                <Link href="/es/case-studies/incapto" className={link}>
                  Lee el caso de Incapto
                </Link>{" "}
                o mira la{" "}
                <Link href="/es/for/ecommerce" className={link}>
                  analítica sin cookies para eCommerce
                </Link>
                .
              </p>
            </Card>
            <Card>
              <p className="m-0 font-mono text-[12px] uppercase tracking-[0.06em] text-acid-ink">Hoteles</p>
              <H3 className="mt-3 text-[19px]">Reservas directas que no pierden el canal</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Una reserva puede perder su origen entre la web, el motor de
                reservas y la pasarela de pago. Palladium Hotel Group descubrió
                que el 35% de las reservas que registraba GA4 no tenía canal.{" "}
                <Link href="/es/case-studies/palladium-hotel-group" className={link}>
                  Lee el caso de Palladium
                </Link>{" "}
                o mira la{" "}
                <Link href="/es/for/hotels" className={link}>
                  analítica sin cookies para hoteles
                </Link>
                .
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* CONSENTIMIENTO */}
      <Section ground="paper-white" labelledBy="consentimiento">
        <Container>
          <Eyebrow>Consentimiento</Eyebrow>
          <H2 id="consentimiento" className="max-w-[22ch]">
            Consentimiento: qué podemos afirmar y qué no
          </H2>
          <p className={body}>
            Sin cookies no significa, por definición, sin consentimiento. La
            norma de ePrivacy cubre leer información del dispositivo, no solo
            guardar cookies, y el tracker de Sealmetrics lee propiedades del
            navegador. La respuesta honesta tiene cuatro partes.
          </p>
          <div className="mt-8 space-y-6 max-w-[72ch]">
            <div>
              <H3 className="text-[19px]">La regla general</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                Si hace falta consentimiento{" "}
                <Link href="/es/gdpr-analytics" className={link}>
                  depende de tu autoridad de control y de lo que midas
                </Link>
                . La medición de audiencia y la atribución de ingresos son
                finalidades distintas y cada una se evalúa por su lado.
              </p>
            </div>
            <div>
              <H3 className="text-[19px]">Nuestra autoevaluación</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                En Francia: según nuestra autoevaluación, la medición de audiencia de
                Sealmetrics cumple los{" "}
                <a
                  href="https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience"
                  className={link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  criterios de la CNIL
                </a>{" "}
                y está pensada para no necesitar banner de cookies si está bien configurada; la exención depende de la configuración y de cada autoridad. Las
                funciones de atribución se evalúan aparte. No es una
                certificación.
                En el resto de países, si hace falta consentimiento depende de tu
                autoridad y de lo que midas.
              </p>
            </div>
            <div>
              <H3 className="text-[19px]">País por país</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                España, Francia, Italia y Reino Unido contemplan una excepción
                para la medición de audiencia, cada uno con sus condiciones. En
                Alemania no está resuelto: la guía de las autoridades alemanas
                de protección de datos (DSK) considera acceso al dispositivo
                leer sus propiedades para calcular un hash, así que consulta con
                tu DPO antes de decidir.
              </p>
            </div>
            <div>
              <H3 className="text-[19px]">El resto de tus etiquetas</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                Si tu web también carga GA4, un píxel de Meta, etiquetas de
                remarketing o un chat de terceros, esas siguen necesitando su
                propio consentimiento, decidas lo que decidas sobre Sealmetrics.
              </p>
            </div>
          </div>
          <p className={body}>
            El razonamiento completo, con tabla por países, está en{" "}
            <Link href="/es/cuando-hace-falta-consentimiento" className={link}>
              cómo aborda Sealmetrics el consentimiento
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* FAQ */}
      <Section ground="paper" className="pt-0 sm:pt-0">
        <Container narrow>
          <FaqSection items={FAQ} locale="es" />
        </Container>
      </Section>

      <FinalCtaSharedV3
        locale="es"
        titleEn="Measure revenue without cookies."
        titleEs="Mide tus ingresos sin cookies."
        ledeEn="Open a free account and install the 2.2 KB tracker in 5 to 30 minutes, or book a demo and we will set it up next to GA4 on your own store or hotel site."
        ledeEs="Abre una cuenta gratis e instala el tracker de 2,2 KB en 5 a 30 minutos, o reserva una demo y lo montamos junto a GA4 en tu tienda o en la web de tu hotel."
        primaryHref="/es/cuenta-gratis"
        primaryTextEn="Open my free account"
        primaryTextEs="Abrir mi cuenta gratis"
        secondaryHref="/es/demo"
        secondaryTextEn="Book a demo"
        secondaryTextEs="Reserva una demo"
      />
    </V5Page>
  );
}
