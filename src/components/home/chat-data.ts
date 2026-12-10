/* Hero chat simulation: four sessions, example data only (the window says so).
   Same prompts, answers and figures as the mockup v44. */
import type { Locale } from "./content";

export type SessionKey = "roas" | "funnel" | "products" | "supervision";
export type Cell = string | { v: string; cls: "up" | "dn" };

type Session = {
  side: string;
  prompt: string;
  lead: string;
  title: string;
  head?: string[];
  rows?: Cell[][];
  note?: string;
};

export type ChatText = {
  newChat: string;
  all: string;
  cam: string;
  bol: string;
  filter: string;
  note: string;
  tag: string;
  replay: string;
  who: string;
  total: string;
  ask: string;
  funnelHead: string[];
  organic: string;
  sessions: Record<SessionKey, Session>;
};

// funnel data: [source, entrances, product views, add to cart, begin checkout, purchases]
export const FUNNEL: Record<"cam" | "bol", [string, number, number, number, number, number][]> = {
  cam: [
    ["Google Ads", 2800, 1820, 364, 218, 131],
    ["Meta Ads", 1900, 930, 186, 74, 37],
    ["TikTok Ads", 1600, 800, 96, 58, 29],
    ["Email", 600, 420, 126, 88, 62],
    ["Orgánico", 2400, 1440, 288, 173, 104],
  ],
  bol: [
    ["Google Ads", 1400, 910, 182, 110, 66],
    ["Meta Ads", 1200, 620, 155, 62, 31],
    ["TikTok Ads", 1200, 460, 55, 33, 17],
    ["Email", 300, 210, 63, 44, 30],
    ["Orgánico", 1100, 660, 132, 79, 47],
  ],
};

export const CHAT: Record<Locale, ChatText> = {
  en: {
    newChat: "New chat",
    all: "All categories",
    cam: "T-shirts",
    bol: "Bags",
    filter: "Filter by category",
    note: "View: {c}. Each step is compared with the average of this view.",
    tag: "Simulation · example data",
    replay: "↻ Replay",
    who: "Simulation of an AI chat with the Sealmetrics MCP server. Example data, not a real query.",
    total: "Total · step-to-step ratio",
    ask: "Shall I reach you on Outlook, Teams, WhatsApp or Slack if it goes above 93%?",
    funnelHead: ["Source", "Entrances", "Product views", "Add to cart", "Begin checkout", "Purchases"],
    organic: "Organic",
    sessions: {
      roas: {
        side: "Revenue by campaign",
        prompt: "Which campaigns does my store's revenue back up?",
        lead: "Google Ads credits Shopping with €24,800; Sealmetrics records €19,100 from that campaign, last-click. Meta credits TOFU with less than Sealmetrics records. Before moving budget, I would check the same period against your store's orders. Shall I?",
        title: "Revenue by campaign, as your store records it.",
        head: ["Source", "Revenue per platform", "Revenue per Sealmetrics", "Difference"],
        rows: [
          ["Google Ads › Shopping", "€24,800", "€19,100", { v: "−€5,700", cls: "dn" }],
          ["Meta Ads › TOFU", "€9,520", "€10,880", { v: "+€1,360", cls: "up" }],
          ["TikTok Ads › Brand Awareness", "€3,600", "€2,250", { v: "−€1,350", cls: "dn" }],
          ["Total", "€37,920", "€32,230", { v: "−€5,690", cls: "dn" }],
        ],
        note: "Example data. Difference = revenue per Sealmetrics − revenue the platform credits: red if the platform credits more than Sealmetrics records; green if it credits less. Platform revenue comes from each platform's own reports. Sealmetrics does not import ad costs: to get ROAS, divide Sealmetrics revenue by the spend each platform reports.",
      },
      funnel: {
        side: "Purchase funnel",
        prompt: "Find my leaks in the purchase funnel.",
        lead: "These are independent event totals by source across the catalogue, not the paths of individual shoppers. Compare the ratios between event volumes.",
        title: "Purchase funnel by source",
      },
      products: {
        side: "Sales by product",
        prompt: "Which products stand out in each campaign’s sales?",
        lead: "In each campaign, this is the variant with the most purchases. Example data.",
        title: "Top-selling variant per campaign",
        head: ["Source › campaign", "Product", "Purchases", "Of its campaign"],
        rows: [
          ["TikTok Ads › Brand Awareness", "T-shirts + Red + L", "84", "31%"],
          ["TikTok Ads › TOFU", "T-shirts + White + M", "61", "24%"],
          ["Meta Ads › TOFU", "Bags + Brown + under $59.99", "47", "22%"],
        ],
        note: "Each row is the variant with the most purchases within its campaign. It is not a global ranking.",
      },
      supervision: {
        side: "Monitoring flow",
        prompt: "Every morning, check whether the bounce rate of Google Ads or Meta goes above 93%, and tell me.",
        lead: "In the example data, every source is below 93%.",
        title: "Bounce rate by source and medium · example",
        head: ["Source / medium", "Bounce rate", "Threshold", "Status"],
        rows: [
          ["google / cpc", "30.4%", "93%", "Within threshold"],
          ["facebook / paid_social", "28.3%", "93%", "Within threshold"],
          ["bing / cpc", "31.4%", "93%", "Within threshold"],
          ["google / display", "31.5%", "93%", "Within threshold"],
        ],
        note: "Proposed check: every morning, bounce rate by source and medium; alert above 93%. Requires an assistant that can schedule tasks with MCP connectors.",
      },
    },
  },
  es: {
    newChat: "Nueva conversación",
    all: "Todas las categorías",
    cam: "Camisetas",
    bol: "Bolsos",
    filter: "Filtrar por categoría",
    note: "Vista: {c}. Cada paso se compara con la media de esta vista.",
    tag: "Simulación · datos de ejemplo",
    replay: "↻ Repetir",
    who: "Simulación de un chat de IA con el servidor MCP de Sealmetrics. Datos de ejemplo, no una consulta real.",
    total: "Total · ratio entre pasos",
    ask: "¿Te contacto por Outlook, Teams, WhatsApp o Slack si supera el 93 %?",
    funnelHead: ["Fuente", "Entradas", "Vistas de producto", "Añadir al carrito", "Inicio de checkout", "Compras"],
    organic: "Orgánico",
    sessions: {
      roas: {
        side: "Ingresos por campaña",
        prompt: "¿Qué campañas respaldan los ingresos de mi tienda?",
        lead: "Google Ads atribuye 24.800 € a Shopping; Sealmetrics registra 19.100 € de esa campaña, a último clic. Meta atribuye a TOFU menos de lo que registra Sealmetrics. Antes de mover presupuesto, contrasto el mismo periodo con los pedidos de tu tienda. ¿Lo hago?",
        title: "Ingresos por campaña, tal como los registra tu tienda.",
        head: ["Fuente", "Ingresos según plataforma", "Ingresos según Sealmetrics", "Diferencia"],
        rows: [
          ["Google Ads › Shopping", "24.800 €", "19.100 €", { v: "−5.700 €", cls: "dn" }],
          ["Meta Ads › TOFU", "9.520 €", "10.880 €", { v: "+1.360 €", cls: "up" }],
          ["TikTok Ads › Brand Awareness", "3.600 €", "2.250 €", { v: "−1.350 €", cls: "dn" }],
          ["Total", "37.920 €", "32.230 €", { v: "−5.690 €", cls: "dn" }],
        ],
        note: "Datos de ejemplo. Diferencia = ingresos según Sealmetrics − ingresos que atribuye la plataforma: rojo si la plataforma atribuye más de lo que registra Sealmetrics; verde si atribuye menos. Los ingresos de plataforma salen de los informes de cada plataforma. Sealmetrics no importa costes: para obtener el ROAS, divide los ingresos de Sealmetrics entre el gasto que informa cada plataforma.",
      },
      funnel: {
        side: "Embudo de compra",
        prompt: "Detecta mis puntos de fuga en el proceso de compra.",
        lead: "Son totales independientes de eventos por fuente en el catálogo, no recorridos de compradores individuales. Compara los ratios entre volúmenes de eventos.",
        title: "Embudo de compra por fuente",
      },
      products: {
        side: "Ventas por producto",
        prompt: "¿Qué productos destacan en las ventas de cada campaña?",
        lead: "En cada campaña, esta es la variante con más compras. Datos de ejemplo.",
        title: "Variante con más compras por campaña",
        head: ["Fuente › campaña", "Producto", "Compras", "De su campaña"],
        rows: [
          ["TikTok Ads › Brand Awareness", "Camisetas + Rojo + L", "84", "31 %"],
          ["TikTok Ads › TOFU", "Camisetas + Blanco + M", "61", "24 %"],
          ["Meta Ads › TOFU", "Bolsos + Marrón + menos de 59,99 $", "47", "22 %"],
        ],
        note: "Cada fila es la variante con más compras dentro de su campaña. No es un ranking global.",
      },
      supervision: {
        side: "Flujo de supervisión",
        prompt: "Cada mañana, mira si el rebote de Google Ads o de Meta pasa del 93 % y avísame.",
        lead: "En los datos del ejemplo, todas las fuentes están por debajo del 93 %.",
        title: "Rebote por fuente y medio · ejemplo",
        head: ["Fuente / medio", "Rebote", "Umbral", "Estado"],
        rows: [
          ["google / cpc", "30,4 %", "93 %", "Dentro del umbral"],
          ["facebook / paid_social", "28,3 %", "93 %", "Dentro del umbral"],
          ["bing / cpc", "31,4 %", "93 %", "Dentro del umbral"],
          ["google / display", "31,5 %", "93 %", "Dentro del umbral"],
        ],
        note: "Comprobación propuesta: cada mañana, rebote por fuente y medio; aviso si supera el 93 %. Requiere un asistente que pueda programar tareas con conectores MCP.",
      },
    },
  },
};
