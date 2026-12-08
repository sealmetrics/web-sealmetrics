/**
 * Dated facts for the /alternatives/* listicles (Google Analytics, Piwik PRO).
 *
 * One record per tool, so that every alternatives page shows the same fact the
 * same way and a re-check updates every page at once. Identity (name, vendor
 * URL, Wikidata) stays in `competitors.ts`; this file holds what the tool does.
 *
 * Every competitor cell was read on the vendor's own site or help centre on
 * CHECKED_ON. The URLs are in `sources` and are printed under the table, so the
 * reader can verify them. No third-party price estimates: quote-only is written
 * as quote-only. Sealmetrics facts come from sealmetrics.com (pricing, docs,
 * when-is-consent-required) as summarised in the support knowledge base.
 *
 * Re-check before reusing a cell on a new page; vendors change these monthly.
 */

import type { CompetitorKey } from "./competitors";

export const CHECKED_ON = "2026-12-05";
export const CHECKED_ON_LABEL = { en: "5 December 2026", es: "5 de diciembre de 2026" } as const;

type Text = { en: string; es: string };

export type AlternativeKey =
  | "sealmetrics"
  | "piwik-pro"
  | "adobe-analytics"
  | "piano-analytics"
  | "matomo"
  | "etracker"
  | "plausible"
  | "fathom"
  | "simple-analytics"
  | "google-analytics-4";

export type Alternative = {
  key: AlternativeKey;
  /** Entity record in competitors.ts; absent for Sealmetrics itself. */
  competitor?: CompetitorKey;
  name: string;
  /** What happens to a visitor who rejects the cookie banner. */
  consent: Text;
  /** Where the data is stored and processed. */
  location: Text;
  sampling: Text;
  retention: Text;
  /** Revenue and channel attribution. */
  attribution: Text;
  /** Export: BigQuery, warehouse, API. */
  export: Text;
  price: Text;
  /** Product scope: analytics only, or tag manager, consent manager, CDP. */
  scope?: Text;
  sources: { label: string; url: string }[];
};

export const ALTERNATIVES: Record<AlternativeKey, Alternative> = {
  sealmetrics: {
    key: "sealmetrics",
    name: "Sealmetrics",
    consent: {
      en: "No cookies and nothing stored on the device; the session identifier is re-keyed daily and cannot be rebuilt. Whether consent is required depends on your authority and on what you measure",
      es: "Sin cookies y sin guardar nada en el dispositivo; el identificador de sesión cambia de clave cada día y no se puede reconstruir. Si hace falta consentimiento depende de tu autoridad y de lo que midas",
    },
    location: {
      en: "Visitor data hosted and processed only in the EU",
      es: "Datos de visitantes alojados y procesados solo en la UE",
    },
    sampling: { en: "No sampling", es: "Sin muestreo" },
    retention: { en: "24 months on every plan", es: "24 meses en todos los planes" },
    attribution: {
      en: "Last click per session; revenue by channel, campaign and creative. No multi-touch, no user-level, no cost import (no ROAS)",
      es: "Último clic por sesión; ingresos por canal, campaña y creatividad. Sin multi-touch, sin nivel de usuario, sin importar costes (sin ROAS)",
    },
    export: {
      en: "BigQuery export on every plan, free start included; REST API; read-only hosted MCP server",
      es: "Exportación a BigQuery en todos los planes, también el inicio gratuito; API REST; servidor MCP alojado de solo lectura",
    },
    price: {
      en: "First 1M human events free, no card; Growth €499/mo billed annually (€599 monthly); Scale €899/mo annually; Enterprise custom",
      es: "El primer millón de eventos humanos gratis, sin tarjeta; Growth 499 €/mes en anual (599 € mensual); Scale 899 €/mes en anual; Enterprise a medida",
    },
    scope: {
      en: "Analytics only: no tag manager or consent manager of its own, by design",
      es: "Solo analítica: sin gestor de etiquetas ni de consentimiento propios, a propósito",
    },
    sources: [
      { label: "sealmetrics.com/pricing", url: "https://sealmetrics.com/pricing/" },
      { label: "sealmetrics.com/when-is-consent-required", url: "https://sealmetrics.com/when-is-consent-required/" },
      { label: "BigQuery integration docs", url: "https://sealmetrics.com/docs/integrations/bigquery/" },
    ],
  },
  "piwik-pro": {
    key: "piwik-pro",
    competitor: "piwik-pro",
    name: "Piwik PRO",
    consent: {
      en: "Visitor cookies by default. Anonymous modes for visitors who decline keep country-level location and lose new vs returning; with both identifiers off, each event is a new session and channel attribution is unavailable",
      es: "Cookies de visitante por defecto. Los modos anónimos para quien rechaza dejan la ubicación a nivel de país y pierden nuevos frente a recurrentes; con los dos identificadores desactivados, cada evento es una sesión nueva y no hay atribución de canal",
    },
    location: {
      en: "Business: EU hosting in Sweden. Enterprise: Germany, the Netherlands, the US, Sweden, Hong Kong or UAE North; private cloud on the top Enterprise tier",
      es: "Business: alojamiento UE en Suecia. Enterprise: Alemania, Países Bajos, EE. UU., Suecia, Hong Kong o UAE North; nube privada en el nivel Enterprise superior",
    },
    sampling: { en: "No sampling by default", es: "Sin muestreo por defecto" },
    retention: { en: "25 months; custom on Enterprise", es: "25 meses; a medida en Enterprise" },
    attribution: {
      en: "Seven models, including custom; core reports use last click for goals and orders",
      es: "Siete modelos, incluido uno a medida; los informes base usan último clic para objetivos y pedidos",
    },
    export: {
      en: "Business: API only. Enterprise add-on: raw exports to BigQuery, S3, Blob or SFTP",
      es: "Business: solo API. Complemento Enterprise: exportación en bruto a BigQuery, S3, Blob o SFTP",
    },
    price: {
      en: "Business from €36/mo (up to 2M actions); Enterprise from €366/mo billed annually; 30-day trial",
      es: "Business desde 36 €/mes (hasta 2M de acciones); Enterprise desde 366 €/mes en anual; prueba de 30 días",
    },
    scope: {
      en: "Analytics, Tag Manager, Data Activation and the Cookie Information consent manager, all in Business",
      es: "Analítica, Tag Manager, Data Activation y el gestor de consentimiento de Cookie Information, todo en Business",
    },
    sources: [
      { label: "piwik.pro/pricing", url: "https://piwik.pro/pricing/" },
      { label: "Piwik PRO Help: collect data in a privacy-friendly way", url: "https://help.piwik.pro/support/privacy/collect-data-in-a-privacy-friendly-way/" },
      { label: "Piwik PRO Help: data retention", url: "https://help.piwik.pro/support/questions/for-how-long-does-piwik-pro-retain-data/" },
      { label: "Piwik PRO Help: attribution models", url: "https://help.piwik.pro/support/questions/attribution-models/" },
    ],
  },
  "adobe-analytics": {
    key: "adobe-analytics",
    competitor: "adobe-analytics",
    name: "Adobe Analytics",
    consent: {
      en: "Visitor ID stored in a cookie. With the Web SDK waiting for consent, queued events are discarded if the visitor declines. Adobe documents a CNIL consent-exemption setup, without warranty",
      es: "ID de visitante en una cookie. Con el Web SDK a la espera de consentimiento, los eventos en cola se descartan si el visitante rechaza. Adobe documenta una configuración de exención CNIL, sin garantía",
    },
    location: {
      en: "Processing in the US (Oregon), London or Singapore; EU-only collection edges forward data to a core site",
      es: "Procesamiento en EE. UU. (Oregón), Londres o Singapur; la recogida solo en Europa reenvía los datos a un centro de procesamiento",
    },
    sampling: { en: "Not stated in current Adobe docs", es: "No lo indica la documentación actual de Adobe" },
    retention: { en: "25 months by default; extensions up to 10 years", es: "25 meses por defecto; ampliable hasta 10 años" },
    attribution: {
      en: "Eleven models, including algorithmic",
      es: "Once modelos, incluido uno algorítmico",
    },
    export: {
      en: "Data Feeds to S3, Google Cloud or Azure; Data Warehouse; Reporting API",
      es: "Data Feeds a S3, Google Cloud o Azure; Data Warehouse; API de informes",
    },
    price: { en: "Quote only (Select, Prime, Ultimate)", es: "Solo bajo presupuesto (Select, Prime, Ultimate)" },
    scope: {
      en: "Analytics; Adobe tags at no extra charge for Adobe CX Enterprise customers; Real-Time CDP is a separate Adobe product; no own consent manager found",
      es: "Analítica; etiquetas de Adobe sin coste extra para clientes de Adobe CX Enterprise; Real-Time CDP es un producto aparte de Adobe; sin gestor de consentimiento propio",
    },
    sources: [
      { label: "Adobe Analytics pricing", url: "https://business.adobe.com/products/adobe-analytics/pricing.html" },
      { label: "Experience League: privacy overview", url: "https://experienceleague.adobe.com/en/docs/analytics/technotes/privacy/privacy-overview" },
      { label: "Experience League: data retention", url: "https://experienceleague.adobe.com/en/docs/analytics/technotes/data-retention" },
      { label: "Experience League: CNIL consent exemption", url: "https://experienceleague.adobe.com/en/docs/analytics/technotes/privacy/cnil-consent-exemption" },
      { label: "Experience League: tags FAQ", url: "https://experienceleague.adobe.com/en/docs/experience-platform/tags/faq" },
      { label: "Experience League: attribution models", url: "https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/attribution/models" },
      { label: "Experience League: regional data collection", url: "https://experienceleague.adobe.com/en/docs/core-services/interface/data-collection/rdc" },
      { label: "Experience League: Web SDK consent", url: "https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/configure/consent" },
    ],
  },
  "piano-analytics": {
    key: "piano-analytics",
    competitor: "piano-analytics",
    name: "Piano Analytics",
    consent: {
      en: "Cookies by default. An \"Essential\" exempt mode under CNIL conditions hides the visitor ID and needs a DPA appendix; Piano says a banner is still generally necessary",
      es: "Cookies por defecto. Un modo exento \"Essential\" con las condiciones de la CNIL oculta el ID de visitante y exige un anexo al DPA; Piano indica que en general el banner sigue siendo necesario",
    },
    location: {
      en: "EU by default; US or APAC available",
      es: "UE por defecto; EE. UU. o APAC a elección",
    },
    sampling: { en: "No sampling", es: "Sin muestreo" },
    retention: { en: "25 months rolling; extension is a paid option", es: "25 meses móviles; la ampliación es de pago" },
    attribution: {
      en: "Seven models, including Shapley value",
      es: "Siete modelos, incluido Shapley",
    },
    export: {
      en: "Data Sharing (Snowflake) and Data Flow raw files to a bucket; no native BigQuery connector found",
      es: "Data Sharing (Snowflake) y ficheros en bruto con Data Flow; sin conector nativo a BigQuery",
    },
    price: { en: "No published price", es: "Sin precio publicado" },
    scope: {
      en: "Analytics; Piano's CDP is a separate product; no own tag or consent manager found",
      es: "Analítica; el CDP de Piano es un producto aparte; sin gestor de etiquetas ni de consentimiento propios",
    },
    sources: [
      { label: "Piano Analytics", url: "https://lp.piano.io/analytics" },
      { label: "Piano docs: consent management", url: "https://docs.piano.io/en/analytics/consent-management" },
      { label: "Piano docs: data retention", url: "https://docs.piano.io/en/compliance/data-retention" },
      { label: "Piano docs: sampling", url: "https://docs.piano.io/en/analytics/does-piano-analytics-sample-the-data" },
      { label: "Piano platform overview", url: "https://www.piano.io/product/platform-overview" },
      { label: "Piano docs: is a cookie banner needed", url: "https://docs.piano.io/en/analytics/do-we-need-to-display-a-cookie-consent-banner-if-w" },
      { label: "Piano docs: attribution models", url: "https://docs.piano.io/en/analytics/attribution-in-data-query" },
    ],
  },
  matomo: {
    key: "matomo",
    competitor: "matomo",
    name: "Matomo",
    consent: {
      en: "Cookies by default (visitor ID). Cookieless tracking makes unique and returning visitors inaccurate and empties multi-channel attribution; the CNIL-exempt setup strips campaign parameters and restricts eCommerce",
      es: "Cookies por defecto (ID de visitante). Sin cookies, los visitantes únicos y recurrentes pierden precisión y la atribución multicanal queda vacía; la configuración exenta CNIL elimina los parámetros de campaña y restringe el eCommerce",
    },
    location: {
      en: "Cloud: Frankfurt, Germany (backups in Ireland). On-Premise: wherever you host it",
      es: "Cloud: Fráncfort, Alemania (copias en Irlanda). On-Premise: donde lo alojes",
    },
    sampling: { en: "No sampling", es: "Sin muestreo" },
    retention: {
      en: "Cloud: raw data 24 months, reports kept indefinitely; On-Premise: your choice",
      es: "Cloud: datos en bruto 24 meses, informes sin límite; On-Premise: a tu elección",
    },
    attribution: {
      en: "Six models; last non-direct by default",
      es: "Seis modelos; último no directo por defecto",
    },
    export: {
      en: "HTTP API on every plan; Cloud Data Warehouse Connector to BigQuery and others from €5/mo",
      es: "API HTTP en todos los planes; conector de Cloud a BigQuery y otros desde 5 €/mes",
    },
    price: {
      en: "Cloud from €22/mo (50,000 hits), 2 months free with annual billing; On-Premise Community free",
      es: "Cloud desde 22 €/mes (50.000 hits), 2 meses gratis con pago anual; On-Premise Community gratis",
    },
    scope: {
      en: "Analytics and Tag Manager; no own consent manager (integrates third-party ones)",
      es: "Analítica y Tag Manager; sin gestor de consentimiento propio (se integra con otros)",
    },
    sources: [
      { label: "matomo.org/pricing", url: "https://matomo.org/pricing/" },
      { label: "Matomo FAQ: cookieless tracking", url: "https://matomo.org/faq/general/faq_156/" },
      { label: "Matomo FAQ: CNIL exemption", url: "https://matomo.org/faq/how-to/how-do-i-configure-matomo-without-tracking-consent-for-french-visitors-cnil-exemption/" },
      { label: "Matomo: no data sampling", url: "https://matomo.org/no-data-sampling/" },
      { label: "Matomo Tag Manager", url: "https://matomo.org/tag-manager/" },
    ],
  },
  etracker: {
    key: "etracker",
    competitor: "etracker",
    name: "etracker Analytics",
    consent: {
      en: "Cookie-less by default; if the visitor declines consent, there is no permanent recognition and sessions last at most 24 hours",
      es: "Sin cookies por defecto; si el visitante rechaza el consentimiento, no hay reconocimiento permanente y las sesiones duran como máximo 24 horas",
    },
    location: { en: "Germany (Hamburg)", es: "Alemania (Hamburgo)" },
    sampling: { en: "Not stated on current pages", es: "No lo indican sus páginas actuales" },
    retention: { en: "Raw data 13 months", es: "Datos en bruto 13 meses" },
    attribution: {
      en: "Pro and above: eCommerce and campaign reports, five models, 30-day lookback",
      es: "Desde Pro: informes de eCommerce y campañas, cinco modelos, ventana de 30 días",
    },
    export: {
      en: "Enterprise: REST API and Looker Studio connector; raw data €49/mo via SFTP; no BigQuery connector found",
      es: "Enterprise: API REST y conector de Looker Studio; datos en bruto 49 €/mes por SFTP; sin conector a BigQuery",
    },
    price: {
      en: "Basic €10.80/mo, Pro €22.80/mo (25,000 hits), Enterprise €58.80/mo (50,000 hits); plus VAT, 12-month minimum",
      es: "Basic 10,80 €/mes, Pro 22,80 €/mes (25.000 hits), Enterprise 58,80 €/mes (50.000 hits); más IVA, mínimo 12 meses",
    },
    scope: {
      en: "Analytics, consent manager included; tag manager scope depends on the edition",
      es: "Analítica y gestor de consentimiento incluido; el gestor de etiquetas depende de la edición",
    },
    sources: [
      { label: "etracker prices", url: "https://www.etracker.com/en/prices/" },
      { label: "etracker: consent-free analytics", url: "https://www.etracker.com/en/etracker-analytics-consent-free-in-compliance-with-ttdsg-and-gdpr/" },
      { label: "etracker Help: data protection", url: "https://help.etracker.com/en/article/data-protection/" },
      { label: "etracker: data protection (Hamburg data centre)", url: "https://www.etracker.com/en/data-protection-by-etracker/" },
      { label: "etracker Help: attribution models", url: "https://help.etracker.com/en/article/introduction/" },
    ],
  },
  plausible: {
    key: "plausible",
    competitor: "plausible",
    name: "Plausible Analytics",
    consent: {
      en: "No cookies; visitors counted with a daily-salted hash of IP and user agent. Plausible states no banner is needed for its analytics; no cross-day linking, so no returning-visitor metric",
      es: "Sin cookies; cuenta visitantes con un hash de IP y user agent con sal diaria. Plausible afirma que su analítica no necesita banner; sin enlace entre días, así que sin métrica de recurrentes",
    },
    location: {
      en: "Germany (Hetzner, Falkenstein); database hosted by UpCloud, a Finnish company; Estonian company",
      es: "Alemania (Hetzner, Falkenstein); base de datos en UpCloud, empresa finlandesa; empresa estonia",
    },
    sampling: { en: "No sampling by default; limited sampling on dashboard views above 10M pageviews", es: "Sin muestreo por defecto; muestreo limitado en vistas de más de 10M de páginas vistas" },
    retention: { en: "No retention limit while subscribed", es: "Sin límite de retención mientras dure la suscripción" },
    attribution: {
      en: "Revenue by source and campaign on the Business plan",
      es: "Ingresos por fuente y campaña en el plan Business",
    },
    export: {
      en: "CSV; Stats API on Business; raw exports to S3 or Google Cloud Storage on Enterprise; no native BigQuery",
      es: "CSV; Stats API en Business; exportación en bruto a S3 o Google Cloud Storage en Enterprise; sin BigQuery nativo",
    },
    price: {
      en: "From €9/mo (10,000 pageviews); Business from €19/mo; 30-day trial",
      es: "Desde 9 €/mes (10.000 páginas vistas); Business desde 19 €/mes; prueba de 30 días",
    },
    scope: {
      en: "Analytics only; no tag or consent manager",
      es: "Solo analítica; sin gestor de etiquetas ni de consentimiento",
    },
    sources: [
      { label: "plausible.io (pricing)", url: "https://plausible.io/" },
      { label: "Plausible data policy", url: "https://plausible.io/data-policy" },
      { label: "Plausible: EU-hosted analytics", url: "https://plausible.io/eu-hosted-web-analytics" },
      { label: "Plausible docs: revenue tracking", url: "https://plausible.io/docs/ecommerce-revenue-tracking" },
      { label: "Plausible docs: dashboard FAQ (sampling)", url: "https://plausible.io/docs/dashboard-faq" },
    ],
  },
  fathom: {
    key: "fathom",
    competitor: "fathom",
    name: "Fathom Analytics",
    consent: {
      en: "No cookies; visitor signature hashed with a daily salt. Fathom states no banner is needed for its analytics; a returning visitor on another day counts as new",
      es: "Sin cookies; firma de visitante con sal diaria. Fathom afirma que su analítica no necesita banner; un visitante que vuelve otro día cuenta como nuevo",
    },
    location: {
      en: "EU traffic processed in the EU with the IP removed; anonymised analytics stored on US infrastructure; Canadian company",
      es: "El tráfico de la UE se procesa en la UE sin la IP; la analítica anonimizada se guarda en infraestructura de EE. UU.; empresa canadiense",
    },
    sampling: { en: "Exact counts, no approximate counting", es: "Recuento exacto, sin métodos aproximados" },
    retention: { en: "Unlimited while a customer", es: "Ilimitada mientras seas cliente" },
    attribution: {
      en: "Event revenue and UTM campaigns on every plan, attributed to the visit's first referrer or UTM (session-level first touch)",
      es: "Ingresos por evento y campañas UTM en todos los planes, atribuidos al primer referrer o UTM de la visita (primer contacto de la sesión)",
    },
    export: { en: "CSV and API; no warehouse export found", es: "CSV y API; sin exportación a almacén de datos" },
    price: {
      en: "From $15/mo (100,000 pageviews); 7-day trial, card required",
      es: "Desde 15 $/mes (100.000 páginas vistas); prueba de 7 días con tarjeta",
    },
    scope: {
      en: "Analytics only; no tag or consent manager",
      es: "Solo analítica; sin gestor de etiquetas ni de consentimiento",
    },
    sources: [
      { label: "usefathom.com/pricing", url: "https://usefathom.com/pricing" },
      { label: "Fathom: EU data isolation", url: "https://usefathom.com/features/data-isolation" },
      { label: "Fathom docs: measurement", url: "https://usefathom.com/docs/start/measurement" },
    ],
  },
  "simple-analytics": {
    key: "simple-analytics",
    competitor: "simple-analytics",
    name: "Simple Analytics",
    consent: {
      en: "No cookies or device storage; unique visits from the referrer, without a hash. Simple Analytics states no consent is needed; no returning people or cross-visit attribution",
      es: "Sin cookies ni almacenamiento; visitas únicas a partir del referrer, sin hash. Simple Analytics afirma que no necesita consentimiento; sin personas recurrentes ni atribución entre visitas",
    },
    location: {
      en: "EU only, primary infrastructure in the Netherlands; Dutch company",
      es: "Solo UE, infraestructura principal en los Países Bajos; empresa neerlandesa",
    },
    sampling: { en: "No sampling", es: "Sin muestreo" },
    retention: { en: "Longer history on paid plans; 30 days on the free plan", es: "Más historial en los planes de pago; 30 días en el gratuito" },
    attribution: {
      en: "Goals, events and UTM filters; no revenue reports (order value can be sent as event metadata)",
      es: "Objetivos, eventos y filtros UTM; sin informes de ingresos (el importe del pedido puede enviarse como metadato de evento)",
    },
    export: {
      en: "Stats and Export APIs depending on plan; warehouse loads through the third-party tool CloudQuery",
      es: "Stats API y Export API según el plan; carga a almacén con la herramienta de terceros CloudQuery",
    },
    price: {
      en: "Free plan for hobby sites; Self-serve from €20/mo (100,000 pageviews); Enterprise custom",
      es: "Plan gratuito para webs personales; Self-serve desde 20 €/mes (100.000 páginas vistas); Enterprise a medida",
    },
    scope: {
      en: "Analytics only; no tag or consent manager",
      es: "Solo analítica; sin gestor de etiquetas ni de consentimiento",
    },
    sources: [
      { label: "simpleanalytics.com/pricing", url: "https://www.simpleanalytics.com/pricing" },
      { label: "Simple Analytics docs: unique visits", url: "https://docs.simpleanalytics.com/explained/unique-visits" },
      { label: "Simple Analytics: analytics without consent", url: "https://www.simpleanalytics.com/analytics-without-consent" },
      { label: "Simple Analytics blog: tracking eCommerce metrics", url: "https://www.simpleanalytics.com/blog/track-e-commerce-metrics" },
    ],
  },
  "google-analytics-4": {
    key: "google-analytics-4",
    competitor: "google-analytics-4",
    name: "Google Analytics 4",
    consent: {
      en: "Cookies (_ga, 2 years). Consent Mode basic blocks the tags until consent; advanced sends cookieless pings that Google uses to model the gap",
      es: "Cookies (_ga, 2 años). Consent Mode básico bloquea las etiquetas hasta el consentimiento; el avanzado envía pings sin cookies con los que Google modela el hueco",
    },
    location: {
      en: "EU users collected on EU servers without storing the IP; storage in Google's geographically distributed data centres; no EU-only storage option offered",
      es: "Los usuarios de la UE se recogen en servidores de la UE sin guardar la IP; almacenamiento en los centros de datos distribuidos de Google; no ofrece almacenamiento solo en la UE",
    },
    sampling: {
      en: "Explorations are sampled above 10M events per query; unsampled explorations only on 360",
      es: "Las exploraciones se muestrean por encima de 10M de eventos por consulta; sin muestreo solo en 360",
    },
    retention: { en: "User-level data 2 or 14 months; event data up to 50 months on 360", es: "Datos de usuario 2 o 14 meses; datos de eventos hasta 50 meses en 360" },
    attribution: {
      en: "Data-driven, paid and organic last click, Google paid last click",
      es: "Basada en datos, último clic de pago y orgánico, último clic de Google",
    },
    export: { en: "BigQuery: 1M events a day on the free tier", es: "BigQuery: 1M de eventos al día en la versión gratuita" },
    price: { en: "Free; Analytics 360 quote only", es: "Gratis; Analytics 360 solo bajo presupuesto" },
    scope: {
      en: "Analytics; Google Tag Manager is a separate free product; no consent manager or CDP",
      es: "Analítica; Google Tag Manager es un producto gratuito aparte; sin gestor de consentimiento ni CDP",
    },
    sources: [
      { label: "Analytics Help: consent mode", url: "https://support.google.com/analytics/answer/9976101" },
      { label: "Analytics Help: EU data collection", url: "https://support.google.com/analytics/answer/12017362" },
      { label: "Analytics Help: data retention", url: "https://support.google.com/analytics/answer/7667196" },
      { label: "Analytics Help: BigQuery export limits", url: "https://support.google.com/analytics/answer/9358801" },
      { label: "Analytics Help: attribution models", url: "https://support.google.com/analytics/answer/10596866" },
      { label: "Google Tag Manager", url: "https://marketingplatform.google.com/about/tag-manager/" },
      { label: "Analytics Help: data centres", url: "https://support.google.com/analytics/answer/6004245" },
      { label: "Analytics Help: exploration sampling", url: "https://support.google.com/analytics/answer/13331292" },
    ],
  },
};

export const alternative = (key: AlternativeKey): Alternative => ALTERNATIVES[key];
