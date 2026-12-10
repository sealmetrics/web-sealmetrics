import Link from "next/link";
import { V5Page } from "@/components/v5";
import { SignalAnswer } from "@/components/v4/SignalAnswer";
import { productAnswer, pillarAnswerLabel } from "@/lib/content/pillar-answers";

type Locale = "en" | "es";

const reports = {
  en: [
    ["01", "Overview", "Headline totals and the timestamp of the last observed hit."],
    ["02", "Evolution", "Metrics over time, with period-against-period context."],
    ["03", "Sources", "Channel, campaign and referrer totals from cookieless, aggregate measurement."],
    ["04", "Pages", "Pageviews, landing pages and content groups."],
    ["05", "Conversions", "Conversions, microconversions and last-click revenue by channel."],
    ["06", "Funnel", "Step-level drop-off without sampling thresholds."],
    ["07", "Geography", "Country-level totals derived without storing IP addresses."],
    ["08", "Devices", "Device, browser and operating-system totals."],
    ["09", "Properties", "Products, baskets, AOV and your own event properties."],
  ],
  es: [
    ["01", "Overview", "Totales de cabecera y momento del último hit observado."],
    ["02", "Evolución", "Métricas en el tiempo, con contexto periodo contra periodo."],
    ["03", "Fuentes", "Canal, campaña y referrer a partir de una medición agregada y sin cookies."],
    ["04", "Páginas", "Pageviews, landing pages y agrupaciones de contenido."],
    ["05", "Conversiones", "Conversiones, microconversiones e ingresos last-click por canal."],
    ["06", "Embudo", "Abandono por paso sin umbrales de muestreo."],
    ["07", "Geografía", "Totales por país sin almacenar direcciones IP."],
    ["08", "Dispositivos", "Totales por dispositivo, navegador y sistema operativo."],
    ["09", "Propiedades", "Productos, carritos, AOV y tus propias propiedades de evento."],
  ],
} as const;

const copy = {
  en: {
    home: "Home",
    breadcrumb: "Product",
    eyebrow: "Product · verified analytics for AI agents",
    heroLine1: "Your agents act on",
    heroLine2: "what they read.",
    heroOutline: "Make it measured, not modeled.",
    heroBody:
      "Sealmetrics measures visitors whether or not they accept cookies, updates in minutes and lets you check every figure against your own orders. Reports for your team, the MCP server and the API for your agents, one EU-hosted platform. No sampling, no modeling.",
    heroConsent: "When consent applies",
    heroLink: "Inspect the four layers",
    howLink: "See how measurement works",
    heroProof: "Cookies or not, measured · checked against your sales · updated in minutes · EU-hosted",
    boardTop: "Platform signal map",
    boardLive: "Defined inputs",
    boardLayers: [
      ["01 / Capture", "Eligible aggregate events", "Observed"],
      ["02 / Attribute", "Revenue under a declared model", "Reconciled"],
      ["03 / Understand", "Nine reports + MCP", "Grounded"],
      ["04 / Activate", "API · MCP · BigQuery", "Portable"],
    ],
    boardFoot: "One evidence chain · from event to decision",
    problemTag: "The problem before the product",
    problemTitle: <>Four systems can agree on the meeting.<br /><em>They still disagree on the number.</em></>,
    problemBody:
      "GA4, ad platforms, your agency report and the CRM can each be internally consistent while measuring a different slice of reality. The cost appears when budget decisions depend on a baseline nobody can reconcile.",
    // Each problem links to the landing written for it (Phase 2 of
    // CONTENT-PLAN-PROBLEM-POSITIONING.md): the buyer enters through the
    // problem, the product page is where the four meet.
    problems: [
      ["The Direct bucket", "Consent-shaped visits lose acquisition context, so productive campaigns can reappear as Direct or none.", "When GA4 does not reflect reality", "/complete-data/"],
      ["The Meta paradox", "The pixel reports 340 conversions. The CRM records 180. Both teams defend their own collection boundary.", "Which campaigns actually sell", "/use-cases/revenue-attribution/"],
      ["The reconciliation loop", "Marketing, finance and the agency spend another 90 minutes aligning totals instead of moving budget.", "One number for marketing and finance", "/use-cases/single-source-of-truth/"],
      ["The compliance question", "The DPO asks what the tag collects, where it goes and for how long. A banner is not an answer anyone can check.", "Evidence for your DPO", "/gdpr-analytics/"],
    ],
    definitionTag: "What Sealmetrics is",
    definitionLead: "Verified analytics, for your team and your agents.",
    definitionBefore: "Sealmetrics is a ",
    cookieless: "cookieless web analytics platform",
    definitionMiddle: " for eCommerce that measures traffic in aggregate and attributes revenue using ",
    lastClick: "last-click on aggregate data",
    definitionAfter: ". Designed with GDPR in mind (self-assessed, not certified), with visitor data hosted and processed in the EU.",
    definitionCaveat:
      "Verified means every figure can be checked against what your store records: over 48 days, Sealmetrics recorded 96.53% of Incapto's real Shopify revenue. Your agent can run that check for you.",
    definitionAction: "Book a measurement walkthrough",
    definitionPricing: "Review pricing",
    definitionEraBefore: "The architectural shift behind that claim — unmodeled data, no cookies, output an AI agent can read — is set out in ",
    definitionEraLink: "modern web analytics",
    definitionEraAfter: ".",
    layersTag: "Four layers · one evidence chain",
    layersTitle: <>From first signal to<br /><em>a decision you can defend.</em></>,
    layersBody:
      "Each layer uses the same defined inputs. That removes the hand-off where collection, attribution and reporting usually start telling different stories.",
    layers: [
      ["01", "Capture", "Cookieless aggregate measurement", "Observe eligible events without analytics cookies, persistent visitor IDs or stored fingerprints."],
      ["02", "Attribute", "Revenue under a declared model", "Connect recorded outcomes to channel, campaign and creative using last-click on aggregate data."],
      ["03", "Understand", "Reports plus your AI assistant", "Inspect nine reports, or ask your own AI assistant a plain-language question through the read-only MCP server."],
      ["04", "Activate", "API, MCP and BigQuery", "Move the same evidence into your warehouse, BI layer and supervised AI workflows."],
    ],
    featureTag: "The product, for real",
    featureTitle: <>Not another dashboard.<br /><em>A tighter evidence loop.</em></>,
    featureBody:
      "The interface is built around the decisions an eCommerce team has to make now: which channel deserves budget, where the funnel leaks and whether the reported revenue matches the store.",
    attributionTitle: "Revenue attribution that names its assumptions.",
    attributionBody:
      "Channel, campaign, ad set and creative totals use last-click on observed aggregate events. No per-user profile is needed to rank recorded outcomes.",
    lensTitle: "Your agents read the same numbers your team does.",
    lensBody:
      "Connect Claude, ChatGPT or another MCP client to the read-only MCP server and ask why revenue moved or which products leak value. Every tool carries its definition, so the answer can be checked before it moves spend.",
    apiTitle: "Your data leaves through documented doors.",
    apiBody:
      "Use the REST API, the native BigQuery export or the read-only MCP server. Each one reads the same metric definitions as the reports.",
    reportsTag: "Nine core reports",
    reportsTitle: <>Every report uses<br /><em>the same inputs.</em></>,
    reportsBody:
      "Sources, pages, funnels and revenue do not live in separate products. The API, the BigQuery export and the MCP server read these same reports, not an invented tenth source of truth.",
    proofTag: "Published customer evidence",
    proofTitle: <>Checked against real bookings<br /><em>and real orders.</em></>,
    proofBody:
      "Palladium Hotel Group and Dreamplace Hotels compared Sealmetrics with their previous measurement and published the figures. Incapto checked it against its Shopify orders: 96.53% of real revenue recorded.",
    palladiumStats: [
      ["40%", "of inbound traffic previously had no attribution"],
      ["35%", "of GA4 bookings had no channel assigned"],
      ["+165%", "Display Cost-per-Search on DV360 after the change"],
    ],
    dreamStats: [
      ["+30%", "more traffic measured than Google Analytics"],
      ["15–20%", "more sales attributed, reconciled against the CRM"],
    ],
    palladiumQuote: "The data Sealmetrics delivers is agnostic, unbiased and neutral. There is no black box.",
    dreamQuote: "It is the tool that gives us the real data — and the one we make decisions with.",
    caseLink: "Read the full case",
    integrationsTag: "Direct connectors and open interfaces",
    integrationsTitle: <>Keep the stack.<br /><em>Replace the missing evidence.</em></>,
    integrationsBody:
      "Start with a native commerce connector where available, or implement the documented event contract. Keep GA4 during the comparison period and change the stack only after the backend confirms the result.",
    integrationsLink: "See all integrations",
    finalTag: "Check it yourself",
    finalTitle: <>Run it next to your current stack.<br /><em>Let your orders decide.</em></>,
    finalBody:
      "Run Sealmetrics beside the current stack, define the same events and compare both reported totals with the revenue your store recorded.",
    finalPrimary: "Book a measurement walkthrough",
    finalSecondary: "Start free",
    finalProof: "Keep your current stack · compare the same period · decide from backend evidence",
    illustrative: "Illustrative data · not a live account",
  },
  es: {
    home: "Inicio",
    breadcrumb: "Producto",
    eyebrow: "Producto · analítica verificada para agentes de IA",
    heroLine1: "Tus agentes actúan",
    heroLine2: "con lo que leen.",
    heroOutline: "Que sea medido, no modelado.",
    heroBody:
      "Sealmetrics mide a tus visitantes acepten o no las cookies, se actualiza en minutos y te deja cotejar cada cifra con tus propios pedidos. Informes para tu equipo, el servidor MCP y la API para tus agentes, en una plataforma alojada en la UE. Sin muestreo ni modelado.",
    heroConsent: "Cuándo se aplica el consentimiento",
    heroLink: "Revisa las cuatro capas",
    howLink: "Mira cómo funciona la medición",
    heroProof: "Con o sin cookies, medido · cotejado con tus ventas · actualizado en minutos · alojado en la UE",
    boardTop: "Mapa de señales de la plataforma",
    boardLive: "Inputs definidos",
    boardLayers: [
      ["01 / Captura", "Eventos agregados elegibles", "Observado"],
      ["02 / Atribuye", "Ingresos bajo un modelo declarado", "Conciliado"],
      ["03 / Entiende", "Nueve informes + MCP", "Anclado"],
      ["04 / Activa", "API · MCP · BigQuery", "Portable"],
    ],
    boardFoot: "Una cadena de evidencia · del evento a la decisión",
    problemTag: "El problema antes del producto",
    problemTitle: <>Cuatro sistemas pueden coincidir en la reunión.<br /><em>Siguen sin coincidir en el número.</em></>,
    problemBody:
      "GA4, las plataformas publicitarias, el informe de agencia y el CRM pueden ser coherentes internamente y medir porciones distintas de la realidad. El coste aparece cuando el presupuesto depende de una base que nadie consigue conciliar.",
    problems: [
      ["El cubo Direct", "Las visitas condicionadas por consentimiento pierden contexto de adquisición y campañas productivas reaparecen como Direct o none.", "Cuando GA4 no refleja la realidad", "/es/complete-data/"],
      ["La paradoja de Meta", "El píxel informa de 340 conversiones. El CRM registra 180. Cada equipo defiende su propio límite de captura.", "Qué campañas venden de verdad", "/es/use-cases/revenue-attribution/"],
      ["El bucle de conciliación", "Marketing, finanzas y agencia gastan otros 90 minutos alineando totales en vez de mover presupuesto.", "Una cifra para marketing y finanzas", "/es/use-cases/single-source-of-truth/"],
      ["La pregunta de cumplimiento", "El DPO pregunta qué recoge la etiqueta, adónde va y cuánto se guarda. Un banner no es una respuesta que se pueda comprobar.", "La evidencia para tu DPO", "/es/gdpr-analytics/"],
    ],
    definitionTag: "Qué es Sealmetrics",
    definitionLead: "Analítica verificada, para tu equipo y para tus agentes.",
    definitionBefore: "Sealmetrics es una ",
    cookieless: "plataforma de analítica web sin cookies",
    definitionMiddle: " para eCommerce que mide el tráfico de forma agregada y atribuye ingresos mediante ",
    lastClick: "last-click sobre datos agregados",
    definitionAfter: ". Diseñada para cumplir el RGPD (autoevaluado, no certificado), con los datos de visitantes alojados y procesados en la UE.",
    definitionCaveat:
      "Verificada significa que cada cifra se puede cotejar con lo que registra tu tienda: en 48 días, Sealmetrics registró el 96,53 % de la facturación real de Shopify de Incapto. Tu agente puede hacer esa comprobación por ti.",
    definitionAction: "Reserva una revisión de medición",
    definitionPricing: "Consulta precios",
    definitionEraBefore: "El cambio de arquitectura detrás de esa afirmación — dato sin modelar, sin cookies, con una salida que un agente de IA puede leer — está explicado en ",
    definitionEraLink: "analítica web moderna",
    definitionEraAfter: ".",
    layersTag: "Cuatro capas · una cadena de evidencia",
    layersTitle: <>De la primera señal a<br /><em>una decisión defendible.</em></>,
    layersBody:
      "Cada capa utiliza los mismos inputs definidos. Así desaparece el punto donde captura, atribución y reporting suelen empezar a contar historias distintas.",
    layers: [
      ["01", "Captura", "Medición agregada sin cookies", "Observa eventos elegibles sin cookies analíticas, identificadores persistentes ni huellas guardadas."],
      ["02", "Atribuye", "Ingresos bajo un modelo declarado", "Conecta resultados registrados con canal, campaña y creatividad mediante last-click sobre datos agregados."],
      ["03", "Entiende", "Informes y tu asistente de IA", "Revisa nueve informes o pregunta en lenguaje natural a tu propio asistente de IA a través del servidor MCP de solo lectura."],
      ["04", "Activa", "API, MCP y BigQuery", "Lleva la misma evidencia a tu warehouse, BI y flujos de IA supervisados."],
    ],
    featureTag: "El producto, de verdad",
    featureTitle: <>No es otro dashboard.<br /><em>Es un circuito de evidencia más corto.</em></>,
    featureBody:
      "La interfaz se organiza alrededor de las decisiones que un equipo eCommerce debe tomar ahora: qué canal merece presupuesto, dónde pierde el embudo y si los ingresos reportados cuadran con la tienda.",
    attributionTitle: "Atribución de ingresos que declara sus supuestos.",
    attributionBody:
      "Los totales por canal, campaña, ad set y creatividad usan last-click sobre eventos agregados observados. No hace falta un perfil individual para ordenar resultados registrados.",
    lensTitle: "Tus agentes leen las mismas cifras que tu equipo.",
    lensBody:
      "Conecta Claude, ChatGPT u otro cliente MCP al servidor MCP de solo lectura y pregunta por qué se movieron los ingresos o qué productos pierden valor. Cada herramienta lleva su definición, así que la respuesta se puede comprobar antes de mover inversión.",
    apiTitle: "Tus datos salen por puertas documentadas.",
    apiBody:
      "Usa la API REST, el export nativo a BigQuery o el servidor MCP de solo lectura. Todos leen las mismas definiciones de métrica que los informes.",
    reportsTag: "Nueve informes core",
    reportsTitle: <>Cada informe utiliza<br /><em>los mismos inputs.</em></>,
    reportsBody:
      "Fuentes, páginas, embudos e ingresos no viven en productos separados. La API, el export a BigQuery y el servidor MCP leen esos mismos informes, no una décima fuente de verdad inventada.",
    proofTag: "Evidencia publicada por clientes",
    proofTitle: <>Cotejado con reservas reales<br /><em>y pedidos reales.</em></>,
    proofBody:
      "Palladium Hotel Group y Dreamplace Hotels compararon Sealmetrics con su medición anterior y publicaron las cifras. Incapto lo cotejó con sus pedidos de Shopify: el 96,53 % de la facturación real, registrada.",
    palladiumStats: [
      ["40%", "del tráfico entrante no tenía atribución"],
      ["35%", "de las reservas en GA4 no tenían canal asignado"],
      ["+165%", "Coste por Búsqueda en Display en DV360 después"],
    ],
    dreamStats: [
      ["+30%", "más tráfico medido que Google Analytics"],
      ["15–20%", "más ventas atribuidas, conciliadas contra el CRM"],
    ],
    palladiumQuote: "Los datos que da Sealmetrics son agnósticos, no están sesgados y son neutrales. No hay caja negra.",
    dreamQuote: "Es la herramienta que nos da el dato real — y con la que tomamos decisiones.",
    caseLink: "Lee el caso completo",
    integrationsTag: "Conectores directos e interfaces abiertas",
    integrationsTitle: <>Conserva el stack.<br /><em>Sustituye la evidencia que falta.</em></>,
    integrationsBody:
      "Empieza con un conector de comercio nativo cuando exista o implementa el contrato de eventos documentado. Mantén GA4 durante la comparación y cambia el stack sólo cuando el backend confirme el resultado.",
    integrationsLink: "Ver todas las integraciones",
    finalTag: "Compruébalo tú",
    finalTitle: <>Ponlo junto a tu stack actual.<br /><em>Que decidan tus pedidos.</em></>,
    finalBody:
      "Ejecuta Sealmetrics junto al stack actual, define los mismos eventos y compara ambos totales con los ingresos que registró tu tienda.",
    finalPrimary: "Reserva una revisión de medición",
    finalSecondary: "Empieza gratis",
    finalProof: "Conserva tu stack · compara el mismo periodo · decide con evidencia del backend",
    illustrative: "Datos ilustrativos · no es una cuenta real",
  },
} as const;

const integrations = ["Shopify", "WooCommerce", "Magento", "PrestaShop", "OpenCart", "WordPress", "Next.js", "React", "BigQuery", "MCP server", "REST API", "Webhooks"];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function ProductSignal({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const prefix = locale === "es" ? "/es" : "";
  const glossaryCookieless = locale === "es" ? "/es/glossary/cookieless-analytics/" : "/glossary/cookieless-analytics/";
  const glossaryAttribution = locale === "es" ? "/es/glossary/revenue-attribution/" : "/glossary/last-click-attribution/";

  return (
    <V5Page className="sig-product-page">
      <section className="sig-product-hero">
        <div className="sig-product-hero-copy">
          <nav className="sig-product-breadcrumbs" aria-label="Breadcrumb">
            <Link href={`${prefix}/`}>{t.home}</Link><span aria-hidden="true">/</span><span>{t.breadcrumb}</span>
          </nav>
          <p className="sig-product-eyebrow"><span>{t.eyebrow}</span></p>
          <h1>{t.heroLine1}<br />{t.heroLine2}<br /><em>{t.heroOutline}</em></h1>
          <p className="sig-product-hero-body">{t.heroBody} <Link href={locale === "es" ? "/es/cuando-hace-falta-consentimiento/" : "/when-is-consent-required/"}>{t.heroConsent}</Link>.</p>
          <div data-md="skip" className="sig-product-hero-actions">
            <a className="sig-product-button sig-product-button-acid" href="#architecture">{t.heroLink} <Arrow /></a>
            <Link className="sig-product-text-link" href={`${prefix}/how-it-works/`}>{t.howLink} <span aria-hidden="true">→</span></Link>
          </div>
          <p className="sig-product-micro">{t.heroProof}</p>
        </div>

        <div className="sig-product-board" aria-label={t.boardTop}>
          <div className="sig-product-module-top"><span>{t.boardTop}</span><span className="sig-product-live"><i />{t.boardLive}</span></div>
          <div className="sig-product-layer-list">
            {t.boardLayers.map(([number, label, state]) => (
              <div key={number}>
                <span>{number}</span><strong>{label}</strong><b>{state}</b>
              </div>
            ))}
          </div>
          <div className="sig-product-board-foot">{t.boardFoot}</div>
        </div>
      </section>

      <section className="sig-product-problem">
        <div className="sig-product-section-head">
          <div><p className="sig-product-tag">{t.problemTag}</p><h2>{t.problemTitle}</h2></div>
          <p>{t.problemBody}</p>
        </div>
        <div className="sig-product-problem-grid">
          {t.problems.map(([title, body, linkLabel, href], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <Link className="sig-product-problem-link" href={href}>{linkLabel} <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="sig-product-definition">
        <div><p className="sig-product-tag sig-product-tag-light">{t.definitionTag}</p><h2>{t.definitionLead}</h2></div>
        <div>
          <p className="sig-product-definition-lead">
            {t.definitionBefore}<Link href={glossaryCookieless}>{t.cookieless}</Link>{t.definitionMiddle}<Link href={glossaryAttribution}>{t.lastClick}</Link>{t.definitionAfter}
          </p>
          <p>{t.definitionCaveat}</p>
          {/* /modern-analytics/ had no inbound link from anywhere on the site. */}
          <p>
            {t.definitionEraBefore}
            <Link href={`${prefix}/modern-analytics/`}>{t.definitionEraLink}</Link>
            {t.definitionEraAfter}
          </p>
          <div data-md="skip" className="sig-product-definition-actions">
            <Link className="sig-product-button sig-product-button-acid" href={`${prefix}/demo/`}>{t.definitionAction} <Arrow /></Link>
            <Link className="sig-product-dark-link" href={`${prefix}/pricing/`}>{t.definitionPricing} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="sig-product-layers" id="architecture">
        <div className="sig-product-section-head">
          <div><p className="sig-product-tag">{t.layersTag}</p><h2>{t.layersTitle}</h2></div>
          <p>{t.layersBody}</p>
        </div>
        <div className="sig-product-layer-grid">
          {t.layers.map(([number, verb, title, body]) => (
            <article key={number}><span>{number} / {verb}</span><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
      </section>

      <section className="sig-product-features">
        <div className="sig-product-section-head">
          <div><p className="sig-product-tag">{t.featureTag}</p><h2>{t.featureTitle}</h2></div>
          <p>{t.featureBody}</p>
        </div>
        <article className="sig-product-feature sig-product-feature-attribution">
          <div className="sig-product-feature-copy"><span>01 / ATTRIBUTION</span><h3>{t.attributionTitle}</h3><p>{t.attributionBody}</p></div>
          <div className="sig-product-attribution-board">
            <div className="sig-product-module-top"><span>REVENUE / LAST 30 DAYS</span><span>{t.illustrative}</span></div>
            {[["Organic", "€482K", 92], ["Meta Ads", "€331K", 64], ["Google Ads", "€248K", 48], ["Email", "€142K", 28], ["Direct", "€81K", 16]].map(([label, amount, width]) => (
              <div className="sig-product-bar" key={String(label)}><span>{label}</span><i><b style={{ width: `${width}%` }} /></i><strong>{amount}</strong></div>
            ))}
          </div>
        </article>

        <div className="sig-product-feature-grid">
          <article className="sig-product-feature-card sig-product-lens-card">
            <div className="sig-product-module-top"><span>02 / MCP · AI</span><span>DEFINED METRICS</span></div>
            <h3>{t.lensTitle}</h3><p>{t.lensBody}</p>
            <div className="sig-product-question"><span>GROWTH</span><b>{locale === "es" ? "¿Qué productos pierden ingresos?" : "Which products are leaking revenue?"}</b><p>{locale === "es" ? "El 77% de los carritos de e-bike premium no convierte. Revisa financiación en producto." : "77% of premium e-bike carts do not convert. Review product-level financing."}</p></div>
            <div className="sig-product-question"><span>COST</span><b>{locale === "es" ? "¿Dónde se quema presupuesto?" : "Where is budget being burned?"}</b><p>{locale === "es" ? "DemandGen: 9.230 clics, 2 ventas. Contrasta el gasto con PMax_Catalog." : "DemandGen: 9,230 clicks, 2 sales. Compare the spend with PMax_Catalog."}</p></div>
            <small>{t.illustrative}</small>
          </article>
          <article className="sig-product-feature-card sig-product-api-card">
            <div className="sig-product-module-top"><span>03 / ACTIVATE</span><span>API · MCP · BIGQUERY</span></div>
            <h3>{t.apiTitle}</h3><p>{t.apiBody}</p>
            <pre aria-label="Illustrative API response"><code>{`GET /v1/revenue?group=channel\n\n200 OK\n{\n  "model": "last_click",\n  "rows": 1284210,\n  "sampled": false\n}`}</code></pre>
            <small>{t.illustrative}</small>
          </article>
        </div>
      </section>

      <section className="sig-product-reports">
        <div className="sig-product-section-head">
          <div><p className="sig-product-tag">{t.reportsTag}</p><h2>{t.reportsTitle}</h2></div>
          <p>{t.reportsBody}</p>
        </div>
        <div className="sig-product-report-grid">
          {reports[locale].map(([number, title, body]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
      </section>

      <section className="sig-product-proof">
        <div className="sig-product-proof-copy"><p className="sig-product-tag sig-product-tag-light">{t.proofTag}</p><h2>{t.proofTitle}</h2><p>{t.proofBody}</p></div>
        <div className="sig-product-case-grid">
          <article>
            <span>PALLADIUM HOTEL GROUP</span>
            {t.palladiumStats.map(([number, label]) => <div className="sig-product-stat" key={number}><strong>{number}</strong><p>{label}</p></div>)}
            <blockquote>“{t.palladiumQuote}”</blockquote><cite>Toni Andújar · Digital & Direct Sales Director</cite>
            <Link href={`${prefix}/case-studies/palladium-hotel-group/`}>{t.caseLink} <Arrow /></Link>
          </article>
          <article>
            <span>DREAMPLACE HOTELS</span>
            {t.dreamStats.map(([number, label]) => <div className="sig-product-stat" key={number}><strong>{number}</strong><p>{label}</p></div>)}
            <blockquote>“{t.dreamQuote}”</blockquote><cite>Eduardo Martin · Analytics & Campaigns</cite>
            <Link href={`${prefix}/case-studies/dreamplace-hotels/`}>{t.caseLink} <Arrow /></Link>
          </article>
        </div>
      </section>

      <section className="sig-product-integrations">
        <div><p className="sig-product-tag">{t.integrationsTag}</p><h2>{t.integrationsTitle}</h2><p>{t.integrationsBody}</p><Link href={`${prefix}/integrations/`}>{t.integrationsLink} <Arrow /></Link></div>
        <div className="sig-product-integration-grid">{integrations.map((name) => <span key={name}>{name}</span>)}</div>
      </section>

      <SignalAnswer label={pillarAnswerLabel[locale]}>{productAnswer[locale]}</SignalAnswer>

      <section className="sig-product-final">
        <p className="sig-product-tag">{t.finalTag}</p><h2>{t.finalTitle}</h2><p>{t.finalBody}</p>
        <div data-md="skip"><Link className="sig-product-button sig-product-button-dark" href={`${prefix}/demo/`}>{t.finalPrimary} <Arrow /></Link><a className="sig-product-text-link" href="https://my.sealmetrics.com/register">{t.finalSecondary} <span aria-hidden="true">→</span></a></div>
        <small>{t.finalProof}</small>
      </section>
    </V5Page>
  );
}
