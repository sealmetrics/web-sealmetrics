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
        side: "Real ROAS",
        prompt: "What is the real ROAS of my campaigns?",
        lead: "With Sealmetrics, Google Ads’ ROAS falls from 4.00 to 3.08 and Meta’s rises from 2.80 to 3.20: the platform credits Google with more revenue than your store records. Before moving budget, I would compare the same period and the same cost. Shall I?",
        title: "You will know the real ROAS of your campaigns.",
        head: ["Source", "Cost", "Revenue per platform", "Revenue per Sealmetrics", "Platform ROAS", "Sealmetrics ROAS", "ROAS delta"],
        rows: [
          ["Google Ads › Shopping", "€6,200", "€24,800", "€19,100", "4.00", "3.08", { v: "−0.92", cls: "dn" }],
          ["Meta Ads › TOFU", "€3,400", "€9,520", "€10,880", "2.80", "3.20", { v: "+0.40", cls: "up" }],
          ["TikTok Ads › Brand Awareness", "€1,800", "€3,600", "€2,250", "2.00", "1.25", { v: "−0.75", cls: "dn" }],
          ["Total", "€11,400", "€37,920", "€32,230", "3.33", "2.83", { v: "−0.50", cls: "dn" }],
        ],
        note: "Example data. ROAS = revenue / cost. Delta = Sealmetrics ROAS − platform ROAS: red if the platform credits more than Sealmetrics records; green if it credits less. Cost and platform revenue come from the Google Ads and Meta Ads connections.",
      },
      funnel: {
        side: "Purchase funnel",
        prompt: "Find my leaks in the purchase funnel.",
        lead: "This is your funnel by source across the whole catalogue. You can filter it by category.",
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
        side: "ROAS real",
        prompt: "¿Cuál es el ROAS real de mis campañas?",
        lead: "Con Sealmetrics, el ROAS de Google Ads baja de 4,00 a 3,08 y el de Meta sube de 2,80 a 3,20: la plataforma atribuye a Google más ingresos de los que registra tu tienda. Antes de mover presupuesto, comparo el mismo periodo y el mismo coste. ¿Lo hago?",
        title: "Sabrás el ROAS real de tus campañas.",
        head: ["Fuente", "Coste", "Ingresos según plataforma", "Ingresos según Sealmetrics", "ROAS plataforma", "ROAS Sealmetrics", "Delta de ROAS"],
        rows: [
          ["Google Ads › Shopping", "6.200 €", "24.800 €", "19.100 €", "4,00", "3,08", { v: "−0,92", cls: "dn" }],
          ["Meta Ads › TOFU", "3.400 €", "9.520 €", "10.880 €", "2,80", "3,20", { v: "+0,40", cls: "up" }],
          ["TikTok Ads › Brand Awareness", "1.800 €", "3.600 €", "2.250 €", "2,00", "1,25", { v: "−0,75", cls: "dn" }],
          ["Total", "11.400 €", "37.920 €", "32.230 €", "3,33", "2,83", { v: "−0,50", cls: "dn" }],
        ],
        note: "Datos de ejemplo. ROAS = ingresos / coste. Delta = ROAS Sealmetrics − ROAS plataforma: rojo si la plataforma atribuye más de lo que registra Sealmetrics; verde si atribuye menos. El coste y los ingresos de plataforma vienen de las conexiones de Google Ads y Meta Ads.",
      },
      funnel: {
        side: "Embudo de compra",
        prompt: "Detecta mis puntos de fuga en el proceso de compra.",
        lead: "Este es tu embudo por fuente en todo el catálogo. Puedes filtrarlo por categoría.",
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
