import {
  CHATGPT_DIRECTORY_URL,
  CLAUDE_DIRECTORY_URL,
  MCP_URL,
  REGISTER_URL,
  type StartLocale,
} from "@/lib/start";

/**
 * Copy and destinations for /start (ES /es/empieza), the page every "Start
 * now" CTA on the site points at. One file for both languages so the two pages
 * cannot drift apart; the Spanish is written, not translated.
 *
 * Claims to keep exact (see CLAUDE.md and the brain's compliance rules):
 * - the first million human events are free IN TOTAL, never "free plan/trial";
 * - when they run out, measurement pauses until a plan is chosen;
 * - the hosted connector lists read-only tools only;
 * - install time is 5–30 minutes depending on the platform;
 * - data is "hosted and processed in the EU", never a city or "stored".
 */

/** Cursor's MCP install link: `config` is base64 of {"url": MCP_URL}. */
const CURSOR_INSTALL_URL =
  "cursor://anysphere.cursor-deeplink/mcp/install?name=sealmetrics&config=eyJ1cmwiOiJodHRwczovL21jcC5zZWFsbWV0cmljcy5jb20vbWNwIn0%3D";

/**
 * VS Code's MCP install link, wrapped in vscode.dev's documented redirect so a
 * visitor without VS Code lands on a page that explains it instead of a dead
 * click. `url` is encodeURIComponent of the inner link
 * `vscode:mcp/install?<URL-encoded {"name":"sealmetrics","type":"http","url":MCP_URL}>`.
 */
const VSCODE_INSTALL_URL =
  "https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522sealmetrics%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fmcp.sealmetrics.com%252Fmcp%2522%257D";

/** Official VS Code download page, for visitors who don't have it yet. */
const VSCODE_DOWNLOAD_URL = "https://code.visualstudio.com/download";

export type StartOption = {
  /** Analytics key, sent as `assistant` on the `start_click` microconversion. */
  id: "claude" | "chatgpt" | "cursor" | "vscode" | "claude-code" | "codex" | "web";
  name: string;
  /** Where it runs, shown under the name. */
  where: string;
  /** What happens after the click, in one or two sentences. */
  note: string;
  /** Optional help link under the note, e.g. where to get the app. */
  help?: { text: string; href: string };
} & (
  | { kind: "link"; href: string; action: string }
  | { kind: "copy"; code: string; action: string }
);

export type StartContent = {
  meta: { title: string; description: string; social: string };
  crumb: string;
  eyebrow: string;
  h1: string;
  lede: string;
  offer: string;
  pickH2: string;
  options: StartOption[];
  promptH2: string;
  promptLede: string;
  prompts: string[];
  copy: string;
  copied: string;
  copyFailed: string;
  stepsH2: string;
  steps: { title: string; text: string }[];
  salesH2: string;
  salesText: string;
  salesCta: string;
  salesHref: string;
  faq: { question: string; answer: string }[];
};

const en: StartContent = {
  meta: {
    title: "Start now with Sealmetrics in your assistant",
    description:
      "Connect Sealmetrics to Claude, ChatGPT, Cursor or VS Code and create your account there. No card; the first million human events are free, in total.",
    social:
      "Pick the assistant you work in, connect Sealmetrics and create the account in the same window. No card, no sales call.",
  },
  crumb: "Start now",
  eyebrow: "Start now",
  h1: "Start from the assistant you already use.",
  lede:
    "Pick where you work. Sealmetrics opens there, you create the account in the same window and your assistant gives you the tracking code to install. No card and no sales call.",
  offer: "The first million human events are free, in total. No card.",
  pickH2: "Where do you work?",
  options: [
    {
      id: "claude",
      name: "Claude",
      where: "Claude.ai · Claude Desktop",
      kind: "link",
      href: CLAUDE_DIRECTORY_URL,
      action: "Open in Claude",
      note: "Click Connect, then create your account or sign in. You accept the Terms there; no card.",
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      where: "ChatGPT",
      kind: "link",
      href: CHATGPT_DIRECTORY_URL,
      action: "Open in ChatGPT",
      note: "Connect the app, then create your account or sign in. Availability depends on your ChatGPT plan.",
    },
    {
      id: "cursor",
      name: "Cursor",
      where: "Cursor",
      kind: "link",
      href: CURSOR_INSTALL_URL,
      action: "Add to Cursor",
      note: "Cursor opens and asks to install the Sealmetrics server. The first time you use it, sign in or create the account.",
    },
    {
      id: "vscode",
      name: "VS Code",
      where: "VS Code with Copilot",
      kind: "link",
      href: VSCODE_INSTALL_URL,
      action: "Add to VS Code",
      note: "VS Code opens and asks to install the Sealmetrics server. The first time you use it, sign in or create the account.",
      help: { text: "Don't have VS Code? Download it", href: VSCODE_DOWNLOAD_URL },
    },
    {
      id: "claude-code",
      name: "Claude Code",
      where: "Terminal",
      kind: "copy",
      code: `claude mcp add --transport http sealmetrics ${MCP_URL}`,
      action: "Copy the command",
      note: "Paste it in your terminal. The first time Claude Code calls Sealmetrics, sign in or create the account.",
    },
    {
      id: "codex",
      name: "Codex",
      where: "~/.codex/config.toml",
      kind: "copy",
      code: `[mcp_servers.sealmetrics]\nurl = "${MCP_URL}"`,
      action: "Copy the configuration",
      note: "Add it to your Codex configuration. The first time Codex calls Sealmetrics, sign in or create the account.",
    },
    {
      id: "web",
      name: "No assistant",
      where: "my.sealmetrics.com",
      kind: "link",
      href: REGISTER_URL,
      action: "Open my account on the web",
      note: "Create the account in the dashboard. You can connect an assistant later, or never.",
    },
  ],
  promptH2: "Your first message",
  promptLede: "Once Sealmetrics is connected, paste this in the chat. Change the domain to yours.",
  prompts: [
    "Set up Sealmetrics for mydomain.com: give me the tracking code and tell me where to install it on my site.",
    "Compare this month's conversions with last month's by channel.",
  ],
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Select and copy",
  stepsH2: "What happens next",
  steps: [
    {
      title: "Connect and create the account",
      text: "In your assistant's own window. You accept the Terms there and no card is asked for.",
    },
    {
      title: "Install the tracking code",
      text: "Your assistant gives it to you. Installation takes between 5 and 30 minutes, depending on your platform.",
    },
    {
      title: "Ask about revenue",
      text: "When the first visits arrive, ask in plain language: conversions by channel, campaigns that spent without converting. The connector reads your analytics; it cannot change your live configuration.",
    },
  ],
  salesH2: "Many sites, or a procurement process?",
  salesText:
    "Hotel groups, retailers with several brands and agencies often need several sites set up, a review of the DPA and a conversation before they start. Book a demo and we look at your case.",
  salesCta: "Book a demo",
  salesHref: "/demo/",
  faq: [
    {
      question: "Do I need a card to start?",
      answer:
        "No. The first million human events are free, in total over the life of the account and not per month. When they are used, measurement pauses until you choose a plan; nothing is charged automatically.",
    },
    {
      question: "Which assistants can I use?",
      answer: `Claude (Claude.ai and Claude Desktop) and ChatGPT through their directories, Cursor and VS Code with a one-click install, and Claude Code or Codex with one line of configuration. In ChatGPT, availability depends on your plan. Any other client that supports remote MCP servers can connect to ${MCP_URL}.`,
    },
    {
      question: "What can my assistant do with Sealmetrics?",
      answer:
        "Read your analytics: traffic, channels, campaigns, conversions and revenue. It can also give you the tracking code and the troubleshooting guide. The connector lists read-only tools only, so it cannot change your live configuration.",
    },
    {
      question: "Where is the data?",
      answer:
        "Analytics data is hosted and processed in the EU. Sealmetrics uses no cookies and stores nothing on the visitor's device, and the DPA is included.",
    },
    {
      question: "Can I start without an assistant?",
      answer:
        "Yes. Open the account at my.sealmetrics.com and use the dashboard. You can connect an assistant later.",
    },
  ],
};

const es: StartContent = {
  meta: {
    title: "Empieza ahora con Sealmetrics en tu asistente",
    description:
      "Conecta Sealmetrics a Claude, ChatGPT, Cursor o VS Code y crea la cuenta ahí mismo. Sin tarjeta; el primer millón de eventos humanos es gratis, en total.",
    social:
      "Elige el asistente con el que trabajas, conecta Sealmetrics y crea la cuenta en la misma ventana. Sin tarjeta y sin llamada comercial.",
  },
  crumb: "Empieza ahora",
  eyebrow: "Empieza ahora",
  h1: "Empieza desde el asistente que ya usas.",
  lede:
    "Elige dónde trabajas. Sealmetrics se abre ahí, creas la cuenta en esa misma ventana y tu asistente te da el código de seguimiento para instalarlo. Sin tarjeta y sin llamada comercial.",
  offer: "El primer millón de eventos humanos es gratis, en total. Sin tarjeta.",
  pickH2: "¿Dónde trabajas?",
  options: [
    {
      id: "claude",
      name: "Claude",
      where: "Claude.ai · Claude Desktop",
      kind: "link",
      href: CLAUDE_DIRECTORY_URL,
      action: "Abrir en Claude",
      note: "Pulsa Conectar y crea tu cuenta o inicia sesión. Aceptas los términos ahí mismo; no se pide tarjeta.",
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      where: "ChatGPT",
      kind: "link",
      href: CHATGPT_DIRECTORY_URL,
      action: "Abrir en ChatGPT",
      note: "Conecta la app y crea tu cuenta o inicia sesión. La disponibilidad depende de tu plan de ChatGPT.",
    },
    {
      id: "cursor",
      name: "Cursor",
      where: "Cursor",
      kind: "link",
      href: CURSOR_INSTALL_URL,
      action: "Añadir a Cursor",
      note: "Cursor se abre y te pide instalar el servidor de Sealmetrics. La primera vez que lo uses, inicia sesión o crea la cuenta.",
    },
    {
      id: "vscode",
      name: "VS Code",
      where: "VS Code con Copilot",
      kind: "link",
      href: VSCODE_INSTALL_URL,
      action: "Añadir a VS Code",
      note: "VS Code se abre y te pide instalar el servidor de Sealmetrics. La primera vez que lo uses, inicia sesión o crea la cuenta.",
      help: { text: "¿No tienes VS Code? Descárgalo", href: VSCODE_DOWNLOAD_URL },
    },
    {
      id: "claude-code",
      name: "Claude Code",
      where: "Terminal",
      kind: "copy",
      code: `claude mcp add --transport http sealmetrics ${MCP_URL}`,
      action: "Copiar el comando",
      note: "Pégalo en tu terminal. La primera vez que Claude Code llame a Sealmetrics, inicia sesión o crea la cuenta.",
    },
    {
      id: "codex",
      name: "Codex",
      where: "~/.codex/config.toml",
      kind: "copy",
      code: `[mcp_servers.sealmetrics]\nurl = "${MCP_URL}"`,
      action: "Copiar la configuración",
      note: "Añádela a tu configuración de Codex. La primera vez que Codex llame a Sealmetrics, inicia sesión o crea la cuenta.",
    },
    {
      id: "web",
      name: "Sin asistente",
      where: "my.sealmetrics.com",
      kind: "link",
      href: REGISTER_URL,
      action: "Abrir mi cuenta en la web",
      note: "Crea la cuenta en el panel. Puedes conectar un asistente más adelante, o nunca.",
    },
  ],
  promptH2: "Tu primer mensaje",
  promptLede: "Con Sealmetrics conectado, pega esto en el chat. Cambia el dominio por el tuyo.",
  prompts: [
    "Configura Sealmetrics para midominio.com: dame el código de seguimiento y dime dónde instalarlo en mi web.",
    "Compara las conversiones de este mes con las del anterior, por canal.",
  ],
  copy: "Copiar",
  copied: "Copiado",
  copyFailed: "Selecciona y copia",
  stepsH2: "Qué pasa después",
  steps: [
    {
      title: "Conectas y creas la cuenta",
      text: "En la ventana de tu propio asistente. Aceptas los términos ahí y no se pide tarjeta.",
    },
    {
      title: "Instalas el código de seguimiento",
      text: "Te lo da tu asistente. La instalación lleva entre 5 y 30 minutos, según tu plataforma.",
    },
    {
      title: "Preguntas por ingresos",
      text: "Cuando lleguen las primeras visitas, pregunta con tus palabras: conversiones por canal, campañas que gastaron sin convertir. El conector lee tu analítica; no puede cambiar tu configuración en producción.",
    },
  ],
  salesH2: "¿Muchos sitios o un proceso de compras?",
  salesText:
    "Los grupos hoteleros, los retailers con varias marcas y las agencias suelen necesitar varios sitios configurados, revisar el DPA y una conversación antes de empezar. Reserva una demo y vemos tu caso.",
  salesCta: "Reserva una demo",
  salesHref: "/es/demo/",
  faq: [
    {
      question: "¿Necesito tarjeta para empezar?",
      answer:
        "No. El primer millón de eventos humanos es gratis, en total durante la vida de la cuenta y no cada mes. Cuando se agota, la medición se pausa hasta que eliges un plan; no se cobra nada automáticamente.",
    },
    {
      question: "¿Con qué asistentes funciona?",
      answer: `Claude (Claude.ai y Claude Desktop) y ChatGPT desde sus directorios, Cursor y VS Code con instalación en un clic, y Claude Code o Codex con una línea de configuración. En ChatGPT, la disponibilidad depende de tu plan. Cualquier otro cliente que admita servidores MCP remotos puede conectarse a ${MCP_URL}.`,
    },
    {
      question: "¿Qué puede hacer mi asistente con Sealmetrics?",
      answer:
        "Leer tu analítica: tráfico, canales, campañas, conversiones e ingresos. También puede darte el código de seguimiento y la guía de resolución de problemas. El conector solo ofrece herramientas de lectura, así que no puede cambiar tu configuración en producción.",
    },
    {
      question: "¿Dónde están los datos?",
      answer:
        "Los datos de analítica se alojan y se tratan en la UE. Sealmetrics no usa cookies ni guarda nada en el dispositivo del visitante, y el DPA está incluido.",
    },
    {
      question: "¿Puedo empezar sin asistente?",
      answer:
        "Sí. Abre la cuenta en my.sealmetrics.com y usa el panel. Puedes conectar un asistente más adelante.",
    },
  ],
};

export const startContent: Record<StartLocale, StartContent> = { en, es };
