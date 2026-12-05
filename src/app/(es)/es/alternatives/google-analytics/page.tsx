import type { Metadata } from "next";
import Link from "next/link";
import { competitor } from "@/lib/content/competitors";
import { ALTERNATIVES, CHECKED_ON, type AlternativeKey } from "@/lib/content/analytics-alternatives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { FaqSection } from "@/components/ui/FaqSection";
import { AlternativesTable } from "@/components/ui/AlternativesTable";
import {
  breadcrumbSchema,
  comparisonPageSchema,
  faqPageSchema,
  itemListSchema,
  speakableWebPageSchema,
} from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";
import { V5Page, Button, Actions } from "@/components/v5";

/** Edición en español de /alternatives/google-analytics; fuentes y brief en esa página. */

const URL = "/es/alternatives/google-analytics";
const HEADLINE = "Alternativas a Google Analytics: 9 opciones comparadas para empresas europeas (2026)";
const DESCRIPTION =
  "Nueve alternativas a Google Analytics comparadas: consentimiento, dónde están los datos, muestreo, retención, atribución de ingresos, exportación y precio.";
const SOCIAL =
  "Suites enterprise, herramientas ligeras sin cookies y analítica sin consentimiento para atribuir ingresos: nueve alternativas a GA con datos fechados.";

export const metadata: Metadata = {
  title: "Alternativas a Google Analytics: 9 comparadas (2026)",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
    type: "article",
    images: [ogImage("/es/alternatives/google-analytics/")],
    url: "https://sealmetrics.com/es/alternatives/google-analytics/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: SOCIAL,
    images: [ogImage("/es/alternatives/google-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/alternatives/google-analytics/",
    languages: getAlternatesEs("/alternatives/google-analytics"),
  },
};

const ORDER: AlternativeKey[] = [
  "sealmetrics",
  "piwik-pro",
  "adobe-analytics",
  "piano-analytics",
  "matomo",
  "etracker",
  "plausible",
  "fathom",
  "simple-analytics",
];

const FAQ = [
  {
    question: "¿Cuál es la mejor alternativa a Google Analytics para una empresa europea?",
    answer:
      "Depende de por qué la dejas. Si necesitas una suite completa con gestor de etiquetas y de consentimiento, mira Piwik PRO, Adobe Analytics o Piano Analytics. Si tienes una web de contenidos y quieres cifras de tráfico sencillas sin cookies, encajan Plausible, Fathom o Simple Analytics. Si vendes online y necesitas ingresos por canal que incluyan a quien rechaza el banner de cookies, Sealmetrics está hecho para eso.",
  },
  {
    question: "¿Qué alternativa a Google Analytics no necesita banner de cookies?",
    answer:
      "Varias herramientas están pensadas para funcionar sin consentimiento: Sealmetrics, etracker en su modo por defecto, Plausible, Fathom y Simple Analytics, y Matomo, Piwik PRO, Piano y Adobe con configuraciones restringidas. Que haga falta banner lo decide cada autoridad nacional, no el fabricante: España, Francia, Italia y Reino Unido aceptan la medición de audiencia con condiciones, y en Alemania no está resuelto. Si tu web carga además GA4, el píxel de Meta u otras etiquetas, el banner sigue siendo necesario para ellas.",
  },
  {
    question: "¿Qué alternativas a Google Analytics guardan los datos en la UE?",
    answer:
      "A 5 de diciembre de 2026: Sealmetrics (Dublín), Piwik PRO Business (Suecia), Matomo Cloud (Fráncfort) o Matomo autoalojado, etracker (Hamburgo), Plausible (Alemania), Simple Analytics (Países Bajos) y Piano Analytics (UE por defecto). Adobe Analytics procesa en EE. UU., Londres o Singapur; Fathom procesa el tráfico europeo en la UE pero guarda los datos anonimizados en EE. UU.; GA4 no ofrece almacenamiento solo en la UE.",
  },
  {
    question: "¿Cuáles son los principales competidores de Google Analytics?",
    answer:
      "En el segmento enterprise, Adobe Analytics, Piwik PRO y Piano Analytics. En analítica de código abierto y autoalojada, Matomo. Entre las herramientas ligeras de privacidad, Plausible, Fathom y Simple Analytics. Y un grupo más reciente que mide sin consentimiento para atribuir ingresos, donde está Sealmetrics.",
  },
  {
    question: "¿Puedo usar una alternativa junto a GA4 en lugar de sustituirlo?",
    answer:
      "Sí, y es la forma más segura de decidir. Usa las dos durante 30 días y compara cada una con los pedidos de tu tienda o los leads de tu CRM. GA4 sigue detrás del banner de consentimiento; una herramienta pensada para medir sin consentimiento va fuera del gestor de consentimiento, en la plantilla base.",
  },
  {
    question: "¿Qué alternativa atribuye los ingresos de eCommerce a cada canal?",
    answer:
      "Sealmetrics atribuye los ingresos a canal, campaña y creatividad con último clic por sesión, incluidas las visitas de quien rechaza el banner. Piwik PRO, Adobe, Piano y Matomo ofrecen varios modelos de atribución cuando se permiten cookies. Plausible atribuye ingresos a fuente y campaña en su plan Business y Fathom a la primera fuente de la visita; Simple Analytics no tiene informes de ingresos, aunque el importe del pedido puede enviarse como metadato de evento.",
  },
  {
    question: "¿Cuánto cuestan las alternativas a Google Analytics?",
    answer:
      "Precios comprobados el 5 de diciembre de 2026 en la web de cada fabricante: Plausible desde 9 € al mes, Fathom desde 15 $, Simple Analytics desde 20 €, etracker desde 10,80 € más IVA, Matomo Cloud desde 22 €, Piwik PRO Business desde 36 € y Enterprise desde 366 € en anual, y Sealmetrics gratis el primer millón de eventos y desde 499 € al mes en Growth con facturación anual. Adobe Analytics, Piano Analytics y Analytics 360 no publican precio.",
  },
  {
    question: "¿Cuándo conviene quedarse en GA4?",
    answer:
      "Cuando las pujas de Google Ads son el centro de tu marketing, porque los eventos clave de GA4 alimentan directamente las conversiones y las pujas, y cuando necesitas análisis a nivel de usuario, como las exploraciones de usuario. Además, GA4 es gratis. Si eso pesa más que las visitas que rechazan el consentimiento, quédate y valora una segunda herramienta solo para los ingresos por canal.",
  },
];

const link = "text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors";
const h2 = "text-[1.5rem] font-semibold tracking-[-0.03em] text-ink mt-14 mb-4";
const h3 = "text-[1.2rem] font-semibold tracking-[-0.03em] text-ink mt-10 mb-3";
const label = "font-mono text-[11px] uppercase tracking-[0.06em] text-muted-light";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-muted-light";

function Tool({
  n,
  id,
  bestFor,
  watchOut,
  children,
}: {
  n: number;
  id: AlternativeKey;
  bestFor: React.ReactNode;
  watchOut: React.ReactNode;
  children?: React.ReactNode;
}) {
  const t = ALTERNATIVES[id];
  return (
    <section aria-labelledby={`alt-${id}`}>
      <h3 id={`alt-${id}`} className={h3}>
        {n}. {t.name}
      </h3>
      {children}
      <dl className="mt-4 space-y-3">
        <div>
          <dt className={label}>Para quién encaja</dt>
          <dd className="mt-1">{bestFor}</dd>
        </div>
        <div>
          <dt className={label}>Qué revisar</dt>
          <dd className="mt-1">{watchOut}</dd>
        </div>
        <div>
          <dt className={label}>Precio (comprobado el 5 dic 2026)</dt>
          <dd className="mt-1">{t.price.es}</dd>
        </div>
      </dl>
    </section>
  );
}

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Alternativas a Google Analytics" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Alternativas a Google Analytics", url: URL }])} />
      <JsonLd
        data={comparisonPageSchema({
          name: HEADLINE,
          description: DESCRIPTION,
          url: URL,
          competitor: competitor("google-analytics"),
          datePublished: "2026-04-15",
          dateModified: CHECKED_ON,
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" },
          criteria: [
            "Qué pasa con el visitante que rechaza el banner de cookies",
            "Dónde se guardan y procesan los datos",
            "Muestreo de datos",
            "Retención de datos",
            "Atribución de ingresos por canal",
            "Exportación: BigQuery, almacén de datos y API",
            "Precio publicado",
          ],
        })}
      />
      <JsonLd
        data={itemListSchema({
          name: "Alternativas a Google Analytics para empresas europeas",
          description:
            "Nueve alternativas a Google Analytics, ordenadas por encaje para equipos europeos que atribuyen ingresos a canales.",
          url: URL,
          items: ORDER.map((k) => {
            const c = ALTERNATIVES[k].competitor;
            return { name: ALTERNATIVES[k].name, url: c ? competitor(c).url : "https://sealmetrics.com/es/" };
          }),
        })}
      />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: ["[data-speakable]", "h1"] })} />

      <article className="pt-12 pb-16 bg-paper">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <header className="mb-10">
            <span className="inline-block font-mono text-[12px] font-medium tracking-[0.06em] uppercase text-acid-ink mb-4">
              Comparativa
            </span>
            <h1 className="text-[length:var(--text-h1)] font-semibold tracking-[-0.055em] text-ink leading-[0.98] mb-6">
              {HEADLINE}
            </h1>
            <p className="text-[1.15rem] leading-[1.7] text-muted-light">
              Las alternativas a Google Analytics que de verdad entran en la lista corta de
              los equipos europeos de marketing y analítica, comparadas con los criterios
              que deciden el cambio. Por{" "}
              <Link href="/es/authors/rafa-jimenez" className={link}>Rafa Jiménez</Link>, fundador
              de Sealmetrics. Datos de cada fabricante comprobados el{" "}
              <time dateTime={CHECKED_ON}>5 de diciembre de 2026</time>.
            </p>
          </header>

          <QuickAnswer label="Respuesta rápida">
            <p>
              Las alternativas a Google Analytics se reparten en tres grupos. Las suites
              enterprise (Adobe Analytics, Piwik PRO, Piano Analytics) sustituyen a GA con
              más control y soporte. Las herramientas ligeras sin cookies (Plausible,
              Fathom, Simple Analytics) dan cifras de tráfico sencillas sin banner. La
              analítica sin consentimiento para atribuir ingresos (Sealmetrics) mide a
              quien rechaza las cookies y liga los ingresos a cada canal. Tres preguntas
              deciden cuál encaja: el banner, la atribución de ingresos y dónde viven los
              datos.
            </p>
          </QuickAnswer>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink">
            <p>
              Esta página la publica Sealmetrics, que es una de las nueve. Está escrita
              para que te sirva aunque elijas otra herramienta: cada dato de un competidor
              sale de la web de ese fabricante, con el enlace bajo la tabla y la fecha en
              que lo leímos.
            </p>

            <h2 className={h2}>Por qué los equipos buscan una alternativa a Google Analytics</h2>
            <p>
              Casi nadie deja Google Analytics por falta de funciones. Se deja porque las
              cifras dejan de cuadrar con el negocio. GA4 usa cookies, así que en la UE
              solo ve a quien acepta el banner. En nuestra experiencia con clientes, entre
              el 40% y el 60% del tráfico no acepta cookies, y de quienes las aceptan, el
              40% no lo hace en la primera página vista. En Incapto, una tienda en Shopify,
              GA4 no registró el 29% de las visitas ni el 45% de las páginas vistas durante
              48 días frente a Sealmetrics; es un caso, no una referencia general. Consent
              Mode rellena parte del hueco con datos modelados, como explicamos en{" "}
              <Link href="/es/blog/consent-mode-measured-vs-modelled" className={link}>qué mide GA4 y qué modela</Link>.
            </p>
            <p>
              Los demás motivos son legales y prácticos: un DPO que quiere los datos de
              analítica en la UE, exploraciones que chocan con el muestreo, datos de
              usuario que se borran a los 2 o 14 meses y una etiqueta de 437 KB (medida el 3
              de diciembre de 2026) en cada página. Cada alternativa resuelve unos y no
              otros. Para el caso concreto de una tienda online, lee{" "}
              <Link href="/es/blog/ga4-alternatives-enterprise" className={link}>alternativas a GA4 para equipos de eCommerce</Link>.
            </p>

            <h2 className={h2}>Cómo las hemos comparado</h2>
            <p>Siete criterios, los mismos que pregunta una revisión de proveedor:</p>
            <ul className={dashList}>
              <li><strong>El visitante que rechaza el banner:</strong> si esa visita se mide, se modela, se reduce o se pierde.</li>
              <li>
                <strong>Dónde están los datos:</strong> el país donde se guardan y procesan, que decide
                si hay transferencia internacional. Ver{" "}
                <Link href="/es/glossary/analytics-data-residency" className={link}>residencia del dato</Link>.
              </li>
              <li>
                <strong>Muestreo:</strong> si los informes se{" "}
                <Link href="/es/glossary/data-sampling" className={link}>estiman a partir de una muestra</Link> cuando hay volumen.
              </li>
              <li><strong>Retención:</strong> cuánto tiempo siguen disponibles los datos para comparar.</li>
              <li><strong>Atribución de ingresos:</strong> si se pueden ligar los ingresos a canal y campaña, y con qué modelo.</li>
              <li><strong>Exportación:</strong> a BigQuery o a un almacén de datos y API, y en qué plan.</li>
              <li><strong>Precio:</strong> el precio de entrada publicado, o solo bajo presupuesto.</li>
            </ul>
            <p>
              El orden responde al encaje para equipos europeos que atribuyen ingresos a
              canales; no es un ranking. Una web de contenidos sin tienda lo ordenaría de
              otra forma.
            </p>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <h2 className={`${h2} max-w-[760px] mx-auto`}>Tabla comparativa</h2>
          <AlternativesTable
            locale="es"
            caption="Alternativas a Google Analytics comparadas en siete criterios."
            tools={ORDER}
            columns={["consent", "location", "sampling", "retention", "attribution", "export", "price"]}
          />
        </div>

        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink">
            <h2 className={h2}>Las 9 alternativas</h2>
            <p>
              Los principales competidores de Google Analytics, agrupados por aquello para
              lo que están hechos. Cada ficha dice a quién le encaja, qué revisar antes de
              firmar y el precio publicado.
            </p>

            <Tool
              n={1}
              id="sealmetrics"
              bestFor={
                <>
                  Equipos de eCommerce y captación de leads en Europa que pagan medios y
                  necesitan los ingresos por canal, campaña y creatividad, incluidas las
                  visitas de quien rechaza el banner.
                </>
              }
              watchOut={
                <>
                  No es una herramienta a nivel de usuario: sin perfiles, sin visitantes
                  recurrentes, sin cross-device ni multi-touch. No importa costes
                  publicitarios, así que no hay informe de ROAS. El identificador de sesión es
                  un hash de características del navegador que nuestra propia documentación
                  califica de huella del dispositivo en sentido técnico: nunca se escribe en
                  el dispositivo y se renueva cada día, y si queda exento de consentimiento lo
                  valora tu autoridad. Para un blog personal encaja mejor una herramienta
                  ligera.
                </>
              }
            >
              <p>
                Es la nuestra, tenlo en cuenta. Sealmetrics es{" "}
                <Link href="/es/glossary/cookieless-analytics" className={link}>analítica sin cookies</Link>{" "}
                pensada para no necesitar consentimiento: no guarda nada en el dispositivo,
                así que quien rechaza el banner se mide igual que quien acepta. El dato está
                seudonimizado, no es anónimo, y que se aplique la exención de consentimiento
                depende de cada autoridad: España, Francia, Italia y Reino Unido la admiten
                con condiciones y en Alemania no está resuelto (más contexto en{" "}
                <Link href="/es/gdpr-analytics" className={link}>nuestra guía para la revisión del DPO</Link>).
                Los datos de visitantes se alojan y procesan solo en Dublín, los informes no
                se muestrean, la retención es de 24 meses en todos los planes y la atribución
                es de último clic por sesión. La exportación a BigQuery está incluida en
                todos los planes, junto a una API REST y un servidor MCP de solo lectura para
                asistentes de IA. El script pesa 2,2 KB. Hay módulos para WooCommerce,
                PrestaShop, Magento 2 y OpenCart, e integración con Shopify.
              </p>
            </Tool>

            <Tool
              n={2}
              id="piwik-pro"
              bestFor={
                <>
                  Equipos que quieren una suite completa en un solo contrato (analítica,
                  gestor de etiquetas, gestor de consentimiento y activación de datos) con
                  alojamiento en la UE y varios modelos de atribución.
                </>
              }
              watchOut={
                <>
                  La privacidad es una configuración. Con cookies, necesita consentimiento.
                  Sus modos anónimos para quien rechaza pierden nuevos frente a recurrentes;
                  con los dos identificadores desactivados, cada evento es una sesión nueva y
                  no hay atribución de canal. Business se aloja en Suecia; el resto de
                  centros de datos, EE. UU. incluido, son opciones de Enterprise.
                </>
              }
            >
              <p>
                La elección habitual cuando manda el alojamiento en la UE y el equipo usa
                toda la suite. El detalle está en{" "}
                <Link href="/es/vs/piwik-pro" className={link}>Sealmetrics vs Piwik PRO</Link>{" "}
                y en{" "}
                <Link href="/es/blog/ga4-vs-piwik-pro-vs-sealmetrics" className={link}>GA4 vs Piwik PRO vs Sealmetrics</Link>.
                Si ya usas Piwik PRO, mira las{" "}
                <Link href="/es/alternatives/piwik-pro" className={link}>alternativas a Piwik PRO</Link>.
              </p>
            </Tool>

            <Tool
              n={3}
              id="adobe-analytics"
              bestFor={
                <>
                  Organizaciones grandes, con analistas en plantilla, que necesitan
                  segmentación profunda, 11 modelos de atribución y el resto de Adobe
                  Experience Cloud.
                </>
              }
              watchOut={
                <>
                  Precio solo bajo presupuesto. El ID de visitante va en una cookie, y Adobe
                  documenta el procesamiento en EE. UU., Londres o Singapur; la recogida
                  puede quedarse en Europa, pero los datos se reenvían a un centro de
                  procesamiento.
                </>
              }
            >
              <p>Su punto fuerte es la profundidad de análisis sobre el resto del ecosistema de Adobe.</p>
            </Tool>

            <Tool
              n={4}
              id="piano-analytics"
              bestFor={
                <>
                  Grupos de medios y contenidos que necesitan datos sin muestreo, alojamiento
                  en la UE por defecto y un modo exento documentado.
                </>
              }
              watchOut={
                <>
                  Sin precio publicado. El modo exento exige un anexo al DPA y oculta el ID
                  de visitante, y la propia Piano indica que en general el banner sigue
                  siendo necesario.
                </>
              }
            >
              <p>Una suite enterprise con siete modelos de atribución, incluido Shapley, basado en datos.</p>
            </Tool>

            <Tool
              n={5}
              id="matomo"
              bestFor={
                <>
                  Equipos que quieren código abierto y control total del alojamiento, o una
                  nube asequible con informes sin muestreo, gestor de etiquetas y seis
                  modelos de atribución.
                </>
              }
              watchOut={
                <>
                  Usa cookies por defecto. Sin ellas, los visitantes recurrentes pierden
                  precisión y la atribución multicanal queda vacía; la configuración exenta
                  CNIL elimina los parámetros de campaña y restringe el eCommerce.
                  Autoalojarlo significa mantener tú el servidor.
                </>
              }
            >
              <p>
                La referencia de código abierto. Lo que cuestan sus modos de consentimiento
                está en{" "}
                <Link href="/es/vs/matomo" className={link}>Sealmetrics vs Matomo</Link>.
              </p>
            </Tool>

            <Tool
              n={6}
              id="etracker"
              bestFor={
                <>
                  Equipos que quieren una suite de analítica alojada en Hamburgo, sin cookies
                  por defecto y con gestor de consentimiento incluido.
                </>
              }
              watchOut={
                <>
                  Sin consentimiento no hay reconocimiento permanente y las sesiones duran
                  como máximo 24 horas. Los informes de eCommerce y campañas empiezan en Pro,
                  el contrato mínimo es de 12 meses y el acceso a datos en bruto se paga
                  aparte.
                </>
              }
            />

            <Tool
              n={7}
              id="plausible"
              bestFor={
                <>
                  Webs de contenidos, webs de marketing de SaaS y equipos pequeños que
                  quieren un panel de tráfico limpio, sin cookies y alojado en la UE.
                </>
              }
              watchOut={
                <>
                  Otra categoría, según su propia descripción: no sirve para seguir a usuarios
                  individuales ni separa nuevos de recurrentes. La atribución de ingresos va
                  en el plan Business; no exporta a BigQuery de forma nativa.
                </>
              }
            />

            <Tool
              n={8}
              id="fathom"
              bestFor={<>Quien quiere cifras sencillas sin cookies, con eventos de ingresos en todos los planes.</>}
              watchOut={
                <>
                  Es una empresa canadiense: el tráfico europeo se procesa en la UE, pero la
                  analítica anonimizada se guarda en infraestructura de EE. UU. No exporta a
                  almacenes de datos y la prueba pide tarjeta.
                </>
              }
            />

            <Tool
              n={9}
              id="simple-analytics"
              bestFor={<>Equipos que quieren contar tráfico sin cookies, solo en la UE y con la mínima huella de datos.</>}
              watchOut={
                <>
                  No tiene informes de ingresos (el importe del pedido solo puede enviarse como
                  metadato de evento) ni atribución entre visitas. El
                  plan gratuito guarda 30 días de historial.
                </>
              }
            />

            <h2 className={h2}>Cuándo GA4 sigue siendo la opción correcta</h2>
            <p>
              Quédate en GA4 si las pujas de Google Ads son el centro de tu marketing: los
              eventos clave de GA4 alimentan directamente las conversiones y las pujas, y
              ninguna alternativa de esta lista sustituye ese circuito. Quédate también si
              necesitas análisis a nivel de usuario, como seguir a usuarios concretos en las
              exploraciones, algo que Sealmetrics no hace por diseño. GA4 es gratis, y
              Analytics 360 añade exploraciones sin muestreo y más retención bajo
              presupuesto. La comparación honesta está en{" "}
              <Link href="/es/vs-ga4" className={link}>Sealmetrics vs GA4</Link>.
            </p>

            <h2 className={h2}>Cómo probar una alternativa junto a GA4</h2>
            <p>
              No hace falta decidir a ciegas. Instala la alternativa junto a GA4 y
              mantén las dos durante 30 días. Después compara cada una, por canal, con los
              pedidos de tu tienda o los leads de tu CRM. GA4 sigue detrás del banner; una
              herramienta pensada para medir sin consentimiento va fuera del gestor de
              consentimiento, en la plantilla base. Mantén el banner para las etiquetas que
              lo necesitan, como GA4 o el píxel de Meta. Para tiendas online, lee también{" "}
              <Link href="/es/for/ecommerce" className={link}>analítica para eCommerce</Link>.
            </p>
          </div>

          <FaqSection items={FAQ} locale="es" heading="Preguntas sobre alternativas a Google Analytics" />
        </div>
      </article>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-ink leading-[1.25] mb-4">
            Mide las visitas que tu banner esconde
          </h2>
          <p className="text-[1.05rem] leading-[1.8] text-ink">
            Usa Sealmetrics junto a GA4 durante 30 días y compara los dos con tus pedidos.
            El primer millón de eventos corre de nuestra cuenta, sin tarjeta. Planes y
            límites en{" "}
            <Link href="/es/pricing" className={link}>precios</Link>.
          </p>
          <Actions>
            <Button href="https://my.sealmetrics.com/register">Abrir mi cuenta gratis</Button>
            <Button href="/es/demo" variant="ghost-light">Reserva una demo</Button>
          </Actions>
        </div>
      </section>
    </V5Page>
  );
}
