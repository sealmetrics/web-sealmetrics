import { MCP_ENDPOINT } from "@/lib/content/mcp-setup";
import type { Metadata } from "next";
import type { CategoryPageProps, Section } from "@/components/ui/CategoryArticle";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage, ogImageEs } from "@/lib/seo/og";

/**
 * Copy for the "Verified Analytics for AI Agents" category pages
 * (briefs 13, 14 and 15, 10 Dec 2026): /verified-analytics, /ai-agents,
 * /ai-agents/measured-data, their Spanish pages and the glossary entries
 * "Verified Analytics" and "MCP".
 *
 * Fixed wording (do not paraphrase; approved by the founder on 9 Dec 2026 and
 * by Compliance in PR #420; tone revised by the founder on 10 Dec 2026: state
 * what we are, keep the limits in one place per page, no repeated disclaimers):
 * - DEFINITION: the 25-word category definition.
 * - CAVEAT: what "verified" means and does not mean.
 * - INCAPTO: the one measured case, with its limits in the same sentence.
 * Sources checked 9-10 Dec 2026: /case-studies/incapto (case-studies.tsx);
 * Google Analytics Help 11161109 (behavioral modeling for consent mode);
 * sealmetrics-kb producto-informes-ia-api.md and ficha-producto.md; hosted MCP
 * tool names verified in the mcp repo (list_sites, get_overview,
 * get_conversions, get_channels, get_conversions_raw).
 */

export const PUBLISHED = "2026-12-10";
export const MODIFIED = "2026-12-10";

type L = "en" | "es";
type Page = Omit<CategoryPageProps, "locale" | "dates" | "about"> & { about?: CategoryPageProps["about"] };

export const DEFINITION: Record<L, string> = {
  en: "Verified analytics for AI agents: web analytics data measured, not modeled, with published definitions and limits, that an agent can check against your own orders.",
  es: "Analítica verificada para agentes de IA: datos web medidos, no modelados, con definiciones y límites publicados, que un agente puede cotejar con tus propios pedidos.",
};
export const CAVEAT: Record<L, string> = {
  en: "Verified means you can compare every figure with what your store's or hotel's backend records, and your agent can run that check for you.",
  es: "Verificada significa que puedes comparar cada cifra con lo que registra el backend de tu tienda o de tu hotel, y que tu agente puede hacer esa comprobación por ti.",
};
/** Said once per page, in the FAQ: what "verified" is not. */
export const NOT_CERTIFIED: Record<L, string> = {
  en: "It is not a third-party audit or a certification: it is a check you or your agent can run on your own data.",
  es: "No es una auditoría de un tercero ni una certificación: es una comprobación que tú o tu agente podéis hacer con tus propios datos.",
};
/** Every visitor, cookies or not (founder decision 10 Dec 2026, wording option a). */
export const EVERY_VISITOR: Record<L, string> = {
  en: "Sealmetrics uses no cookies and stores nothing on the device, so a visitor who rejects the cookie banner is still measured. Cookie analytics loses that visit: at Incapto, GA4 missed 29% of the visits Sealmetrics measured. Whether your setup needs consent depends on your authority and on what you measure: [when consent applies](/gdpr-analytics).",
  es: "Sealmetrics no usa cookies ni guarda nada en el dispositivo, así que un visitante que rechaza el banner de cookies se sigue midiendo. La analítica con cookies pierde esa visita: en Incapto, GA4 no registró el 29 % de las visitas que midió Sealmetrics. Si tu instalación necesita consentimiento depende de tu autoridad y de lo que midas: [cuándo se aplica el consentimiento](/es/gdpr-analytics).",
};
/** Hero lead for the category pages: what the agent gets. */
export const POWER_LEAD: Record<L, string> = {
  en: "Your agents act on what they read. Sealmetrics gives them data measured, not modeled: visitors counted whether or not they accept cookies, reports updated in minutes, and figures your agent can check against your own orders.",
  es: "Tus agentes actúan con lo que leen. Sealmetrics les da datos medidos, no modelados: visitantes contados acepten o no las cookies, informes que se actualizan en minutos y cifras que tu agente puede cotejar con tus propios pedidos.",
};
export const DISAMBIGUATION: Record<L, string> = {
  en: "Built for the agents that work for you: Sealmetrics gives them data measured, not modeled.",
  es: "Hecha para los agentes que trabajan para ti: Sealmetrics les da datos medidos, no modelados.",
};
const INCAPTO: Record<L, string> = {
  en: "At Incapto, a Shopify store, Sealmetrics recorded 95.71% of the orders and 96.53% of the revenue of Shopify's Online Store channel over 48 days, from 14 June to 31 July 2026. Over the same 48 days, GA4 did not record 29% of the visits and 45% of the page views that Sealmetrics measured ([Incapto case](/case-studies/incapto)).",
  es: "En Incapto, una tienda Shopify, Sealmetrics registró el 95,71 % de los pedidos y el 96,53 % de los ingresos del canal Online Store de Shopify en 48 días, del 14 de junio al 31 de julio de 2026. En esos mismos 48 días, GA4 no registró el 29 % de las visitas ni el 45 % de las páginas vistas que midió Sealmetrics ([caso Incapto](/es/case-studies/incapto)).",
};
export const OWNER: Record<L, string> = {
  en: "Published 10 December 2026. Owner: Sealmetrics Content team. Reviewed every quarter; next review: March 2027. Figures and sources are dated where they appear.",
  es: "Publicado el 10 de diciembre de 2026. Responsable: equipo de Content de Sealmetrics. Revisión trimestral; próxima revisión: marzo de 2027. Las cifras y las fuentes llevan su fecha donde aparecen.",
};
const MULTI: Record<L, string[]> = {
  en: [
    "**An agent of your own, over the accounts you control.** One API key (`X-API-Key`) can cover several sites with `account_ids`. It is read-only by default; writing is possible only in channel rules. The key can have an expiry date, it can be revoked at once, and one request can batch up to 50 queries.",
    "**An agent in a product that connects to your customers' accounts.** It uses OAuth 2.1: one token per customer, who chooses one, several or all of their sites. The scope is read-only (`analytics:read`). The hosted MCP server works this way: one query per site in each call, and access is revoked within 60 seconds or less.",
    "**The local MCP server.** One API key per process, with an optional `SEALMETRICS_SITE_ID`.",
  ],
  es: [
    "**Un agente propio, sobre las cuentas que controlas.** Una API key (`X-API-Key`) puede cubrir varios sitios con `account_ids`. Es de solo lectura por defecto; solo se puede escribir en las reglas de canal. La clave puede tener fecha de caducidad, se revoca al instante y una petición puede agrupar hasta 50 consultas.",
    "**Un agente dentro de un producto que se conecta a las cuentas de tus clientes.** Usa OAuth 2.1: un token por cliente, que elige uno, varios o todos sus sitios. El permiso es de solo lectura (`analytics:read`). El MCP alojado funciona así: una consulta por sitio en cada llamada, y el acceso se revoca en 60 segundos o menos.",
    "**El servidor MCP local.** Una API key por proceso, con `SEALMETRICS_SITE_ID` opcional.",
  ],
};

const NOT_RIGHT_EN = [
  "Attribution is last-click by session. There is no multi-touch attribution.",
  "There is no user-level data and no session replay.",
  "Sealmetrics has no ROAS of its own and does not import ad costs. You divide the revenue it reports by the spend in your ad platform.",
  "It is not a tool to detect or classify AI agents or crawlers.",
  "Sealmetrics does not hold ISO 27001 or SOC 2 certification.",
  "Coverage depends on the implementation: a page without the script, or a browser that blocks it, is not measured.",
];
const NOT_RIGHT_ES = [
  "La atribución es last-click por sesión. No hay atribución multitoque.",
  "No hay datos a nivel de usuario ni reproducción de sesiones.",
  "Sealmetrics no tiene un ROAS propio y no importa costes de publicidad. El ROAS se calcula dividiendo los ingresos que informa Sealmetrics entre el gasto de tu plataforma de anuncios.",
  "No es una herramienta para detectar ni clasificar agentes de IA o crawlers.",
  "Sealmetrics no tiene certificación ISO 27001 ni SOC 2.",
  "La cobertura depende de la implementación: una página sin el script, o un navegador que lo bloquea, no se mide.",
];

const CHECK_STEPS: Record<L, Section["steps"]> = {
  en: [
    {
      name: "Pick a closed period and your source of truth",
      text: "Choose a period that has ended, such as the last full week, and export the orders from your store backend (or the bookings from your hotel system) for exactly that period and time zone.",
    },
    {
      name: "Connect the agent to Sealmetrics",
      text: `Add the read-only MCP server (${MCP_ENDPOINT}) to your assistant, or call the REST API. The steps for each client are in [connect your agent](/ai-analytics).`,
    },
    {
      name: "Ask for orders and revenue for the same period",
      text: "Ask the agent for orders and revenue by channel for that period. The hosted server exposes read-only tools for this, such as get_conversions and get_channels.",
    },
    {
      name: "Compare the totals and read the gap",
      text: "Put the agent's totals next to your export. A gap is normal and informative: ask the agent which orders are not recorded and why, then decide whether the gap is acceptable for your case. Nothing here is automatic: the comparison is yours to run.",
    },
  ],
  es: [
    {
      name: "Elige un periodo cerrado y tu fuente de verdad",
      text: "Elige un periodo que ya haya terminado, como la última semana completa, y exporta los pedidos del backend de tu tienda (o las reservas del sistema de tu hotel) para exactamente ese periodo y esa zona horaria.",
    },
    {
      name: "Conecta el agente a Sealmetrics",
      text: `Añade el servidor MCP de solo lectura (${MCP_ENDPOINT}) a tu asistente, o llama a la API REST. Los pasos para cada cliente están en [conecta tu agente](/es/ai-analytics).`,
    },
    {
      name: "Pide pedidos e ingresos del mismo periodo",
      text: "Pide al agente los pedidos y los ingresos por canal de ese periodo. El servidor alojado ofrece herramientas de solo lectura para esto, como get_conversions y get_channels.",
    },
    {
      name: "Compara los totales y lee la diferencia",
      text: "Pon los totales del agente junto a tu exportación. Una diferencia es normal e informa: pregunta al agente qué pedidos no se registran y por qué, y decide si la diferencia es aceptable en tu caso. Nada de esto es automático: la comparación la haces tú.",
    },
  ],
};


/* Visual blocks (hero pills, scheme, is / is-not). Every string below reuses a
 * sentence already published on the page it appears on; new labels are listed
 * in the PR description for Compliance. */
const FLOW_CHECK: Record<L, NonNullable<Section["flow"]>> = {
  en: {
    caption: "How the check works",
    steps: [
      { icon: "visit", label: "A visit is recorded", text: "Events that were recorded" },
      { icon: "database", label: "Measured data", text: "Not modeled, with published limits" },
      { icon: "agent", label: "Your agent reads it", text: "Read-only MCP server or API" },
      { icon: "orders", label: "Compare with your orders", text: "The comparison is yours to run" },
    ],
  },
  es: {
    caption: "Cómo funciona la comprobación",
    steps: [
      { icon: "visit", label: "Se registra una visita", text: "Eventos que se registraron" },
      { icon: "database", label: "Dato medido", text: "No modelado, con límites publicados" },
      { icon: "agent", label: "Tu agente lo lee", text: "Servidor MCP de solo lectura o API" },
      { icon: "orders", label: "Cotejo con tus pedidos", text: "La comparación la haces tú" },
    ],
  },
};
const IS_NOT_VERIFIED: Record<L, NonNullable<Section["isNot"]>> = {
  en: {
    isLabel: "Verified analytics",
    is: [
      "Counts the events that happened, including visitors who reject cookies.",
      "Same number in every report, every export and every agent answer.",
      "Every figure can be checked against your store's or hotel's backend.",
    ],
    notLabel: "Modeled analytics",
    not: [
      "Loses the visitors who reject the banner, then estimates them.",
      "Samples large reports and fills gaps with a model.",
      "Gives your agent estimates it cannot check against your orders.",
    ],
  },
  es: {
    isLabel: "Analítica verificada",
    is: [
      "Cuenta los eventos que ocurrieron, también los visitantes que rechazan las cookies.",
      "El mismo número en cada informe, cada exportación y cada respuesta de tu agente.",
      "Cada cifra se puede cotejar con el backend de tu tienda o de tu hotel.",
    ],
    notLabel: "Analítica modelada",
    not: [
      "Pierde a los visitantes que rechazan el banner y después los estima.",
      "Muestrea los informes grandes y rellena huecos con un modelo.",
      "Da a tu agente estimaciones que no puede cotejar con tus pedidos.",
    ],
  },
};
const PILLS_VERIFIED: Record<L, NonNullable<Page["pills"]>> = {
  en: [
    { value: "96.53%", label: "of Incapto's Shopify revenue recorded by Sealmetrics over 48 days" },
    { value: "29%", label: "of the visits Sealmetrics measured at Incapto that GA4 missed" },
    { value: "<2 min", label: "for a new visit to reach your reports and your agent, normally" },
    { value: "42", label: "read-only tools on the hosted MCP server" },
  ],
  es: [
    { value: "96,53 %", label: "de los ingresos de Shopify de Incapto registrados por Sealmetrics en 48 días" },
    { value: "29 %", label: "de las visitas que midió Sealmetrics en Incapto y que GA4 no vio" },
    { value: "<2 min", label: "para que una visita nueva llegue a tus informes y a tu agente, normalmente" },
    { value: "42", label: "herramientas de solo lectura en el MCP alojado" },
  ],
};

/* Visual blocks for hub and pillars 1-3. Same rule: only sentences already
 * published on the page; labels that are not are listed in the PR for Compliance. */
const PILLS_HUB: Record<L, NonNullable<Page["pills"]>> = {
  en: [
    { value: "96.53%", label: "of Incapto's Shopify revenue recorded by Sealmetrics over 48 days" },
    { value: "<2 min", label: "for a new visit to reach your reports and your agent, normally" },
    { value: "42", label: "read-only tools on the hosted MCP server" },
  ],
  es: [
    { value: "96,53 %", label: "de los ingresos de Shopify de Incapto registrados por Sealmetrics en 48 días" },
    { value: "<2 min", label: "para que una visita nueva llegue a tus informes y a tu agente, normalmente" },
    { value: "42", label: "herramientas de solo lectura en el MCP alojado" },
  ],
};
const PILLS_P1: Record<L, NonNullable<Page["pills"]>> = {
  en: [
    { value: "95.71%", label: "of Incapto's Shopify orders recorded by Sealmetrics over 48 days" },
    { value: "96.53%", label: "of Incapto's Shopify revenue recorded over the same 48 days" },
    { value: "Measured", label: "not modeled: no sampling and no modeling" },
    { value: "42", label: "read-only tools on the hosted MCP server" },
  ],
  es: [
    { value: "95,71 %", label: "de los pedidos de Shopify de Incapto registrados por Sealmetrics en 48 días" },
    { value: "96,53 %", label: "de los ingresos de Shopify de Incapto registrados en esos mismos 48 días" },
    { value: "Medido", label: "no modelado: sin muestreo ni modelado" },
    { value: "42", label: "herramientas de solo lectura en el MCP alojado" },
  ],
};
const PILLS_P2: Record<L, NonNullable<Page["pills"]>> = {
  en: [
    { value: "No daily batch", label: "to wait for: hits are read as they are processed" },
    { value: "~1 min", label: "for the Last hit stamp to show a new visit: check the freshness yourself" },
    { value: "3", label: "ways to read it: reports, API and hosted MCP server" },
    { value: "42", label: "read-only tools on the hosted MCP server" },
  ],
  es: [
    { value: "Sin lote diario", label: "que esperar: los hits se leen según se procesan" },
    { value: "~1 min", label: "para que la marca Last hit muestre una visita nueva: compruébalo tú mismo" },
    { value: "3", label: "formas de leerlo: informes, API y servidor MCP alojado" },
    { value: "42", label: "herramientas de solo lectura en el MCP alojado" },
  ],
};
const PILLS_P3: Record<L, NonNullable<Page["pills"]>> = {
  en: [
    { value: "1", label: "sentence per metric definition, in the docs" },
    { value: "Last-click", label: "the attribution rule, by session; no other model is offered" },
    { value: "42", label: "read-only tools on the hosted MCP server" },
  ],
  es: [
    { value: "1", label: "frase por definición de métrica, en las docs" },
    { value: "Último clic", label: "la regla de atribución, por sesión; no se ofrece otro modelo" },
    { value: "42", label: "herramientas de solo lectura en el MCP alojado" },
  ],
};
const FLOW_P1: Record<L, NonNullable<Section["flow"]>> = {
  en: { caption: "From the visit to your orders", steps: [
    { icon: "visit", label: "Recorded at the visit", text: "An event that was recorded when the visit happened" },
    { icon: "database", label: "Not modeled", text: "No sampling and no modeling" },
    { icon: "agent", label: "Your agent reads it", text: "Read-only MCP server" },
    { icon: "orders", label: "Compare with your orders", text: "Your own export" },
  ] },
  es: { caption: "De la visita a tus pedidos", steps: [
    { icon: "visit", label: "Se registra en la visita", text: "Un evento que se registró cuando ocurrió la visita" },
    { icon: "database", label: "No modelado", text: "Sin muestreo ni modelado" },
    { icon: "agent", label: "Tu agente lo lee", text: "Servidor MCP de solo lectura" },
    { icon: "orders", label: "Cotejo con tus pedidos", text: "Tu propia exportación" },
  ] },
};
const FLOW_P2: Record<L, NonNullable<Section["flow"]>> = {
  en: { caption: "How current data reaches your agent", steps: [
    { icon: "visit", label: "A visit is recorded" },
    { icon: "clock", label: "Hits are processed", text: "No daily batch to wait for" },
    { icon: "agent", label: "Your agent reads it", text: "Reports, API or hosted MCP server" },
    { icon: "eye", label: "You check it", text: "The Last hit stamp in the Overview report" },
  ] },
  es: { caption: "Cómo llegan los datos actuales a tu agente", steps: [
    { icon: "visit", label: "Se registra una visita" },
    { icon: "clock", label: "Se procesan los hits", text: "Sin lote diario que esperar" },
    { icon: "agent", label: "Tu agente lo lee", text: "Informes, API o servidor MCP alojado" },
    { icon: "eye", label: "Lo compruebas tú", text: "La marca Last hit del informe Overview" },
  ] },
};
const FLOW_P3: Record<L, NonNullable<Section["flow"]>> = {
  en: { caption: "What an agent can read about each number", steps: [
    { icon: "book", label: "Definition", text: "Metric definitions, one sentence each" },
    { icon: "scale", label: "Attribution rule", text: "Last-click, by session" },
    { icon: "eye", label: "Limit", text: "Stated plainly, with no superlatives" },
    { icon: "agent", label: "Your agent reads it", text: "Hosted MCP server, read-only" },
  ] },
  es: { caption: "Qué puede leer un agente sobre cada cifra", steps: [
    { icon: "book", label: "Definición", text: "Definiciones de métricas, una frase cada una" },
    { icon: "scale", label: "Regla de atribución", text: "Último clic, por sesión" },
    { icon: "eye", label: "Límite", text: "Dicho con claridad, sin superlativos" },
    { icon: "agent", label: "Tu agente lo lee", text: "Servidor MCP alojado, de solo lectura" },
  ] },
};
const IS_NOT_P1: Record<L, NonNullable<Section["isNot"]>> = {
  en: { isLabel: "Measured", is: [
      "An event that was recorded when the visit happened, including visitors who reject cookies.",
      "No sampling and no modeling: the figure your agent reads is the figure that happened.",
    ], notLabel: "Modeled", not: [
      "An estimate of the visitors a cookie banner removed.",
      "A number that changes when the model is retrained, and that nobody can check against the orders.",
    ] },
  es: { isLabel: "Medido", is: [
      "Un evento que se registró cuando ocurrió la visita, también de los visitantes que rechazan las cookies.",
      "Sin muestreo ni modelado: la cifra que lee tu agente es la cifra que ocurrió.",
    ], notLabel: "Modelado", not: [
      "Una estimación de los visitantes que eliminó el banner de cookies.",
      "Un número que cambia cuando se reentrena el modelo y que nadie puede cotejar con los pedidos.",
    ] },
};
const IS_NOT_P2: Record<L, NonNullable<Section["isNot"]>> = {
  en: { isLabel: "What it is", is: [
      "Reports, the API and the MCP server read hits as they are processed, with no daily batch to wait for.",
      "The same aggregated data in reports, the API and the hosted MCP server.",
    ], notLabel: "What it is not", not: [
      "A separate live view, or a live view of individual visitors: reports are aggregated.",
      "A reconstruction of a single user's journey.",
    ] },
  es: { isLabel: "Qué es", is: [
      "Los informes, la API y el servidor MCP leen los hits según se procesan, sin un lote diario que esperar.",
      "Los mismos datos agregados en los informes, la API y el servidor MCP alojado.",
    ], notLabel: "Qué no es", not: [
      "Una vista en vivo aparte, ni una vista en vivo de visitantes individuales: los informes son agregados.",
      "Una reconstrucción del recorrido de un usuario concreto.",
    ] },
};
const IS_NOT_P3: Record<L, NonNullable<Section["isNot"]>> = {
  en: { isLabel: "What it is", is: [
      "The definition, the attribution rule and the limit published where an agent can read them.",
      "Last-click: conversions are credited to the traffic source of the session in which they fire.",
    ], notLabel: "What it is not", not: [
      "Multi-touch attribution: it is not offered.",
      "A generic semantic layer over your own data warehouse: the definitions here describe Sealmetrics data only.",
      "A replacement for a BI tool: Sealmetrics reports web analytics, it does not model your whole business.",
    ] },
  es: { isLabel: "Qué es", is: [
      "La definición, la regla de atribución y el límite publicados donde un agente puede leerlos.",
      "Último clic: la conversión se atribuye a la fuente de tráfico de la sesión en la que ocurre.",
    ], notLabel: "Qué no es", not: [
      "Atribución multitáctil: no se ofrece.",
      "Una capa semántica genérica sobre tu propio almacén de datos: las definiciones de aquí describen solo los datos de Sealmetrics.",
      "Sustituir una herramienta de BI: Sealmetrics informa de analítica web, no modela todo tu negocio.",
    ] },
};

/* ------------------------------------------------------------------ */
/* Brief 13: /verified-analytics                                        */
/* ------------------------------------------------------------------ */

export const verifiedAnalytics: Record<L, Page> = {
  en: {
    url: "/verified-analytics",
    kicker: "Definition",
    h1: "Verified Analytics for AI Agents",
    description:
      "Verified analytics for AI agents is web data measured, not modeled, with published definitions and limits. Six criteria an agent can check against your orders.",
    citable: `${DEFINITION.en} ${CAVEAT.en}`,
    lead: [POWER_LEAD.en],
    caveat: `**What “verified” means here.** ${CAVEAT.en}`,
    readTime: "6 min read",
    pills: PILLS_VERIFIED.en,
    sections: [
      {
        h2: "What is verified analytics?",
        flow: FLOW_CHECK.en,
        isNot: IS_NOT_VERIFIED.en,
        paras: [
          `**${DEFINITION.en}** In a hotel, “orders” reads “bookings”.`,
          "**Measured, not modeled.** Measured data comes from events that were recorded. Modeled data is estimated from other data. An agent that queries every hour repeats an estimate every hour, so the first question is which of the two it is reading. The page on [measured, not modeled](/ai-agents/measured-data) goes into it.",
          "**Published definitions and limits.** What each figure counts, how attribution works and what the platform cannot do are written down and dated, so an agent and the person who reads its answer can check them.",
          `**Every visitor, cookies or not.** ${EVERY_VISITOR.en}`,
        ],
      },
      {
        h2: "What criteria must an analytics source meet for an AI agent to trust it?",
        paras: [
          "Six criteria you can hold any analytics source to, each with how your agent checks it and what we publish about it.",
        ],
        table: {
          head: ["Criterion", "How the agent checks it", "What we publish"],
          rows: [
            ["1. Measured, not modeled", "Asks for orders and revenue for a closed period and compares them with the store export.", "No sampling, no modeling. At Incapto: 95.71% of the orders and 96.53% of the revenue Shopify recorded."],
            ["2. Fresh data (real time)", "Queries the current day and compares it with the orders the store shows at that moment.", "New visits normally reach reports within 2 minutes; the Last hit stamp shows it. It held up on [Black Friday 2026](/blog/real-time-data-black-friday). Reports are aggregated."],
            ["3. Published definitions and limits", "Reads the documentation and this page before using a figure.", "Attribution is last-click by session; there is no user-level data."],
            ["4. Direct connection for agents", "Connects through the hosted MCP server, the REST API or the BigQuery export.", "The hosted server is read-only. BigQuery storage and queries are paid to Google."],
            ["5. Read-only access, one site per query", "Reads with a read-only key or token and asks one site per call on the hosted server.", "Writing exists only in channel rules, with an API key."],
            ["6. Hosting in the EU and honest limits", "Reads where the data is hosted and what is not claimed.", "Analytics data is aggregated and pseudonymised, not anonymous. No ISO 27001 or SOC 2 certification."],
          ],
        },
      },
      {
        h2: "How can an agent check the data against your orders?",
        paras: ["Run this check with your own store. It takes one closed period and one export."],
        steps: CHECK_STEPS.en,
        after: [INCAPTO.en],
      },
      {
        h2: "How can an agent read more than one site?",
        paras: ["Access depends on who the agent works for. This is how the published documentation describes it:"],
        list: MULTI.en,
        after: ["There is no master key that crosses organisations."],
      },
      {
        h2: "Is this the same as agent analytics?",
        paras: [
          "No. Agent analytics measures the traffic that AI agents and crawlers generate on a site. Verified analytics for AI agents is about the data an agent reads. Sealmetrics is not a tool to detect or classify agents or crawlers. For the first topic, see [AI agent traffic analytics](/blog/ai-agent-traffic-analytics).",
        ],
      },
      {
        h2: "How does Sealmetrics meet the criteria?",
        list: [
          "Measured, not modeled: Sealmetrics uses no sampling and no modeling. Details in [measured, not modeled](/ai-agents/measured-data).",
          "Direct connection and read-only access: a hosted MCP server with 42 read-only tools that cannot write anything, plus a REST API and BigQuery export in every plan. How to connect: [connect your agent](/ai-analytics).",
          "The whole picture, with the other pillars as they are published: [Verified Analytics for AI Agents](/ai-agents).",
          "What it is and what it is for: [cookieless analytics](/cookieless-analytics) describes how data is collected; verified analytics describes what you can trust. Why we moved the focus: [from cookieless to verified analytics](/blog/from-cookieless-to-verified-analytics).",
          "Related terms: [Verified Analytics](/glossary/verified-analytics) and [MCP](/glossary/mcp) in the [glossary](/glossary). Who is behind it: [about Sealmetrics](/about).",
        ],
      },
      {
        h2: "When is Sealmetrics not the right tool?",
        paras: ["Choose something else if you need any of these:"],
        list: NOT_RIGHT_EN,
      },
    ],
    faq: [
      {
        question: "What is verified analytics for AI agents?",
        answer: `${DEFINITION.en} ${CAVEAT.en}`,
      },
      {
        question: "Is verified analytics a certification?",
        answer: `No. ${NOT_CERTIFIED.en}`,
      },
      {
        question: "What is the difference between verified analytics and agent analytics?",
        answer: "Agent analytics measures the traffic that AI agents and crawlers generate. Verified analytics for AI agents is data an agent reads and that can be checked against your own orders. Sealmetrics is not a tool to detect or classify agents or crawlers.",
      },
      {
        question: "Do you measure visitors who reject cookies?",
        answer: "Yes. Sealmetrics uses no cookies and stores nothing on the device, so the answer to the cookie banner does not remove the visit. Whether your setup needs consent depends on your authority and on what you measure; see when consent applies (/gdpr-analytics).",
      },
      {
        question: "How do I check Sealmetrics data against my orders?",
        answer: "Export the orders of a closed period from your store, ask your agent for the orders and revenue of the same period over the read-only MCP server, and compare the totals. The free account includes 1 million human events in total and needs no card.",
      },
    ],
    faqHeading: "Questions about verified analytics",
    crumbs: [{ label: "Verified analytics for AI agents" }],
    crumbSchema: [{ name: "Verified analytics for AI agents", url: "/verified-analytics" }],
    ownerLine: OWNER.en,
    cta: {
      hook: "Before an agent works on your data, check the data. Connect Sealmetrics to your assistant, create the account there and compare its answer with your orders. No card; the first million human events are free, in total.",
    },
  },
  es: {
    url: "/es/analitica-verificada",
    kicker: "Definición",
    h1: "Analítica verificada para agentes de IA",
    description:
      "Analítica verificada para agentes de IA: datos web medidos, no modelados, con definiciones y límites publicados. Seis criterios que un agente puede cotejar con tus pedidos.",
    citable: `${DEFINITION.es} ${CAVEAT.es}`,
    lead: [POWER_LEAD.es],
    caveat: `**Qué significa «verificada» aquí.** ${CAVEAT.es}`,
    readTime: "6 min de lectura",
    pills: PILLS_VERIFIED.es,
    sections: [
      {
        h2: "¿Qué es la analítica verificada?",
        flow: FLOW_CHECK.es,
        isNot: IS_NOT_VERIFIED.es,
        paras: [
          `**${DEFINITION.es}** En un hotel, «pedidos» se lee «reservas».`,
          "**Medidos, no modelados.** Un dato medido sale de eventos que se registraron. Un dato modelado se estima a partir de otros datos. Un agente que consulta cada hora repite una estimación cada hora, así que la primera pregunta es cuál de los dos está leyendo. La página sobre [medido, no modelado](/es/agentes-ia/datos-medidos) lo desarrolla.",
          "**Definiciones y límites publicados.** Qué cuenta cada cifra, cómo funciona la atribución y qué no puede hacer la plataforma está escrito y fechado, para que un agente y la persona que lee su respuesta puedan comprobarlo.",
          `**Todos tus visitantes, con o sin cookies.** ${EVERY_VISITOR.es}`,
        ],
      },
      {
        h2: "¿Qué criterios debe cumplir una fuente de analítica para que un agente de IA confíe en ella?",
        paras: [
          "Seis criterios que puedes exigir a cualquier fuente de analítica, cada uno con cómo lo comprueba tu agente y qué publicamos sobre él.",
        ],
        table: {
          head: ["Criterio", "Cómo lo comprueba el agente", "Qué publicamos"],
          rows: [
            ["1. Medido, no modelado", "Pide pedidos e ingresos de un periodo cerrado y los compara con la exportación de la tienda.", "Sin muestreo ni modelado. En Incapto: el 95,71 % de los pedidos y el 96,53 % de los ingresos que registró Shopify."],
            ["2. Datos frescos (tiempo real)", "Consulta el día en curso y lo compara con los pedidos que muestra la tienda en ese momento.", "Las visitas nuevas llegan normalmente a los informes en menos de 2 minutos; lo muestra el sello de último hit. Aguantó el [Black Friday de 2026](/es/blog/real-time-data-black-friday). Los informes son agregados."],
            ["3. Definiciones y límites publicados", "Lee la documentación y esta página antes de usar una cifra.", "La atribución es last-click por sesión; no hay datos a nivel de usuario."],
            ["4. Conexión directa para agentes", "Se conecta por el servidor MCP alojado, la API REST o la exportación a BigQuery.", "El servidor alojado es de solo lectura. El almacenamiento y las consultas de BigQuery se pagan a Google."],
            ["5. Acceso de solo lectura, un sitio por consulta", "Lee con una clave o un token de solo lectura y consulta un sitio por llamada en el servidor alojado.", "Solo se puede escribir en las reglas de canal, con una API key."],
            ["6. Alojamiento en la UE y límites honestos", "Lee dónde están alojados los datos y qué no se afirma.", "Los datos de analítica son agregados y seudonimizados, no anónimos. Sin certificación ISO 27001 ni SOC 2."],
          ],
        },
      },
      {
        h2: "¿Cómo puede un agente cotejar los datos con tus pedidos?",
        paras: ["Haz esta comprobación con tu propia tienda. Hace falta un periodo cerrado y una exportación."],
        steps: CHECK_STEPS.es,
        after: [INCAPTO.es],
      },
      {
        h2: "¿Cómo puede un agente leer más de un sitio?",
        paras: ["El acceso depende de para quién trabaje el agente. Así lo describe la documentación publicada:"],
        list: MULTI.es,
        after: ["No existe una clave maestra que cruce organizaciones."],
      },
      {
        h2: "¿Es lo mismo que «agent analytics»?",
        paras: [
          "No. «Agent analytics» mide el tráfico que generan los agentes de IA y los crawlers en un sitio. La analítica verificada para agentes de IA trata de los datos que lee un agente. Sealmetrics no es una herramienta para detectar ni clasificar agentes o crawlers. Para el primer tema, mira [analítica del tráfico de agentes de IA](/blog/ai-agent-traffic-analytics) (en inglés).",
        ],
      },
      {
        h2: "¿Cómo cumple Sealmetrics los criterios?",
        list: [
          "Medido, no modelado: Sealmetrics no usa muestreo ni modelado. Detalle en [medido, no modelado](/es/agentes-ia/datos-medidos).",
          "Conexión directa y acceso de solo lectura: un servidor MCP alojado con 42 herramientas de solo lectura que no puede escribir nada, más una API REST y exportación a BigQuery en todos los planes. Cómo conectar: [conecta tu agente](/es/ai-analytics).",
          "La visión completa, con los demás pilares a medida que se publiquen: [Analítica verificada para agentes de IA](/es/agentes-ia).",
          "Qué es y para qué sirve: la [analítica sin cookies](/es/cookieless-analytics) describe cómo se recogen los datos; la analítica verificada describe en qué puedes confiar. Por qué cambiamos el foco: [de analítica sin cookies a analítica verificada](/es/blog/from-cookieless-to-verified-analytics).",
          "Términos relacionados: [Analítica verificada](/es/glossary/verified-analytics) y [MCP](/es/glossary/mcp) en el [glosario](/es/glossary). Quién está detrás: [sobre Sealmetrics](/es/about).",
        ],
      },
      {
        h2: "¿Cuándo no somos la herramienta adecuada?",
        paras: ["Elige otra si necesitas alguna de estas cosas:"],
        list: NOT_RIGHT_ES,
      },
    ],
    faq: [
      {
        question: "¿Qué es la analítica verificada para agentes de IA?",
        answer: `${DEFINITION.es} ${CAVEAT.es}`,
      },
      {
        question: "¿La analítica verificada es una certificación?",
        answer: `No. ${NOT_CERTIFIED.es}`,
      },
      {
        question: "¿En qué se diferencia la analítica verificada de «agent analytics»?",
        answer: "«Agent analytics» mide el tráfico que generan los agentes de IA y los crawlers. La analítica verificada para agentes de IA son datos que lee un agente y que se pueden cotejar con tus propios pedidos. Sealmetrics no es una herramienta para detectar ni clasificar agentes o crawlers.",
      },
      {
        question: "¿Medís a los visitantes que rechazan las cookies?",
        answer: "Sí. Sealmetrics no usa cookies ni guarda nada en el dispositivo, así que la respuesta al banner de cookies no elimina la visita. Si tu instalación necesita consentimiento depende de tu autoridad y de lo que midas; mira cuándo se aplica el consentimiento (/es/gdpr-analytics).",
      },
      {
        question: "¿Cómo coteja los datos de Sealmetrics con mis pedidos?",
        answer: "Exporta los pedidos de un periodo cerrado de tu tienda, pide a tu agente los pedidos y los ingresos del mismo periodo por el servidor MCP de solo lectura y compara los totales. La cuenta gratuita incluye 1 millón de eventos humanos en total y no pide tarjeta.",
      },
    ],
    faqHeading: "Preguntas sobre la analítica verificada",
    crumbs: [{ label: "Analítica verificada para agentes de IA" }],
    crumbSchema: [{ name: "Analítica verificada para agentes de IA", url: "/es/analitica-verificada" }],
    ownerLine: OWNER.es,
    cta: {
      hook: "Antes de que un agente trabaje con tus datos, comprueba los datos. Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y compara su respuesta con tus pedidos. Sin tarjeta; el primer millón de eventos humanos es gratis, en total.",
    },
  },
};

/* ------------------------------------------------------------------ */
/* Brief 14: hub /ai-agents                                             */
/* ------------------------------------------------------------------ */

export const hub: Record<L, Page> = {
  en: {
    url: "/ai-agents",
    kicker: "Category",
    h1: "Verified Analytics for AI Agents",
    description:
      "Sealmetrics is verified analytics for AI agents: visitors measured with or without cookies, in real time, in data your agent can check against your orders.",
    citable:
      "Sealmetrics is verified analytics for AI agents, built for eCommerce and hotel teams. It measures visitors whether or not they accept cookies, updates reports in minutes and gives AI assistants measured, not modeled data that can be compared with your store's or hotel's backend records.",
    lead: [`${POWER_LEAD.en} The full definition and the criteria are on [verified analytics](/verified-analytics).`],
    caveat: `**What “verified” means here.** ${CAVEAT.en}`,
    readTime: "5 min read",
    pills: PILLS_HUB.en,
    sections: [
      {
        h2: "A human doubts a strange number. An agent acts on it.",
        paras: [
          "A person who sees an odd figure stops and asks. An agent that queries your analytics every hour keeps working with whatever it reads. If that figure is modeled, the agent repeats the estimate hour after hour (an illustration, not a measured figure). The agents are yours: they act, Sealmetrics does not.",
          "Your agents will be only as good as the data you feed them. That is why we describe the data in terms an agent and a person can check: [verified analytics](/verified-analytics). Why the focus moved: [from cookieless to verified analytics](/blog/from-cookieless-to-verified-analytics).",
        ],
      },
      {
        h2: "What are the six pillars?",
        paras: ["Each pillar is a criterion from the definition, and each one is something your agent can check."],
        cards: [
          { title: "Measured, not modeled", text: "What is recorded, not estimated, and how an agent checks it against your orders.", href: "/ai-agents/measured-data", icon: "database" },
          { title: "Real-time data", text: "Aggregated data the agent can read as hits are processed, and how to check how fresh it is.", href: "/ai-agents/real-time", icon: "clock" },
          { title: "Data that explains itself", text: "Definitions, attribution rule and limits published in the docs, readable by an agent.", href: "/ai-agents/clear-semantics", icon: "book" },
          { title: "Connects in minutes", text: "Hosted MCP server, API key or local server. Steps in [connect your agent](/ai-analytics).", href: "/ai-analytics", icon: "plug" },
          { title: "Safe access", text: "Read-only by design: the hosted MCP server cannot write anything, and each call reads one site. Access options in [verified analytics](/verified-analytics).", icon: "lock" },
          { title: "Privacy that keeps the data", text: "No cookies, no profiles, nothing stored on the device. Pseudonymised, aggregated data hosted and processed only in the EU.", icon: "scale" },
        ],
      },
      {
        h2: "What proof is there?",
        paras: [INCAPTO.en],
      },
      {
        h2: "When is Sealmetrics not the right tool?",
        paras: ["Choose something else if you need any of these:"],
        list: NOT_RIGHT_EN,
      },
      {
        h2: "Is this agent analytics?",
        paras: [
          "No. Agent analytics measures the traffic that AI agents and crawlers generate on a site. Here the agent is the reader of your data, not the thing measured. See [AI agent traffic analytics](/blog/ai-agent-traffic-analytics) for the other topic.",
        ],
      },
      {
        h2: "How do I connect my agent in three steps?",
        paras: ["This is the short version. The steps for each client are in [connect your agent](/ai-analytics), and [MCP](/glossary/mcp) is explained in the glossary."],
        steps: [
          {
            name: "Open a free account",
            text: "The free account includes 1 million human events in total and needs no card. Register at [my.sealmetrics.com](https://my.sealmetrics.com/register).",
          },
          {
            name: "Add the read-only MCP server to your assistant",
            text: "One URL, hosted by Sealmetrics. The hosted server cannot write anything.",
            code: [{ label: "Claude Code", language: "bash", body: `claude mcp add --transport http sealmetrics ${MCP_ENDPOINT}` }],
          },
          {
            name: "Ask a question and compare the answer",
            text: "Ask for last week's revenue by channel and compare it with your store export. To work with several sites, see the access options on [verified analytics](/verified-analytics).",
          },
        ],
      },
    ],
    faq: [
      {
        question: "What is Sealmetrics for AI agents?",
        answer: "Sealmetrics is a cookieless web analytics platform for eCommerce and hotel teams that need to attribute revenue and query their data with AI assistants. Agents read it through a hosted, read-only MCP server, a REST API and a BigQuery export.",
      },
      {
        question: "What does verified analytics for AI agents mean?",
        answer: `${DEFINITION.en} ${CAVEAT.en} ${NOT_CERTIFIED.en}`,
      },
      {
        question: "Can an AI agent change my Sealmetrics data?",
        answer: "Not through the hosted MCP server: it is read-only and cannot write anything. Writing exists only in channel rules, through an API key.",
      },
      {
        question: "Is this the same as agent analytics?",
        answer: "No. Agent analytics measures the traffic that AI agents and crawlers generate on a site. Sealmetrics gives your agents measured data and is not a tool to detect or classify agents or crawlers.",
      },
      {
        question: "Where is the data hosted?",
        answer: "Analytics data is hosted and processed only in the EU. It is aggregated and pseudonymised (not anonymous), with nothing stored on the visitor's device.",
      },
      {
        question: "How much does it cost to try?",
        answer: "The free account includes 1 million human events in total and needs no card. For enterprise needs, you can book a demo.",
      },
    ],
    faqHeading: "Questions about verified analytics for AI agents",
    crumbs: [{ label: "Verified analytics for AI agents" }],
    crumbSchema: [{ name: "Verified analytics for AI agents", url: "/ai-agents" }],
    ownerLine: OWNER.en,
    cta: {
      hook: "Connect Sealmetrics to your assistant, create the account there and check its answers against your own orders. No card; the first million human events are free, in total.",
      secondary: { href: "/pricing/", label: "See pricing" },
    },
  },
  es: {
    url: "/es/agentes-ia",
    kicker: "Categoría",
    h1: "Analítica verificada para agentes de IA",
    description:
      "Sealmetrics es analítica verificada para agentes de IA: visitantes medidos con o sin cookies, en tiempo real, con datos que tu agente coteja con tus pedidos.",
    citable:
      "Sealmetrics es analítica verificada para agentes de IA, hecha para equipos de eCommerce y hoteles. Mide a los visitantes acepten o no las cookies, actualiza los informes en minutos y da a los asistentes de IA datos medidos, no modelados, cotejables con el backend de tu tienda o de tu hotel.",
    lead: [`${POWER_LEAD.es} La definición completa y los criterios están en [analítica verificada](/es/analitica-verificada).`],
    caveat: `**Qué significa «verificada» aquí.** ${CAVEAT.es}`,
    readTime: "5 min de lectura",
    pills: PILLS_HUB.es,
    sections: [
      {
        h2: "Un humano duda de un dato raro. Un agente actúa con él.",
        paras: [
          "Una persona que ve una cifra extraña se detiene y pregunta. Un agente que consulta tu analítica cada hora sigue trabajando con lo que lee. Si esa cifra está modelada, el agente repite la estimación hora tras hora (una ilustración, no una cifra medida). Los agentes son tuyos: actúan ellos, Sealmetrics no.",
          "Tus agentes serán tan buenos como los datos con los que los alimentes. Por eso describimos los datos en términos que un agente y una persona pueden comprobar: [analítica verificada](/es/analitica-verificada). Por qué cambió el foco: [de analítica sin cookies a analítica verificada](/es/blog/from-cookieless-to-verified-analytics).",
        ],
      },
      {
        h2: "¿Cuáles son los seis pilares?",
        paras: ["Cada pilar es un criterio de la definición, y cada uno es algo que tu agente puede comprobar."],
        cards: [
          { title: "Medido, no modelado", text: "Lo que se registra, no se estima, y cómo lo coteja un agente con tus pedidos.", href: "/es/agentes-ia/datos-medidos", icon: "database" },
          { title: "Datos en tiempo real", text: "Datos agregados que el agente puede leer según se procesan los hits, y cómo comprobar lo frescos que son.", href: "/es/agentes-ia/datos-en-tiempo-real", icon: "clock" },
          { title: "Un dato que se explica solo", text: "Definiciones, regla de atribución y límites publicados en las docs, legibles por un agente.", href: "/es/agentes-ia/datos-sin-ambiguedad", icon: "book" },
          { title: "Se conecta en minutos", text: "Servidor MCP alojado, clave de API o servidor local. Pasos en [conecta tu agente](/es/ai-analytics).", href: "/es/ai-analytics", icon: "plug" },
          { title: "Acceso seguro", text: "De solo lectura por diseño: el MCP alojado no puede escribir nada y cada llamada lee un sitio. Opciones de acceso en [analítica verificada](/es/analitica-verificada).", icon: "lock" },
          { title: "Privacidad que no pierde datos", text: "Sin cookies, sin perfiles, nada guardado en el dispositivo. Datos seudonimizados y agregados, alojados y tratados solo en la UE.", icon: "scale" },
        ],
      },
      {
        h2: "¿Qué pruebas hay?",
        paras: [INCAPTO.es],
      },
      {
        h2: "¿Cuándo no somos la herramienta adecuada?",
        paras: ["Elige otra si necesitas alguna de estas cosas:"],
        list: NOT_RIGHT_ES,
      },
      {
        h2: "¿Es esto «agent analytics»?",
        paras: [
          "No. «Agent analytics» mide el tráfico que generan los agentes de IA y los crawlers en un sitio. Aquí el agente es el lector de tus datos, no lo medido. Para el otro tema, mira [analítica del tráfico de agentes de IA](/blog/ai-agent-traffic-analytics) (en inglés).",
        ],
      },
      {
        h2: "¿Cómo conecto mi agente en tres pasos?",
        paras: ["Esta es la versión corta. Los pasos para cada cliente están en [conecta tu agente](/es/ai-analytics), y el [MCP](/es/glossary/mcp) se explica en el glosario."],
        steps: [
          {
            name: "Abre una cuenta gratis",
            text: "La cuenta gratuita incluye 1 millón de eventos humanos en total y no pide tarjeta. Regístrate en [my.sealmetrics.com](https://my.sealmetrics.com/register).",
          },
          {
            name: "Añade el servidor MCP de solo lectura a tu asistente",
            text: "Una URL, alojada por Sealmetrics. El servidor alojado no puede escribir nada.",
            code: [{ label: "Claude Code", language: "bash", body: `claude mcp add --transport http sealmetrics ${MCP_ENDPOINT}` }],
          },
          {
            name: "Haz una pregunta y compara la respuesta",
            text: "Pide los ingresos de la semana pasada por canal y compáralos con la exportación de tu tienda. Para trabajar con varios sitios, mira las opciones de acceso en [analítica verificada](/es/analitica-verificada).",
          },
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué es Sealmetrics para agentes de IA?",
        answer: "Sealmetrics es una plataforma de analítica web sin cookies para equipos de eCommerce y hoteles que necesitan atribuir ingresos y consultar sus datos con asistentes de IA. Los agentes la leen por un servidor MCP alojado de solo lectura, una API REST y una exportación a BigQuery.",
      },
      {
        question: "¿Qué significa analítica verificada para agentes de IA?",
        answer: `${DEFINITION.es} ${CAVEAT.es} ${NOT_CERTIFIED.es}`,
      },
      {
        question: "¿Puede un agente de IA cambiar mis datos de Sealmetrics?",
        answer: "No por el servidor MCP alojado: es de solo lectura y no puede escribir nada. Solo se puede escribir en las reglas de canal, con una API key.",
      },
      {
        question: "¿Es lo mismo que «agent analytics»?",
        answer: "No. «Agent analytics» mide el tráfico que generan los agentes de IA y los crawlers en un sitio. Sealmetrics da a tus agentes datos medidos y no es una herramienta para detectar ni clasificar agentes o crawlers.",
      },
      {
        question: "¿Dónde están alojados los datos?",
        answer: "Los datos de analítica se alojan y se tratan solo en la UE. Son agregados y seudonimizados (no anónimos), y no se guarda nada en el dispositivo del visitante.",
      },
      {
        question: "¿Cuánto cuesta probarlo?",
        answer: "La cuenta gratuita incluye 1 millón de eventos humanos en total y no pide tarjeta. Si necesitas una solución enterprise, puedes reservar una demo.",
      },
    ],
    faqHeading: "Preguntas sobre la analítica verificada para agentes de IA",
    crumbs: [{ label: "Analítica verificada para agentes de IA" }],
    crumbSchema: [{ name: "Analítica verificada para agentes de IA", url: "/es/agentes-ia" }],
    ownerLine: OWNER.es,
    cta: {
      hook: "Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y comprueba sus respuestas con tus propios pedidos. Sin tarjeta; el primer millón de eventos humanos es gratis, en total.",
      secondary: { href: "/es/pricing/", label: "Ver precios" },
    },
  },
};

/* ------------------------------------------------------------------ */
/* Brief 15: pillar 1 /ai-agents/measured-data                          */
/* ------------------------------------------------------------------ */

const GOOGLE_URL = "https://support.google.com/analytics/answer/11161109";

export const pillar1: Record<L, Page> = {
  en: {
    url: "/ai-agents/measured-data",
    kicker: "Pillar 1 of 6",
    h1: "Your agent decides with what you measure. Make it real.",
    description:
      "Measured data is recorded at the visit; modeled data is estimated. What it means for an AI agent that queries every hour, with one real store and how to check it.",
    citable:
      "Measured data is what was recorded at the moment of the visit. Modeled data is estimated from other data, so an agent that queries every hour gets the same estimate every hour. Sealmetrics reports what it recorded, which is not every visit: verified means comparable with your store's or hotel's backend records, not a certification.",
    caveat: `**What “verified” means here.** ${CAVEAT.en}`,
    readTime: "6 min read",
    pills: PILLS_P1.en,
    sections: [
      {
        h2: "What is the difference between measured and modeled data?",
        flow: FLOW_P1.en,
        isNot: IS_NOT_P1.en,
        table: {
          head: ["", "Measured", "Modeled"],
          rows: [
            ["What it is", "An event that was recorded when the visit happened.", "An estimate built from other data."],
            ["Example", "An order recorded with its channel.", `Behavioral modeling for consent mode in GA4 ([Google, checked 9 December 2026](${GOOGLE_URL})).`],
            ["For an agent", "It reads a figure that can be below your backend, and you can see by how much.", "It reads a figure partly made of estimates, and repeats it every time it asks."],
          ],
        },
        after: [
          `According to Google's help page (checked 9 December 2026), behavioral modeling uses machine learning to model the behavior of users who decline analytics cookies, based on similar users who accept them. Google says it needs at least 1,000 events per day with analytics storage denied for at least 7 days, and at least 1,000 daily users sending events with analytics storage granted for at least 7 of the previous 28 days ([source](${GOOGLE_URL})). That is a legitimate method and it is an estimate. We describe only what Google says: we do not claim that every tool works this way.`,
          "Sealmetrics uses no sampling and no modeling. The figures are measured, not modeled.",
        ],
      },
      {
        h2: "What does the consent banner cost you in data?",
        paras: [
          "It depends on the setup. Where a visitor who rejects the banner is not recorded, that visit is missing from the figure, or an estimate fills the gap. Which of the two happens depends on the tool.",
          "In Sealmetrics, where audience measurement does not require consent, visits that reject the banner are counted too; whether that applies to you depends on your authority and on what you measure. The page on [when consent is required](/when-is-consent-required) explains it, and [what a consent banner loses](/complete-data) covers the setup that relies on one.",
        ],
      },
      {
        h2: "What does this look like in a real store?",
        paras: [INCAPTO.en],
      },
      {
        h2: "How does an agent check it?",
        paras: ["The check uses the read-only MCP server and your own export. It is not automatic."],
        steps: CHECK_STEPS.en,
      },
      {
        h2: "When is Sealmetrics not the right tool?",
        paras: ["Measured is not the same as complete. Choose something else if you need any of these:"],
        list: NOT_RIGHT_EN,
      },
      {
        h2: "Where do the other pillars go from here?",
        list: [
          "Definition and criteria: [verified analytics](/verified-analytics) and the [category overview](/ai-agents).",
          "Connect an agent: [connect your agent](/ai-analytics).",
          "Related glossary entries: [cookieless analytics](/glossary/cookieless-analytics), [data loss in analytics](/glossary/data-loss-in-analytics), [Verified Analytics](/glossary/verified-analytics) and [MCP](/glossary/mcp).",
          "Real-time data: [pillar 2](/ai-agents/real-time). Data that explains itself: [pillar 3](/ai-agents/clear-semantics). Safe access and EU data with honest limits: in preparation. They will be linked here as they are published.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the difference between measured and modeled analytics data?",
        answer: "Measured data comes from events that were recorded. Modeled data is estimated from other data. Google's behavioral modeling for consent mode, for example, estimates the behavior of users who decline analytics cookies from similar users who accept them (Google, checked 9 December 2026). Sealmetrics uses no sampling and no modeling.",
      },
      {
        question: "Can I trust my AI agent's analytics data?",
        answer: "You can check it. Export the orders of a closed period from your store, ask the agent for the orders and revenue of the same period over the read-only MCP server and compare the totals. Verified means comparable, not certified.",
      },
      {
        question: "How close does measured data get to my real orders?",
        answer: "At Incapto, a Shopify store, Sealmetrics recorded 95.71% of the orders and 96.53% of the revenue of Shopify's Online Store channel over 48 days, from 14 June to 31 July 2026. Run the same check on your own store: coverage depends on the implementation.",
      },
      {
        question: "Do visits that reject the cookie banner count in Sealmetrics?",
        answer: "Where audience measurement does not require consent, visits that reject the banner are counted too. Whether that applies depends on your authority and on what you measure.",
      },
      {
        question: "Which tools does the agent use to check the figures?",
        answer: "The hosted MCP server has 42 read-only tools, for example get_conversions and get_channels. The hosted server cannot write anything.",
      },
    ],
    faqHeading: "Questions about measured, not modeled",
    crumbs: [{ label: "Verified analytics for AI agents", href: "/ai-agents" }, { label: "Measured, not modeled" }],
    crumbSchema: [
      { name: "Verified analytics for AI agents", url: "/ai-agents" },
      { name: "Measured, not modeled", url: "/ai-agents/measured-data" },
    ],
    ownerLine: OWNER.en,
    cta: {
      hook: "Do not take the difference on trust. Connect Sealmetrics to your assistant, create the account there and compare its totals with your store export. No card; the first million human events are free, in total.",
      secondary: { href: "/pricing/", label: "See pricing" },
    },
  },
  es: {
    url: "/es/agentes-ia/datos-medidos",
    kicker: "Pilar 1 de 6",
    h1: "Tu agente decide con lo que mides. Que sea real.",
    description:
      "El dato medido se registra en la visita; el modelado se estima. Qué implica para un agente de IA que consulta cada hora, con una tienda real y cómo comprobarlo.",
    citable:
      "Un dato medido es lo que se registró en la visita. Uno modelado se estima a partir de otros datos, así que un agente que consulta cada hora recibe la misma estimación cada hora. Sealmetrics informa de lo que registró, que no es cada visita: verificada significa comparable con el backend de tu tienda o de tu hotel, no una certificación.",
    caveat: `**Qué significa «verificada» aquí.** ${CAVEAT.es}`,
    readTime: "6 min de lectura",
    pills: PILLS_P1.es,
    sections: [
      {
        h2: "¿Qué diferencia hay entre datos medidos y datos modelados?",
        flow: FLOW_P1.es,
        isNot: IS_NOT_P1.es,
        table: {
          head: ["", "Medido", "Modelado"],
          rows: [
            ["Qué es", "Un evento que se registró cuando ocurrió la visita.", "Una estimación construida a partir de otros datos."],
            ["Ejemplo", "Un pedido registrado con su canal.", `El modelado de comportamiento del modo de consentimiento de GA4 ([Google, consultado el 9 de diciembre de 2026](${GOOGLE_URL})).`],
            ["Para un agente", "Lee una cifra que puede quedar por debajo de tu backend, y puedes ver cuánto.", "Lee una cifra hecha en parte de estimaciones, y la repite cada vez que pregunta."],
          ],
        },
        after: [
          `Según la página de ayuda de Google (consultada el 9 de diciembre de 2026), el modelado de comportamiento usa aprendizaje automático para modelar el comportamiento de los usuarios que rechazan las cookies de analítica, a partir de usuarios similares que las aceptan. Google dice que necesita al menos 1.000 eventos al día con el almacenamiento de analítica denegado durante al menos 7 días, y al menos 1.000 usuarios diarios que envíen eventos con el almacenamiento de analítica concedido durante al menos 7 de los 28 días anteriores ([fuente](${GOOGLE_URL})). Es un método legítimo y es una estimación. Describimos solo lo que dice Google: no afirmamos que todas las herramientas funcionen así.`,
          "Sealmetrics no usa muestreo ni modelado. Las cifras son medidas, no modeladas.",
        ],
      },
      {
        h2: "¿Cuántos datos te cuesta el banner de cookies?",
        paras: [
          "Depende de la configuración. Donde un visitante que rechaza el banner no se registra, esa visita falta en la cifra, o una estimación rellena el hueco. Cuál de las dos cosas ocurre depende de la herramienta.",
          "En Sealmetrics, donde la medición de audiencia no necesita consentimiento, las visitas que rechazan el banner también se cuentan; que eso se aplique a ti depende de tu autoridad y de lo que midas. La página sobre [cuándo hace falta consentimiento](/es/cuando-hace-falta-consentimiento) lo explica, y [lo que pierde el banner de consentimiento](/es/complete-data) cuenta el caso de una configuración que depende de uno.",
        ],
      },
      {
        h2: "¿Cómo se ve esto en una tienda real?",
        paras: [INCAPTO.es],
      },
      {
        h2: "¿Cómo lo comprueba un agente?",
        paras: ["La comprobación usa el servidor MCP de solo lectura y tu propia exportación. No es automática."],
        steps: CHECK_STEPS.es,
      },
      {
        h2: "¿Cuándo no somos la herramienta adecuada?",
        paras: ["Medido no es lo mismo que completo. Elige otra si necesitas alguna de estas cosas:"],
        list: NOT_RIGHT_ES,
      },
      {
        h2: "¿Adónde llevan los demás pilares?",
        list: [
          "Definición y criterios: [analítica verificada](/es/analitica-verificada) y la [visión general de la categoría](/es/agentes-ia).",
          "Conectar un agente: [conecta tu agente](/es/ai-analytics).",
          "Entradas relacionadas del glosario: [analítica sin cookies](/es/glossary/cookieless-analytics), [pérdida de datos en analítica](/es/glossary/data-loss-in-analytics), [Analítica verificada](/es/glossary/verified-analytics) y [MCP](/es/glossary/mcp).",
          "Datos en tiempo real: [pilar 2](/es/agentes-ia/datos-en-tiempo-real). Un dato que se explica solo: [pilar 3](/es/agentes-ia/datos-sin-ambiguedad). Acceso seguro y datos en la UE con límites honestos: en preparación. Se enlazarán aquí a medida que se publiquen.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué diferencia hay entre datos de analítica medidos y modelados?",
        answer: "Un dato medido sale de eventos que se registraron. Un dato modelado se estima a partir de otros datos. El modelado de comportamiento del modo de consentimiento de Google, por ejemplo, estima el comportamiento de los usuarios que rechazan las cookies de analítica a partir de usuarios similares que las aceptan (Google, consultado el 9 de diciembre de 2026). Sealmetrics no usa muestreo ni modelado.",
      },
      {
        question: "¿Puedo fiarme de los datos de analítica de mi agente de IA?",
        answer: "Puedes comprobarlos. Exporta los pedidos de un periodo cerrado de tu tienda, pide al agente los pedidos y los ingresos del mismo periodo por el servidor MCP de solo lectura y compara los totales. Verificada significa comparable, no certificada.",
      },
      {
        question: "¿Cuánto se acerca el dato medido a mis pedidos reales?",
        answer: "En Incapto, una tienda Shopify, Sealmetrics registró el 95,71 % de los pedidos y el 96,53 % de los ingresos del canal Online Store de Shopify en 48 días, del 14 de junio al 31 de julio de 2026. Haz la misma comprobación con tu tienda: la cobertura depende de la implementación.",
      },
      {
        question: "¿Cuentan en Sealmetrics las visitas que rechazan el banner de cookies?",
        answer: "Donde la medición de audiencia no necesita consentimiento, las visitas que rechazan el banner también se cuentan. Que eso se aplique depende de tu autoridad y de lo que midas.",
      },
      {
        question: "¿Qué herramientas usa el agente para comprobar las cifras?",
        answer: "El servidor MCP alojado tiene 42 herramientas de solo lectura, por ejemplo get_conversions y get_channels. El servidor alojado no puede escribir nada.",
      },
    ],
    faqHeading: "Preguntas sobre medido, no modelado",
    crumbs: [{ label: "Analítica verificada para agentes de IA", href: "/es/agentes-ia" }, { label: "Medido, no modelado" }],
    crumbSchema: [
      { name: "Analítica verificada para agentes de IA", url: "/es/agentes-ia" },
      { name: "Medido, no modelado", url: "/es/agentes-ia/datos-medidos" },
    ],
    ownerLine: OWNER.es,
    cta: {
      hook: "No des la diferencia por buena sin más. Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y compara sus totales con la exportación de tu tienda. Sin tarjeta; el primer millón de eventos humanos es gratis, en total.",
      secondary: { href: "/es/pricing/", label: "Ver precios" },
    },
  },
};

/* ------------------------------------------------------------------ */
/* Brief 16: pillar 2, real-time data                                   */
/* Conditioned (CMO, 9 Dec): no "guaranteed" until the /sla PR is       */
/* merged; Black Friday / Cyber Monday 2026 allowed by Rafa (9 Dec), no */
/* figures, no media or elections; no alerts; "no live view" with label. */
/* ------------------------------------------------------------------ */

export const pillar2: Record<L, Page> = {
  en: {
    url: "/ai-agents/real-time",
    kicker: "Pillar 2 of 6",
    h1: "Real-time data your agent can act on",
    description:
      "Real-time data in Sealmetrics: reports, the API and the hosted MCP server read hits as they are processed, with no daily batch. What it means for an AI agent and how to check it yourself.",
    citable:
      "Real-time data: reports, the API and the MCP server read hits as they are processed, with no daily batch to wait for. There is no separate live view. For an AI agent that queries every hour, that means it reads the current aggregated figures, not yesterday's, and you can check them yourself.",
    caveat: `**What “verified” means here.** ${CAVEAT.en}`,
    readTime: "5 min read",
    pills: PILLS_P2.en,
    sections: [
      {
        h2: "Why does an AI agent need current data?",
        flow: FLOW_P2.en,
        isNot: IS_NOT_P2.en,
        paras: [
          "An agent that queries your analytics every hour decides with whatever it reads at that moment. If the figure is a day old, the agent works on yesterday, which is of little use when a campaign is running or traffic is moving fast.",
          "The agents are yours: they act, Sealmetrics does not. What we provide is the data they read, with no daily batch in between. See how it works without cookies in our [cookieless analytics guide](/cookieless-analytics/).",
        ],
      },
      {
        h2: "How is real-time data available to the agent?",
        table: {
          head: ["Where", "What the agent or you read", "Access"],
          rows: [
            ["Reports", "Aggregated figures in the dashboard, such as the Overview report.", "Sign in to your account."],
            ["API", "The same aggregated data, queried by your own code or agent.", "REST API with an API key."],
            ["Hosted MCP server", "The same aggregated data, queried by an AI assistant.", "42 read-only tools. The hosted server cannot write anything."],
          ],
        },
        after: [
          "The three read the same aggregated, pseudonymised data, hosted in the EU. Steps to connect an assistant are in [connect your agent](/ai-analytics).",
        ],
      },
      {
        h2: "What happens on peak days?",
        paras: [
          "**It holds up on Black Friday.** Real-time data held up through Black Friday and Cyber Monday 2026: reports and the API kept reading hits as they were processed while traffic peaked.",
          "We publish no figure for it on this page: a number appears here only once it has been verified.",
        ],
      },
      {
        h2: "How can you check it yourself?",
        paras: ["You do not need to trust the label. A short test shows how fresh the data is on your own site."],
        steps: [
          {
            name: "Visit your own site",
            text: "Open a page of your site in a normal browser window and note the time.",
          },
          {
            name: "Look at the Last hit stamp",
            text: "In the Overview report, the Last hit stamp shows the time of the last hit received. It updates around one minute after a visit is recorded.",
          },
          {
            name: "Ask your agent",
            text: "Connect the read-only MCP server and ask the agent for today's visits. Compare what it reads with the Overview report.",
          },
        ],
      },
      {
        h2: "What does real-time data not include?",
        paras: ["Knowing the limits matters as much as the label:"],
        list: [
          "There is no separate live view, and no live view of individual visitors: reports are aggregated.",
          "No reconstruction of a single user's journey: Sealmetrics keeps no persistent user identifier.",
          "No promise of an exact delay: new hits normally appear in reports within 2 minutes, a typical figure and not a guaranteed latency. The Last hit stamp is a way to check.",
        ],
      },
      {
        h2: "Where do the other pillars go from here?",
        list: [
          "Definition and criteria: [verified analytics](/verified-analytics) and the [category overview](/ai-agents).",
          "Pillar 1: [measured, not modeled](/ai-agents/measured-data). Pillar 3: [data that explains itself](/ai-agents/clear-semantics).",
          "Connect an agent: [connect your agent](/ai-analytics).",
          "Related glossary entries: [cookieless analytics](/glossary/cookieless-analytics), [Verified Analytics](/glossary/verified-analytics) and [MCP](/glossary/mcp).",
          "Safe access and EU data with honest limits: in preparation. They will be linked here as they are published.",
        ],
      },
    ],
    faq: [
      {
        question: "What does real-time data mean in Sealmetrics?",
        answer: "Reports, the API and the MCP server read hits as they are processed, with no daily batch to wait for. There is no separate live view.",
      },
      {
        question: "Is there a live view of my visitors?",
        answer: "No. Reports are aggregated, so there is no live view of individual visitors. You see aggregated figures as hits are processed.",
      },
      {
        question: "How can an AI agent read the data?",
        answer: "Through the hosted MCP server, which has 42 read-only tools, or through the REST API. The hosted server cannot write anything.",
      },
      {
        question: "How can I check how fresh the data is?",
        answer: "Visit a page of your own site and look at the Last hit stamp in the Overview report. It shows the time of the last hit received and updates around one minute after a visit is recorded.",
      },
      {
        question: "Does it show the journey of each user?",
        answer: "No. Sealmetrics reports aggregated, pseudonymised data and keeps no persistent user identifier, so it does not rebuild a single user's journey.",
      },
    ],
    faqHeading: "Questions about real-time data",
    crumbs: [{ label: "Verified analytics for AI agents", href: "/ai-agents" }, { label: "Real-time data" }],
    crumbSchema: [
      { name: "Verified analytics for AI agents", url: "/ai-agents" },
      { name: "Real-time data", url: "/ai-agents/real-time" },
    ],
    ownerLine: OWNER.en,
    cta: {
      hook: "Check the freshness on your own site. Create the account from your assistant, install the tracking code, visit a page and watch it arrive in the report. No card; the first million human events are free, in total.",
      secondary: { href: "/pricing/", label: "See pricing" },
    },
  },
  es: {
    url: "/es/agentes-ia/datos-en-tiempo-real",
    kicker: "Pilar 2 de 6",
    h1: "Datos en tiempo real que tu agente puede usar",
    description:
      "Datos en tiempo real en Sealmetrics: los informes, la API y el servidor MCP alojado leen los hits según se procesan, sin lote diario. Qué implica para un agente de IA y cómo comprobarlo tú mismo.",
    citable:
      "Datos en tiempo real: los informes, la API y el servidor MCP leen los hits según se procesan, sin esperar a un lote diario. No hay una vista en vivo aparte. Para un agente de IA que consulta cada hora, significa que lee las cifras agregadas actuales, no las de ayer, y tú puedes comprobarlas.",
    caveat: `**Qué significa «verificada» aquí.** ${CAVEAT.es}`,
    readTime: "5 min de lectura",
    pills: PILLS_P2.es,
    sections: [
      {
        h2: "¿Por qué necesita un agente de IA datos actuales?",
        flow: FLOW_P2.es,
        isNot: IS_NOT_P2.es,
        paras: [
          "Un agente que consulta tu analítica cada hora decide con lo que lee en ese momento. Si la cifra tiene un día, el agente trabaja con lo de ayer, que sirve de poco cuando hay una campaña en marcha o el tráfico se mueve rápido.",
          "Los agentes son tuyos: actúan ellos, Sealmetrics no. Lo que ponemos es el dato que leen, sin un lote diario por medio. Mira cómo funciona sin cookies en nuestra [guía de analítica sin cookies](/es/cookieless-analytics/).",
        ],
      },
      {
        h2: "¿Cómo accede el agente a los datos en tiempo real?",
        table: {
          head: ["Dónde", "Qué leen el agente o tú", "Acceso"],
          rows: [
            ["Informes", "Cifras agregadas en el panel, como el informe Overview.", "Inicia sesión en tu cuenta."],
            ["API", "Los mismos datos agregados, consultados por tu código o tu agente.", "API REST con una clave de API."],
            ["Servidor MCP alojado", "Los mismos datos agregados, consultados por un asistente de IA.", "42 herramientas de solo lectura. El servidor alojado no puede escribir nada."],
          ],
        },
        after: [
          "Las tres leen los mismos datos agregados y seudonimizados, alojados en la UE. Los pasos para conectar un asistente están en [conecta tu agente](/es/ai-analytics).",
        ],
      },
      {
        h2: "¿Qué pasa en los días de pico?",
        paras: [
          "**Aguanta el Black Friday.** Los datos en tiempo real aguantaron el Black Friday y el Cyber Monday de 2026: los informes y la API siguieron leyendo los hits según se procesaban mientras el tráfico se disparaba.",
          "En esta página no publicamos ninguna cifra: un número solo aparecerá aquí cuando esté verificado.",
        ],
      },
      {
        h2: "¿Cómo puedes comprobarlo tú mismo?",
        paras: ["No hace falta fiarse de la etiqueta. Una prueba corta muestra lo fresco que es el dato en tu propia web."],
        steps: [
          {
            name: "Visita tu propia web",
            text: "Abre una página de tu web en una ventana normal del navegador y anota la hora.",
          },
          {
            name: "Mira la marca Last hit",
            text: "En el informe Overview, la marca Last hit muestra la hora del último hit recibido. Se actualiza en torno a un minuto después de una visita registrada.",
          },
          {
            name: "Pregunta a tu agente",
            text: "Conecta el servidor MCP de solo lectura y pide al agente las visitas de hoy. Compara lo que lee con el informe Overview.",
          },
        ],
      },
      {
        h2: "¿Qué no incluyen los datos en tiempo real?",
        paras: ["Conocer los límites importa tanto como la etiqueta:"],
        list: [
          "No hay una vista en vivo aparte, ni una vista en vivo de visitantes individuales: los informes son agregados.",
          "No se reconstruye el recorrido de un usuario concreto: Sealmetrics no guarda un identificador de usuario persistente.",
          "No se promete un retraso exacto: los hits nuevos aparecen normalmente en los informes en menos de 2 minutos, una cifra habitual y no una latencia garantizada. La marca Last hit sirve para comprobar.",
        ],
      },
      {
        h2: "¿Adónde llevan los demás pilares?",
        list: [
          "Definición y criterios: [analítica verificada](/es/analitica-verificada) y la [visión general de la categoría](/es/agentes-ia).",
          "Pilar 1: [medido, no modelado](/es/agentes-ia/datos-medidos). Pilar 3: [un dato que se explica solo](/es/agentes-ia/datos-sin-ambiguedad).",
          "Conectar un agente: [conecta tu agente](/es/ai-analytics).",
          "Entradas relacionadas del glosario: [analítica sin cookies](/es/glossary/cookieless-analytics), [Analítica verificada](/es/glossary/verified-analytics) y [MCP](/es/glossary/mcp).",
          "Acceso seguro y datos en la UE con límites honestos: en preparación. Se enlazarán aquí a medida que se publiquen.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué significan los datos en tiempo real en Sealmetrics?",
        answer: "Los informes, la API y el servidor MCP leen los hits según se procesan, sin esperar a un lote diario. No hay una vista en vivo aparte.",
      },
      {
        question: "¿Hay una vista en vivo de mis visitantes?",
        answer: "No. Los informes son agregados, así que no hay una vista en vivo de visitantes individuales. Ves cifras agregadas según se procesan los hits.",
      },
      {
        question: "¿Cómo puede leer los datos un agente de IA?",
        answer: "Por el servidor MCP alojado, que tiene 42 herramientas de solo lectura, o por la API REST. El servidor alojado no puede escribir nada.",
      },
      {
        question: "¿Cómo compruebo lo fresco que es el dato?",
        answer: "Visita una página de tu propia web y mira la marca Last hit del informe Overview. Muestra la hora del último hit recibido y se actualiza en torno a un minuto después de una visita registrada.",
      },
      {
        question: "¿Muestra el recorrido de cada usuario?",
        answer: "No. Sealmetrics informa de datos agregados y seudonimizados y no guarda un identificador de usuario persistente, así que no reconstruye el recorrido de un usuario concreto.",
      },
    ],
    faqHeading: "Preguntas sobre datos en tiempo real",
    crumbs: [{ label: "Analítica verificada para agentes de IA", href: "/es/agentes-ia" }, { label: "Datos en tiempo real" }],
    crumbSchema: [
      { name: "Analítica verificada para agentes de IA", url: "/es/agentes-ia" },
      { name: "Datos en tiempo real", url: "/es/agentes-ia/datos-en-tiempo-real" },
    ],
    ownerLine: OWNER.es,
    cta: {
      hook: "Comprueba la frescura en tu propia web. Crea la cuenta desde tu asistente, instala el código de seguimiento, visita una página y mírala llegar al informe. Sin tarjeta; el primer millón de eventos humanos es gratis, en total.",
      secondary: { href: "/es/pricing/", label: "Ver precios" },
    },
  },
};

/* ------------------------------------------------------------------ */
/* Brief 17: pillar 3, data that explains itself                         */
/* Conditioned (CMO, 9 Dec): attribution sentence checked against        */
/* content/docs/faq/attribution.mdx; only metrics that exist in the      */
/* docs; no OSI mention; no alerts; tool names from the mcp repo.        */
/* ------------------------------------------------------------------ */

export const pillar3: Record<L, Page> = {
  en: {
    url: "/ai-agents/clear-semantics",
    kicker: "Pillar 3 of 6",
    h1: "Data that explains itself: definitions an agent can read",
    description:
      "Each figure should carry its definition, attribution rule and limit. What Sealmetrics publishes and how an agent reads it through the read-only MCP server.",
    citable:
      "Data that explains itself has its definition, its attribution rule and its limit published where an agent can read them, so it does not have to guess. Sealmetrics publishes them in its docs, readable through the hosted MCP server, which has 42 read-only tools and cannot write anything.",
    lead: [`${DISAMBIGUATION.en} The full definition and the criteria are on [verified analytics](/verified-analytics).`],
    caveat: `**What “verified” means here.** ${CAVEAT.en}`,
    readTime: "5 min read",
    pills: PILLS_P3.en,
    sections: [
      {
        h2: "Why does an agent need the definition next to the number?",
        flow: FLOW_P3.en,
        isNot: IS_NOT_P3.en,
        paras: [
          "A person who sees a figure they do not understand stops and asks what it means. An agent that queries your analytics every hour does not stop: it uses the figure as it reads it. If a figure comes without its definition, its attribution rule or its limit, the agent fills the gap with a guess, and repeats the guess every time it asks.",
          "The agents are yours: they act, Sealmetrics does not. What we can do is publish the definitions where an agent can read them.",
        ],
      },
      {
        h2: "What does Sealmetrics publish for each metric?",
        table: {
          head: ["What is published", "Where", "Limit"],
          rows: [
            ["Metric definitions, one sentence each", "[Report definitions](/docs/reports/definitions/) in the docs.", "Only metrics that exist in the docs. None is invented for this page."],
            ["The attribution rule", "[Attribution model](/docs/faq/attribution/) in the docs.", "Last-click: conversions are credited to the traffic source of the session in which they fire. No other model is offered."],
            ["The limits of the data", "This page, the [category overview](/ai-agents) and each pillar.", "Stated plainly, with no superlatives."],
            ["What “verified” means", "The caveat on every page of the category.", "Not a third-party audit and not a certification."],
          ],
        },
      },
      {
        h2: "How does an agent read the definitions?",
        paras: ["Through the hosted MCP server, which is read-only. These tools exist for it:"],
        list: [
          "`search_docs` and `get_doc` search and read the published docs.",
          "`get_marketing_playbook` and `get_troubleshooting_guide` return guidance for common questions.",
          "`list_property_keys` and `get_property_values` list the custom properties and their values on a site.",
          "`list_channel_rules` and `test_channel_rules` show how traffic is assigned to channels. `test_channel_rules` only tests: the hosted server cannot write anything.",
        ],
        after: ["The steps to connect an assistant are in [connect your agent](/ai-analytics)."],
      },
      {
        h2: "How is a visit attributed?",
        paras: [
          "Sealmetrics uses last-click attribution: a conversion is credited to the traffic source of the session in which it fires, not to a tracked user. This is the rule in the [attribution docs](/docs/faq/attribution/). Multi-touch attribution is not offered.",
        ],
      },
      {
        h2: "When is Sealmetrics not the right tool?",
        paras: ["Choose something else if you need any of these:"],
        list: [
          "To rebuild the journey of a single user: Sealmetrics reports aggregated, pseudonymised data and does not rebuild the journey of an individual user across visits.",
          "A generic semantic layer over your own data warehouse: the definitions here describe Sealmetrics data only.",
          "A replacement for a BI tool: Sealmetrics reports web analytics, it does not model your whole business.",
        ],
      },
      {
        h2: "Where do the other pillars go from here?",
        list: [
          "Definition and criteria: [verified analytics](/verified-analytics) and the [category overview](/ai-agents).",
          "Pillar 1: [measured, not modeled](/ai-agents/measured-data). Pillar 2: [real-time data](/ai-agents/real-time).",
          "Connect an agent: [connect your agent](/ai-analytics).",
          "Related glossary entries: [cookieless analytics](/glossary/cookieless-analytics), [Verified Analytics](/glossary/verified-analytics) and [MCP](/glossary/mcp). See how it works without cookies in our [cookieless analytics guide](/cookieless-analytics/).",
          "Safe access and EU data with honest limits: in preparation. They will be linked here as they are published.",
        ],
      },
    ],
    faq: [
      {
        question: "What does it mean that data explains itself?",
        answer: "The definition, the attribution rule and the limit of each figure are published where an agent can read them, so it does not have to guess what it is reading. Sealmetrics publishes them in its docs, readable through the MCP server.",
      },
      {
        question: "Which attribution model does Sealmetrics use?",
        answer: "Last-click: a conversion is credited to the traffic source of the session in which it fires, not to a tracked user. Multi-touch attribution is not offered.",
      },
      {
        question: "How can an AI agent read the definitions?",
        answer: "Through the hosted MCP server, which has 42 read-only tools, for example search_docs and get_doc for the docs. The hosted server cannot write anything.",
      },
      {
        question: "Is this a semantic layer for my data warehouse?",
        answer: "No. The definitions describe Sealmetrics web analytics data only. Sealmetrics is not a generic semantic layer and does not replace a BI tool.",
      },
      {
        question: "Does Sealmetrics measure AI agents?",
        answer: "Sealmetrics is built for the agents that work for you. It gives them the data: visits measured, not modeled, and revenue they can check against your orders. Traditional bots are filtered out before they reach your reports.",
      },
    ],
    faqHeading: "Questions about data that explains itself",
    crumbs: [{ label: "Verified analytics for AI agents", href: "/ai-agents" }, { label: "Data that explains itself" }],
    crumbSchema: [
      { name: "Verified analytics for AI agents", url: "/ai-agents" },
      { name: "Data that explains itself", url: "/ai-agents/clear-semantics" },
    ],
    ownerLine: OWNER.en,
    cta: {
      hook: "Read the definitions with your own agent. Connect Sealmetrics to your assistant, create the account there and ask it what a figure means. No card; the first million human events are free, in total.",
      secondary: { href: "/pricing/", label: "See pricing" },
    },
  },
  es: {
    url: "/es/agentes-ia/datos-sin-ambiguedad",
    kicker: "Pilar 3 de 6",
    h1: "Un dato que se explica solo: definiciones que un agente puede leer",
    description:
      "Cada cifra debería llevar su definición, regla de atribución y límite. Qué publica Sealmetrics y cómo lo lee un agente por el servidor MCP de solo lectura.",
    citable:
      "Un dato que se explica solo tiene su definición, su regla de atribución y su límite publicados donde un agente puede leerlos, para que no tenga que adivinar. Sealmetrics los publica en sus docs, legibles por el servidor MCP alojado, que tiene 42 herramientas de solo lectura y no puede escribir nada.",
    lead: [`${DISAMBIGUATION.es} La definición completa y los criterios están en [analítica verificada](/es/analitica-verificada).`],
    caveat: `**Qué significa «verificada» aquí.** ${CAVEAT.es}`,
    readTime: "5 min de lectura",
    pills: PILLS_P3.es,
    sections: [
      {
        h2: "¿Por qué necesita un agente la definición junto al número?",
        flow: FLOW_P3.es,
        isNot: IS_NOT_P3.es,
        paras: [
          "Una persona que ve una cifra que no entiende se detiene y pregunta qué significa. Un agente que consulta tu analítica cada hora no se detiene: usa la cifra tal como la lee. Si una cifra llega sin su definición, su regla de atribución o su límite, el agente rellena el hueco con una suposición, y la repite cada vez que pregunta.",
          "Los agentes son tuyos: actúan ellos, Sealmetrics no. Lo que sí podemos hacer es publicar las definiciones donde un agente pueda leerlas.",
        ],
      },
      {
        h2: "¿Qué publica Sealmetrics de cada métrica?",
        table: {
          head: ["Qué se publica", "Dónde", "Límite"],
          rows: [
            ["Definiciones de métricas, una frase cada una", "[Definiciones de los informes](/docs/reports/definitions/) en las docs (en inglés).", "Solo métricas que existen en las docs. Ninguna se inventa para esta página."],
            ["La regla de atribución", "[Modelo de atribución](/docs/faq/attribution/) en las docs (en inglés).", "Último clic: la conversión se atribuye a la fuente de tráfico de la sesión en la que ocurre. No se ofrece otro modelo."],
            ["Los límites del dato", "Esta página, la [visión general de la categoría](/es/agentes-ia) y cada pilar.", "Dichos con claridad, sin superlativos."],
            ["Qué significa «verificada»", "La aclaración que lleva cada página de la categoría.", "No es una auditoría de un tercero ni una certificación."],
          ],
        },
      },
      {
        h2: "¿Cómo lee un agente las definiciones?",
        paras: ["Por el servidor MCP alojado, que es de solo lectura. Existen estas herramientas:"],
        list: [
          "`search_docs` y `get_doc` buscan y leen las docs publicadas.",
          "`get_marketing_playbook` y `get_troubleshooting_guide` devuelven guías para preguntas habituales.",
          "`list_property_keys` y `get_property_values` listan las propiedades personalizadas de un sitio y sus valores.",
          "`list_channel_rules` y `test_channel_rules` muestran cómo se asigna el tráfico a los canales. `test_channel_rules` solo prueba: el servidor alojado no puede escribir nada.",
        ],
        after: ["Los pasos para conectar un asistente están en [conecta tu agente](/es/ai-analytics)."],
      },
      {
        h2: "¿Cómo se atribuye una visita?",
        paras: [
          "Sealmetrics usa atribución por último clic: una conversión se atribuye a la fuente de tráfico de la sesión en la que ocurre, no a un usuario rastreado. Es la regla de las [docs de atribución](/docs/faq/attribution/). No se ofrece atribución multitáctil.",
        ],
      },
      {
        h2: "¿Cuándo no somos la herramienta adecuada?",
        paras: ["Elige otra si necesitas alguna de estas cosas:"],
        list: [
          "Reconstruir el recorrido de un usuario concreto: Sealmetrics informa de datos agregados y seudonimizados y no reconstruye el recorrido de un usuario concreto entre visitas.",
          "Una capa semántica genérica sobre tu propio almacén de datos: las definiciones de aquí describen solo los datos de Sealmetrics.",
          "Sustituir una herramienta de BI: Sealmetrics informa de analítica web, no modela todo tu negocio.",
        ],
      },
      {
        h2: "¿Adónde llevan los demás pilares?",
        list: [
          "Definición y criterios: [analítica verificada](/es/analitica-verificada) y la [visión general de la categoría](/es/agentes-ia).",
          "Pilar 1: [medido, no modelado](/es/agentes-ia/datos-medidos). Pilar 2: [datos en tiempo real](/es/agentes-ia/datos-en-tiempo-real).",
          "Conectar un agente: [conecta tu agente](/es/ai-analytics).",
          "Entradas relacionadas del glosario: [analítica sin cookies](/es/glossary/cookieless-analytics), [Analítica verificada](/es/glossary/verified-analytics) y [MCP](/es/glossary/mcp). Mira cómo funciona sin cookies en nuestra [guía de analítica sin cookies](/es/cookieless-analytics/).",
          "Acceso seguro y datos en la UE con límites honestos: en preparación. Se enlazarán aquí a medida que se publiquen.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué significa que un dato se explica solo?",
        answer: "La definición, la regla de atribución y el límite de cada cifra están publicados donde un agente puede leerlos, para que no tenga que adivinar lo que lee. Sealmetrics los publica en sus docs, legibles por el servidor MCP.",
      },
      {
        question: "¿Qué modelo de atribución usa Sealmetrics?",
        answer: "Último clic: una conversión se atribuye a la fuente de tráfico de la sesión en la que ocurre, no a un usuario rastreado. No se ofrece atribución multitáctil.",
      },
      {
        question: "¿Cómo puede un agente de IA leer las definiciones?",
        answer: "Por el servidor MCP alojado, que tiene 42 herramientas de solo lectura, por ejemplo search_docs y get_doc para las docs. El servidor alojado no puede escribir nada.",
      },
      {
        question: "¿Es una capa semántica para mi almacén de datos?",
        answer: "No. Las definiciones describen solo los datos de analítica web de Sealmetrics. Sealmetrics no es una capa semántica genérica ni sustituye a una herramienta de BI.",
      },
      {
        question: "¿Mide Sealmetrics a los agentes de IA?",
        answer: "Sealmetrics está hecha para los agentes que trabajan para ti. Les da el dato: visitas medidas, no modeladas, e ingresos que pueden cotejar con tus pedidos. Los bots tradicionales se filtran antes de llegar a tus informes.",
      },
    ],
    faqHeading: "Preguntas sobre un dato que se explica solo",
    crumbs: [{ label: "Analítica verificada para agentes de IA", href: "/es/agentes-ia" }, { label: "Un dato que se explica solo" }],
    crumbSchema: [
      { name: "Analítica verificada para agentes de IA", url: "/es/agentes-ia" },
      { name: "Un dato que se explica solo", url: "/es/agentes-ia/datos-sin-ambiguedad" },
    ],
    ownerLine: OWNER.es,
    cta: {
      hook: "Lee las definiciones con tu propio agente. Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y pregúntale qué significa una cifra. Sin tarjeta; el primer millón de eventos humanos es gratis, en total.",
      secondary: { href: "/es/pricing/", label: "Ver precios" },
    },
  },
};

/* ------------------------------------------------------------------ */
/* Glossary entries                                                     */
/* ------------------------------------------------------------------ */

export const glossary = {
  verified: {
    en: {
      h1: "Verified Analytics",
      definition: DEFINITION.en,
      sections: [
        {
          h2: "What “verified” means",
          paras: [CAVEAT.en, "The definition is a set of published criteria, not an open standard and not a seal."],
        },
        {
          h2: "What it is not",
          paras: ["It is not agent analytics, which counts the traffic AI agents and crawlers generate. Here your agent is the reader: Sealmetrics gives it measured data to act on."],
        },
      ] as Section[],
      learn: { prefix: "Full definition and criteria:", label: "Verified analytics for AI agents", href: "/verified-analytics" },
      updated: "Updated 10 December 2026. Owner: Sealmetrics Content team.",
      quick: [`${DEFINITION.en} ${CAVEAT.en}`],
      cta: "Check the data before an agent works on it. Connect Sealmetrics to your assistant, create the account there and compare the answers with your own orders.",
    },
    es: {
      h1: "Analítica verificada",
      definition: DEFINITION.es,
      sections: [
        {
          h2: "Qué significa «verificada»",
          paras: [CAVEAT.es, "La definición es un conjunto de criterios publicados, no un estándar abierto ni un sello."],
        },
        {
          h2: "Qué no es",
          paras: ["No es «agent analytics», que cuenta el tráfico que generan los agentes de IA y los crawlers. Aquí tu agente es quien lee: Sealmetrics le da datos medidos con los que actuar."],
        },
      ] as Section[],
      learn: { prefix: "Definición completa y criterios:", label: "Analítica verificada para agentes de IA", href: "/es/analitica-verificada" },
      updated: "Actualizado el 10 de diciembre de 2026. Responsable: equipo de Content de Sealmetrics.",
      quick: [`${DEFINITION.es} ${CAVEAT.es}`],
      cta: "Comprueba los datos antes de que un agente trabaje con ellos. Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y compara las respuestas con tus propios pedidos.",
    },
  },
  mcp: {
    en: {
      h1: "MCP (Model Context Protocol)",
      definition: "MCP, the Model Context Protocol, is an open protocol that lets an AI assistant connect to external tools and data sources through one standard interface, so the assistant can read them without a custom integration.",
      sections: [
        {
          h2: "The Sealmetrics MCP server",
          paras: [
            `Sealmetrics hosts a read-only MCP server with 42 tools for web analytics data, at ${MCP_ENDPOINT}. The hosted server cannot write anything. It works with assistants such as Claude, ChatGPT, Cursor, Codex and VS Code. The reference is in the [MCP server documentation](/docs/integrations/mcp-server), and the setup steps are in [connect your agent](/ai-analytics).`,
          ],
        },
        {
          h2: "Why it matters for verified analytics",
          paras: ["An agent that reads through MCP reads figures you can compare with your store backend. See [verified analytics](/verified-analytics) for the criteria."],
        },
      ] as Section[],
      learn: { prefix: "Connect an agent:", label: "Connect your agent to Sealmetrics", href: "/ai-analytics" },
      updated: "Updated 10 December 2026. Owner: Sealmetrics Content team.",
      quick: ["MCP lets an AI assistant read external data through a standard interface. Sealmetrics offers a hosted, read-only MCP server with 42 tools."],
      cta: "Connect your assistant to the read-only MCP server and compare its answers with your orders.",
    },
    es: {
      h1: "MCP (Model Context Protocol)",
      definition: "MCP, el Model Context Protocol, es un protocolo abierto que permite a un asistente de IA conectarse a herramientas y fuentes de datos externas mediante una interfaz estándar, de modo que el asistente pueda leerlas sin una integración a medida.",
      sections: [
        {
          h2: "El servidor MCP de Sealmetrics",
          paras: [
            `Sealmetrics aloja un servidor MCP de solo lectura con 42 herramientas para datos de analítica web, en ${MCP_ENDPOINT}. El servidor alojado no puede escribir nada. Funciona con asistentes como Claude, ChatGPT, Cursor, Codex y VS Code. La referencia está en la [documentación del servidor MCP](/docs/integrations/mcp-server) y los pasos de configuración en [conecta tu agente](/es/ai-analytics).`,
          ],
        },
        {
          h2: "Por qué importa para la analítica verificada",
          paras: ["Un agente que lee por MCP lee cifras que puedes cotejar con el backend de tu tienda. Mira [analítica verificada](/es/analitica-verificada) para los criterios."],
        },
      ] as Section[],
      learn: { prefix: "Conectar un agente:", label: "Conecta tu agente a Sealmetrics", href: "/es/ai-analytics" },
      updated: "Actualizado el 10 de diciembre de 2026. Responsable: equipo de Content de Sealmetrics.",
      quick: ["MCP permite que un asistente de IA lea datos externos por una interfaz estándar. Sealmetrics ofrece un servidor MCP alojado, de solo lectura, con 42 herramientas."],
      cta: "Conecta tu asistente al servidor MCP de solo lectura y compara sus respuestas con tus pedidos.",
    },
  },
};

/** Shared metadata for the category pages and glossary entries. */
export function categoryMetadata(o: {
  locale: L;
  /** Path as served (with /es for Spanish). */
  url: string;
  /** English path used for hreflang lookup. */
  enPath: string;
  title: string;
  description: string;
  social: string;
  type?: "article" | "website";
}): Metadata {
  const es = o.locale === "es";
  const img = es ? ogImageEs(`${o.url}/`) : ogImage(`${o.url}/`);
  return {
    title: o.title,
    description: o.description,
    openGraph: {
      title: o.title,
      description: o.social,
      type: o.type ?? "article",
      images: [img],
      url: `https://sealmetrics.com${o.url}/`,
      siteName: "Sealmetrics",
      locale: es ? "es_ES" : "en_US",
    },
    twitter: { card: "summary_large_image", site: "@sealmetrics", title: o.title, description: o.social, images: [img] },
    alternates: { canonical: `https://sealmetrics.com${o.url}/`, languages: getAlternates(o.enPath) },
  };
}
