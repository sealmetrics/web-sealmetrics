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

/** Edición en español de /alternatives/piwik-pro; fuentes y brief en esa página. */

const URL = "/es/alternatives/piwik-pro";
const HEADLINE = "Alternativas a Piwik PRO: cuándo cambiar y a qué (2026)";
const DESCRIPTION =
  "Alternativas a Piwik PRO para empresas europeas: Matomo, Sealmetrics, Adobe, Piano, GA4, Plausible y Simple Analytics, con datos fechados de cada fabricante.";
const SOCIAL =
  "Por qué hay equipos que miran más allá de Piwik PRO, qué se pierde con cada alternativa y cuándo Piwik PRO sigue siendo la opción adecuada.";

export const metadata: Metadata = {
  title: "Alternativas a Piwik PRO: cuándo cambiar y a qué",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
    type: "article",
    images: [ogImage("/es/alternatives/piwik-pro/")],
    url: "https://sealmetrics.com/es/alternatives/piwik-pro/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: SOCIAL,
    images: [ogImage("/es/alternatives/piwik-pro/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/alternatives/piwik-pro/",
    languages: getAlternatesEs("/alternatives/piwik-pro"),
  },
};

const TABLE: AlternativeKey[] = [
  "piwik-pro",
  "matomo",
  "sealmetrics",
  "adobe-analytics",
  "piano-analytics",
  "google-analytics-4",
  "plausible",
  "simple-analytics",
];
const LIST: AlternativeKey[] = TABLE.filter((k) => k !== "piwik-pro");

const FAQ = [
  {
    question: "¿Cuáles son las mejores alternativas a Piwik PRO?",
    answer:
      "Depende de por qué te vas. Para seguir en una suite que puedes alojar tú, Matomo. Para pasar a otra suite enterprise, Adobe Analytics o Piano Analytics. Para medir sin depender del consentimiento y atribuir ingresos por canal, Sealmetrics. Para cifras de tráfico sencillas, Plausible o Simple Analytics. GA4 con Consent Mode es la opción gratuita, con los datos guardados fuera de la UE.",
  },
  {
    question: "¿Hay alguna alternativa a Piwik PRO que mida a quien rechaza las cookies?",
    answer:
      "Sealmetrics mide igual al visitante que rechaza el banner que al que acepta, porque no guarda nada en el dispositivo; está diseñado para no necesitar consentimiento, y si la exención se aplica lo decide cada autoridad (en Alemania no está resuelto). Plausible y Simple Analytics también cuentan visitas sin cookies, con informes más sencillos. El propio Piwik PRO puede recoger datos anónimos de quien rechaza, con menos detalle.",
  },
  {
    question: "¿Qué pierde Piwik PRO cuando el visitante no da su consentimiento?",
    answer:
      "Según su centro de ayuda (artículo modificado por última vez el 19 de octubre de 2026, consultado el 5 de diciembre de 2026), los datos anónimos de quien rechaza conservan la ubicación solo a nivel de país y continente y pierden la distinción entre visitantes nuevos y recurrentes. Con solo el hash de sesión de 30 minutos, la atribución por canal es de último clic. Con las cookies de visitante y el hash de sesión desactivados, cada evento cuenta como una sesión nueva y no hay atribución por canal.",
  },
  {
    question: "¿Es Matomo una buena alternativa a Piwik PRO?",
    answer:
      "Para equipos que quieren código abierto o control total del alojamiento, sí: Matomo tiene informes sin muestreo, gestor de etiquetas y seis modelos de atribución, y Matomo Cloud se aloja en Fráncfort. Usa cookies por defecto, no tiene gestor de consentimiento propio y su configuración exenta según la CNIL elimina los parámetros de campaña y limita los informes de eCommerce, así que el dilema del consentimiento es parecido al de Piwik PRO.",
  },
  {
    question: "¿Qué alternativas a Piwik PRO guardan los datos solo en la UE?",
    answer:
      "A 5 de diciembre de 2026: Sealmetrics (Dublín), Matomo Cloud (Fráncfort) o Matomo en tu propio servidor, Plausible (Alemania y Finlandia), Simple Analytics (Países Bajos) y Piano Analytics (UE por defecto, con opción de EE. UU. o Asia-Pacífico). Adobe Analytics procesa en EE. UU., Londres o Singapur, y GA4 no ofrece almacenamiento solo en la UE. El plan Business de Piwik PRO se aloja en Suecia.",
  },
  {
    question: "¿Cómo se compara el precio de Piwik PRO con sus alternativas?",
    answer:
      "Precios consultados el 5 de diciembre de 2026 en la web de cada fabricante: Piwik PRO Business desde 36 € al mes por 2M de acciones y Enterprise desde 366 € al mes con facturación anual; Matomo Cloud desde 22 €; Plausible desde 9 €; Simple Analytics desde 20 €; Sealmetrics gratis el primer millón de eventos y desde 499 € al mes en Growth con facturación anual; GA4 gratis. Adobe Analytics, Piano Analytics y Analytics 360 solo dan precio bajo presupuesto.",
  },
  {
    question: "¿Puedo quedarme con el gestor de etiquetas o de consentimiento de Piwik PRO y usar otra herramienta de analítica?",
    answer:
      "Sí. El Tag Manager y el gestor de consentimiento de Piwik PRO vienen con sus planes, así que conservarlos supone mantener una suscripción a Piwik PRO junto a la nueva herramienta. Sealmetrics no tiene gestor de etiquetas ni de consentimiento propios, así que convive con ellos; su píxel va fuera del gestor de consentimiento, en la plantilla base, no en la categoría de analítica.",
  },
  {
    question: "¿Cuándo sigue siendo Piwik PRO la opción adecuada?",
    answer:
      "Cuando necesitas análisis a nivel de visitante, usas la suite completa incluida la activación de datos, necesitas una nube privada o un centro de datos concreto, o quieres varios modelos de atribución para quien da su consentimiento. Piwik PRO hace estas cosas y las alternativas que miden sin consentimiento, Sealmetrics incluida, deliberadamente no.",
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
  giveUp,
  children,
}: {
  n: number;
  id: AlternativeKey;
  bestFor: React.ReactNode;
  giveUp: React.ReactNode;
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
          <dt className={label}>Qué pierdes frente a Piwik PRO</dt>
          <dd className="mt-1">{giveUp}</dd>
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
      <Breadcrumbs items={[{ label: "Alternativas a Piwik PRO" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Alternativas a Piwik PRO", url: URL }])} />
      <JsonLd
        data={comparisonPageSchema({
          name: HEADLINE,
          description: DESCRIPTION,
          url: URL,
          competitor: competitor("piwik-pro"),
          datePublished: CHECKED_ON,
          dateModified: CHECKED_ON,
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" },
          criteria: [
            "Qué pasa con el visitante que rechaza el banner de cookies",
            "Dónde se guardan y procesan los datos",
            "Alcance del producto: analítica, gestor de etiquetas, gestor de consentimiento, CDP",
            "Modelos de atribución",
            "Retención de datos",
            "Exportación: BigQuery, almacén de datos y API",
            "Precio publicado",
          ],
        })}
      />
      <JsonLd
        data={itemListSchema({
          name: "Alternativas a Piwik PRO",
          description: "Siete alternativas a Piwik PRO, agrupadas por el motivo por el que un equipo lo deja.",
          url: URL,
          items: LIST.map((k) => {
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
              Para equipos que usan Piwik PRO, o lo tienen en la lista de candidatos, y
              quieren saber qué más encaja y qué se pierde con cada opción. Por{" "}
              <Link href="/es/authors/rafa-jimenez" className={link}>Rafa Jiménez</Link>, fundador
              de Sealmetrics. Datos de cada fabricante comprobados el{" "}
              <time dateTime={CHECKED_ON}>5 de diciembre de 2026</time>.
            </p>
          </header>

          <QuickAnswer label="Respuesta rápida">
            <p>
              La alternativa adecuada a Piwik PRO depende de por qué te vas. Para seguir
              en una suite que puedes alojar tú, Matomo. Para otra suite enterprise, Adobe
              Analytics o Piano Analytics. Para medir sin depender del consentimiento y
              atribuir ingresos por canal, Sealmetrics. Para cifras de tráfico sencillas,
              Plausible o Simple Analytics. Piwik PRO sigue siendo más fuerte en análisis a
              nivel de visitante y activación de datos.
            </p>
          </QuickAnswer>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink">
            <p>
              Sealmetrics publica esta página y es una de las alternativas, así que lee
              nuestra entrada sabiéndolo. Está escrita para que te sirva aunque elijas
              otra herramienta: cada dato sobre Piwik PRO y el resto sale de la web del
              propio fabricante, enlazada bajo la tabla, con la fecha en que la leímos.
            </p>

            <h2 className={h2}>Por qué hay equipos que miran más allá de Piwik PRO</h2>
            <p>
              Piwik PRO es una suite sólida, y la mayoría de los equipos que la dejan no lo
              hacen por la analítica. Se repiten tres motivos.
            </p>
            <ul className={dashList}>
              <li>
                <strong>El precio en la renovación.</strong> Business empieza en 36 € al
                mes por 2M de acciones; Enterprise, en 366 € al mes con facturación anual,
                por tramos de volumen. Al renovar, los equipos lo comparan con lo que de
                verdad usan.
              </li>
              <li>
                <strong>El alcance de la suite.</strong> Todos los planes incluyen
                analítica, Tag Manager, Data Activation y un{" "}
                <Link href="/es/glossary/consent-management-platform" className={link}>gestor de consentimiento</Link>.
                Un equipo que solo usa los informes paga, y mantiene, todo lo demás.
              </li>
              <li>
                <strong>Los visitantes que no dan su consentimiento.</strong> Piwik PRO
                usa cookies de visitante por defecto, así que necesita consentimiento. Su
                centro de ayuda (artículo modificado por última vez el 19 de octubre de
                2026) documenta qué conservan los modos de privacidad: los datos anónimos de
                quien rechaza tienen la ubicación a nivel de país y no distinguen visitantes
                nuevos y recurrentes; con solo el hash de sesión de 30 minutos, la
                atribución por canal es de último clic; y con las cookies de visitante y el
                hash de sesión desactivados, cada evento cuenta como una sesión nueva y no
                hay atribución por canal.
              </li>
            </ul>
            <p>
              Nada de esto hace que Piwik PRO incumpla la normativa ni que sea peor: su
              cumplimiento, como el de cualquier herramienta, depende de cómo se configure.
              Sí significa que el modo que elijas decide cuánto de tus informes de campañas
              sobrevive al banner. No publicamos un porcentaje para Piwik PRO, porque no lo
              hemos medido en paralelo con Sealmetrics en la web de un cliente.
            </p>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <h2 className={`${h2} max-w-[760px] mx-auto`}>Tabla comparativa</h2>
          <AlternativesTable
            locale="es"
            caption="Piwik PRO y siete alternativas comparadas."
            tools={TABLE}
            columns={["consent", "location", "scope", "attribution", "retention", "export", "price"]}
          />
        </div>

        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink">
            <h2 className={h2}>Las alternativas</h2>
            <p>
              Agrupadas por el motivo por el que un equipo deja Piwik PRO, no en un
              ranking. Cada entrada dice para quién encaja, qué pierdes frente a Piwik PRO
              y el precio publicado.
            </p>

            <Tool
              n={1}
              id="matomo"
              bestFor={
                <>
                  Equipos que quieren seguir en una suite de analítica completa, con código
                  abierto y la opción de alojarla ellos mismos, a un precio de entrada menor.
                </>
              }
              giveUp={
                <>
                  El gestor de consentimiento (Matomo se integra con los de terceros) y el
                  módulo de activación de datos. El dilema del consentimiento es parecido:
                  cookies por defecto, y la configuración exenta según la CNIL elimina los
                  parámetros de campaña y limita el eCommerce. Alojarlo tú significa
                  mantener el servidor.
                </>
              }
            >
              <p>
                El cambio más parecido: informes sin muestreo, Tag Manager, seis modelos de
                atribución y Matomo Cloud alojado en Fráncfort. Los modos de consentimiento
                se comparan en{" "}
                <Link href="/es/vs/matomo" className={link}>Sealmetrics vs Matomo</Link>.
              </p>
            </Tool>

            <Tool
              n={2}
              id="sealmetrics"
              bestFor={
                <>
                  Equipos de eCommerce y captación de leads en Europa que usan Piwik PRO
                  sobre todo para informes de campañas e ingresos y quieren que incluyan a
                  quien rechaza el banner.
                </>
              }
              giveUp={
                <>
                  Análisis a nivel de visitante, visitantes recurrentes, multidispositivo,
                  atribución multi-touch y activación de datos: Sealmetrics no los hace. No
                  hay gestor de etiquetas ni de consentimiento, ni importación de costes de
                  anuncios, así que tampoco ROAS. El identificador de sesión es un hash de
                  características del navegador que nuestra propia documentación llama
                  técnicamente una huella del dispositivo; nunca se escribe en el
                  dispositivo y cambia de clave cada día, y si eso está exento lo decide tu
                  autoridad. Hoy no tenemos certificación ISO 27001 ni SOC 2.
                </>
              }
            >
              <p>
                Es la nuestra, tenlo en cuenta. Sealmetrics es{" "}
                <Link href="/es/glossary/cookieless-analytics" className={link}>analítica sin cookies</Link>{" "}
                diseñada para no necesitar consentimiento: sin cookies y sin guardar nada en
                el dispositivo, así que quien rechaza el banner se trata igual que quien
                acepta. Los datos están seudonimizados, no son anónimos, y la exención
                depende de cada autoridad: España, Francia, Italia y Reino Unido la admiten
                con condiciones y en Alemania no está resuelto (más detalle en{" "}
                <Link href="/es/gdpr-analytics" className={link}>nuestra guía para la revisión del DPO</Link>).
                Los datos de visitantes se alojan y procesan solo en Dublín (
                <Link href="/es/glossary/analytics-data-residency" className={link}>residencia de datos</Link>),
                los informes no se muestrean, la retención es de 24 meses y los ingresos se
                atribuyen a canal y campaña por último clic en cada sesión. Todos los planes
                incluyen{" "}
                <Link href="/es/integrations/bigquery" className={link}>exportación a BigQuery</Link>,
                API REST, un servidor MCP alojado de solo lectura, usuarios y webs ilimitados
                y el DPA.
              </p>
            </Tool>

            <Tool
              n={3}
              id="adobe-analytics"
              bestFor={
                <>
                  Grandes organizaciones que pasan a una suite mayor, con analistas en
                  plantilla y otros productos de Adobe Experience Cloud.
                </>
              }
              giveUp={
                <>
                  El procesamiento solo en la UE (Adobe procesa en EE. UU., Londres o
                  Singapur), un precio publicado y un gestor de consentimiento incluido.
                  Real-Time CDP es un producto aparte.
                </>
              }
            >
              <p>
                Once modelos de atribución y retención por defecto de 25 meses, ampliable.
                Tiene su propia página de{" "}
                <Link href="/alternatives/adobe-analytics" className={link}>alternativas a Adobe Analytics</Link>{" "}
                (en inglés).
              </p>
            </Tool>

            <Tool
              n={4}
              id="piano-analytics"
              bestFor={
                <>
                  Grupos de medios y contenidos que quieren una suite enterprise con datos
                  sin muestreo, alojamiento en la UE por defecto y un modo exento
                  documentado.
                </>
              }
              giveUp={
                <>
                  Un precio publicado, y gestor de etiquetas y de consentimiento incluidos.
                  El modo exento requiere un anexo al DPA y oculta el ID de visitante, y la
                  propia Piano dice que en general el banner sigue siendo necesario.
                </>
              }
            />

            <Tool
              n={5}
              id="google-analytics-4"
              bestFor={
                <>
                  Equipos cuyo marketing gira en torno a las pujas de Google Ads y que
                  aceptan el modelado de Consent Mode para quien rechaza.
                </>
              }
              giveUp={
                <>
                  El almacenamiento solo en la UE y los datos observados de quien rechaza:
                  el modo avanzado de Consent Mode envía pings sin cookies que Google usa
                  para modelar el hueco. En la versión gratuita, los datos a nivel de
                  usuario se guardan 2 o 14 meses.
                </>
              }
            >
              <p>
                Gratis, con Google Tag Manager como producto aparte. El panorama completo
                está en{" "}
                <Link href="/es/alternatives/google-analytics" className={link}>alternativas a Google Analytics</Link>.
              </p>
            </Tool>

            <Tool
              n={6}
              id="plausible"
              bestFor={<>Webs de contenido y marketing que solo necesitan un panel de tráfico sencillo, sin cookies y alojado en la UE.</>}
              giveUp={
                <>
                  Casi toda la suite: sin gestor de etiquetas ni de consentimiento, sin datos
                  a nivel de visitante, sin nuevos frente a recurrentes y sin exportación
                  nativa a BigQuery. La atribución de ingresos está en su plan Business.
                </>
              }
            />

            <Tool
              n={7}
              id="simple-analytics"
              bestFor={<>Equipos que quieren contar tráfico sin cookies y solo en la UE, y nada más.</>}
              giveUp={
                <>
                  El seguimiento de ingresos (no lo encontramos en su web), la atribución
                  entre visitas y los módulos de la suite.
                </>
              }
            />

            <h2 className={h2}>Quedarte con una parte de Piwik PRO</h2>
            <p>
              Cambiar de analítica no obliga a cambiarlo todo. Si tu equipo depende del Tag
              Manager o del gestor de consentimiento de Piwik PRO, puedes conservarlos y
              medir con otra herramienta; como esos módulos vienen con los planes de Piwik
              PRO, eso supone mantener la suscripción junto a la nueva herramienta.
              Sealmetrics no tiene gestor de etiquetas ni de consentimiento propios, así que
              convive con cualquiera de los dos. Una regla importa: su píxel va fuera del
              gestor de consentimiento, en la plantilla base, no en la categoría de
              analítica, o solo verá a quien acepta.
            </p>

            <h2 className={h2}>Cuándo quedarte en Piwik PRO</h2>
            <p>
              Quédate si necesitas análisis a nivel de visitante, como perfiles o la
              distinción entre nuevos y recurrentes; si usas la suite completa, incluida la
              activación de datos para audiencias; si necesitas una nube privada o un centro
              de datos concreto; o si varios modelos de atribución sobre el tráfico con
              consentimiento te importan más que los informes de campañas de quien rechaza.
              Piwik PRO hace estas cosas, y Sealmetrics deliberadamente no.
            </p>

            <h2 className={h2}>Cómo evaluar un cambio</h2>
            <p>
              Pon la candidata en paralelo con Piwik PRO durante 30 días. Compara las dos
              con los pedidos de tu tienda o los leads de tu CRM, canal a canal, y fíjate en
              cuántas sesiones atribuye cada una a campañas de pago. Antes de firmar, pide a
              tu DPO que revise la configuración con{" "}
              <Link href="/es/gdpr-analytics" className={link}>las preguntas de una revisión del DPO</Link>.
              La comparativa detallada está en{" "}
              <Link href="/es/vs/piwik-pro" className={link}>Sealmetrics vs Piwik PRO</Link>, y la
              vista a tres con GA4 en{" "}
              <Link href="/es/blog/ga4-vs-piwik-pro-vs-sealmetrics" className={link}>GA4 vs Piwik PRO vs Sealmetrics</Link>.
            </p>
          </div>

          <FaqSection items={FAQ} locale="es" heading="Preguntas sobre alternativas a Piwik PRO" />
        </div>
      </article>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-ink leading-[1.25] mb-4">
            Compáralo con Piwik PRO en tu propio tráfico
          </h2>
          <p className="text-[1.05rem] leading-[1.8] text-ink">
            Pon Sealmetrics en paralelo con Piwik PRO durante 30 días y contrasta los dos
            con tus pedidos. El primer millón de eventos corre de nuestra cuenta, sin
            tarjeta. Planes y límites en{" "}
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
