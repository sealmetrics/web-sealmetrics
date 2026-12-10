import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema, faqPageSchema, howToSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStripEs } from "@/components/sections/v3/HomeV3Es";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { HowToSteps } from "@/components/ui/HowToSteps";
import { mcpSetupStepsEs } from "@/lib/content/mcp-setup";
import { CAVEAT, MODIFIED, OWNER } from "@/lib/content/verified-analytics";
import { V5Page } from "@/components/v5";

/**
 * Brief 18, pilar 4 "Se conecta en minutos" (versión ES de /ai-analytics). Fuentes y comprobación: ver la página EN.
 */

const TITLE = "Analítica con IA: conecta tu agente en minutos | Sealmetrics";
const DESCRIPTION =
  "Conecta Claude, ChatGPT o tu propio agente a datos de analítica medidos: servidor MCP alojado, clave de API o servidor local. Solo lectura por defecto, con los límites a la vista.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description:
      "Tres formas de conectar un agente de IA a datos de analítica medidos, no modelados: el servidor MCP alojado, una clave de API o el servidor MCP local, y qué puede leer y escribir cada una.",
    type: "website",
    images: [ogImage("/es/ai-analytics/")],
    url: "https://sealmetrics.com/es/ai-analytics/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: TITLE,
    description:
      "Conecta un agente de IA a datos de analítica medidos: servidor MCP alojado, clave de API o servidor local, solo lectura por defecto.",
    images: [ogImage("/es/ai-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/ai-analytics/",
    languages: getAlternates("/ai-analytics"),
  },
  keywords: [
    "analítica con ia",
    "conectar claude a analítica",
    "mcp analítica",
    "chatgpt analítica",
    "claude analítica",
    "analítica cookieless ia",
  ],
};

const CITABLE =
  "Puedes conectar un agente de IA a Sealmetrics de tres formas: el servidor MCP alojado (una URL, OAuth 2.1 y 42 herramientas de solo lectura), la API REST con una clave de API o el servidor MCP local. El servidor alojado no puede escribir nada. Lo único que se escribe son reglas de canal, que una clave de API solo puede cambiar con un permiso que eliges tú, y borradores y configuración del sitio desde el servidor local.";

const faqs = [
  {
    q: "¿Qué es la analítica con IA?",
    a: "La analítica con IA consiste en preguntar por tus datos web y de ingresos en lenguaje natural a través de un asistente como Claude o ChatGPT, que lee tu analítica mediante un conector y devuelve la cifra o el diagnóstico. La respuesta solo es tan fiable como el dato que hay debajo: un asistente que lee datos modelados o incompletos da respuestas seguras que no puedes comprobar. Sealmetrics da a tu asistente datos medidos, no modelados, agregados y seudonimizados.",
  },
  {
    q: "¿Puedo conectar ChatGPT o Claude a mi analítica?",
    a: "Sí, de tres formas. El servidor MCP alojado en mcp.sealmetrics.com es una URL sin instalación y con 42 herramientas de solo lectura; funciona con Claude, ChatGPT, Cursor, Codex y cualquier cliente con MCP remoto. La API REST con una clave de API sirve para tu propio agente o script. El servidor MCP local se ejecuta en tu equipo y además permite que un asistente redacte borradores de reglas de canal. Los pasos están en esta página.",
  },
  {
    q: "¿En qué se diferencia de poner ChatGPT encima de GA4?",
    a: "En dos cosas, comparadas en igualdad de condiciones. Primero, el dato: GA4 puede rellenar huecos con datos modelados, mientras que Sealmetrics informa solo de datos medidos, agregados y seudonimizados. Segundo, la interfaz: un asistente sobre un almacén de datos en bruto tiene que adivinar qué campo es el revenue, mientras que el MCP de Sealmetrics expone herramientas con nombre, cada una con su definición publicada en la documentación. La atribución es a último clic, por sesión.",
  },
  {
    q: "¿La conexión es de solo lectura?",
    a: "El servidor MCP alojado es de solo lectura por diseño: no puede escribir nada. Una clave de API es de solo lectura salvo que le des uno de los dos permisos opcionales de reglas de canal: \"Borradores\" solo crea y edita borradores, y \"Publicar\" puede crear y cambiar reglas en vivo, que cambian cómo se agrupa el tráfico por canales en tus informes. El servidor MCP local puede redactar borradores de reglas de canal, nunca publicarlas, y sus herramientas de configuración pueden registrar un sitio e instalar el tracker. Si no quieres ninguna escritura, usa el servidor alojado o una clave solo con permisos de lectura.",
  },
  {
    q: "¿Sealmetrics mide agentes de IA?",
    a: "Sealmetrics está hecha para los agentes que trabajan para ti. Les da el dato: visitas medidas, no modeladas, e ingresos que pueden cotejar con tus pedidos. Los bots tradicionales se filtran antes de llegar a tus informes.",
  },
];

const connectWays = [
  {
    way: "Servidor MCP alojado",
    who: "Claude, ChatGPT, Cursor, Codex y cualquier cliente con MCP remoto.",
    need: "Una cuenta y una URL: https://mcp.sealmetrics.com/mcp. El cliente muestra un paso de conexión OAuth 2.1 y tú apruebas los sitios.",
    scope: "42 herramientas de solo lectura. El servidor alojado no puede escribir nada.",
  },
  {
    way: "API REST con clave de API",
    who: "Tu propio agente o script, sobre cuentas que controlas.",
    need: "Una clave de API enviada en la cabecera X-API-Key.",
    scope: "Solo lectura salvo dos permisos opcionales de reglas de canal. Una clave puede cubrir varios sitios con account_ids.",
  },
  {
    way: "Servidor MCP local (npx)",
    who: "Editar reglas de canal con un asistente, instalar el tracker, fijar una versión.",
    need: "Node.js 18 o posterior y una clave de API, una clave por proceso.",
    scope: "52 herramientas de lectura, 4 de escritura de reglas de canal (solo borradores) y 8 de configuración.",
  },
];

const comparisonRows: Array<{ feature: string; generic: string; native: string }> = [
  { feature: "Base de datos", generic: "Lo que contenga la fuente; GA4 puede incluir datos modelados", native: "Medidos, no modelados; agregados y seudonimizados" },
  { feature: "Cómo lo lee la IA", generic: "SQL en bruto sobre tablas que no conoce", native: "Herramientas con nombre a través de MCP" },
  { feature: "Qué significa una cifra", generic: "El modelo adivina qué campo es el revenue", native: "Una definición por herramienta, publicada en la documentación" },
  { feature: "Acceso de escritura", generic: "Lo que permitan las credenciales", native: "Servidor alojado: ninguno. Clave de API: reglas de canal, solo con el permiso que le des. Servidor local: borradores de reglas de canal y configuración del sitio" },
  { feature: "Atribución", generic: "La que codifique el esquema", native: "Último clic, por sesión" },
  { feature: "Primeros pasos", generic: "Montar pipelines y paneles", native: "Conectar el MCP y preguntar con palabras" },
];

const useCases = [
  {
    role: "CMO",
    headline: "Pregunta por qué se movió el revenue por canal",
    body: "«¿Por qué las ventas fueron flojas esta semana?» se puede responder con datos medidos: tráfico o conversión, qué canal, qué landing. No con una estimación modelada.",
  },
  {
    role: "eCommerce Manager",
    headline: "Revenue por SKU, en lenguaje natural",
    body: "Profundiza en el revenue por categoría, variante y campaña preguntando, no montando un informe.",
  },
  {
    role: "CTO / DPO",
    headline: "Una conexión que puedes acotar",
    body: "Un servidor alojado de solo lectura, acceso que apruebas sitio a sitio con OAuth 2.1, datos agregados y seudonimizados alojados en la UE, y un DPA. Seudonimizados, no anónimos.",
  },
  {
    role: "AI builder",
    headline: "Da datos medidos a tu propio agente",
    body: "Conecta el MCP de Sealmetrics a Claude, ChatGPT, Cursor o Codex, o llama a la API REST desde tu propio agente, y deja que responda preguntas de revenue directamente.",
  },
];

const notRight = [
  "Reconstruir el recorrido de un usuario concreto. Sealmetrics informa de datos agregados y seudonimizados y no reconstruye el recorrido de un usuario individual entre visitas.",
  "Atribución multi-touch. Sealmetrics atribuye a último clic, a la fuente de tráfico de la sesión en la que se dispara la conversión.",
  "Acceso de escritura completo para un agente. El servidor alojado no puede escribir nada. Lo único que se escribe son reglas de canal, con un permiso de la clave de API que eliges tú o como borradores desde el servidor local, y la configuración del sitio desde el servidor local.",
  "Un modelo que funcione por ti. Tú traes el agente (Claude, ChatGPT o el tuyo); Sealmetrics le da datos medidos.",
];

const linkClass = "text-brand no-underline border-b border-warm-200 hover:border-brand";
const h2Style = { fontSize: "var(--text-h1)" } as const;
const h2Class = "font-semibold leading-[1.1] tracking-[-0.03em] text-ink";

export default function AiAnalyticsEsPage() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Analítica con IA" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Analítica con IA", url: "/es/ai-analytics" }])} />
      <JsonLd data={faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })), "/es/ai-analytics")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: "https://sealmetrics.com/es/ai-analytics/",
          inLanguage: "es",
          dateModified: MODIFIED,
        }}
      />
      <JsonLd
        data={howToSchema({
          name: "Conecta un agente de IA a tu analítica con el servidor MCP de Sealmetrics",
          description:
            "Conecta un asistente de IA a datos de analítica medidos mediante Model Context Protocol: crea una cuenta gratuita, añade el endpoint remoto, comprueba la conexión y pregunta por los ingresos.",
          url: "/es/ai-analytics",
          supply: ["Una cuenta gratuita de Sealmetrics", "Un asistente de IA compatible con MCP"],
          steps: mcpSetupStepsEs.map((step) => ({ name: step.name, text: step.text })),
        })}
      />

      {/* HERO */}
      <section className="bg-paper-white border-b border-warm-100">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-20 pb-20 md:pt-28 pb-20">
          <div className="max-w-mid">
            <h1
              className="font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "var(--text-close)" }}
            >
              Conecta tu agente a tu analítica.{" "}
              <em className="not-italic font-medium text-acid-ink">Datos medidos, tres formas de entrar.</em>
            </h1>
            <p className="mt-8 text-lede leading-[1.6] text-ink-soft max-w-[68ch]">
              Con una URL conectas Claude, ChatGPT o tu propio agente, y empieza a responder tus preguntas de ingresos
              en lenguaje natural. Lee datos medidos, no modelados: visitantes contados acepten o no las cookies,
              informes que se actualizan en minutos y cifras que puede cotejar con tus propios pedidos.{" "}
              <Link href="/es/cuando-hace-falta-consentimiento/" className={linkClass}>
                Cuándo se aplica el consentimiento
              </Link>
              . Qué significa &laquo;verificada&raquo;, y los seis pilares que hay detrás, están en{" "}
              <Link href="/es/analitica-verificada" className={linkClass}>
                analítica verificada
              </Link>{" "}
              y en la{" "}
              <Link href="/es/agentes-ia" className={linkClass}>
                visión general de la categoría
              </Link>
              .
            </p>
            <div data-md="skip" className="mt-10 flex flex-col sm:flex-row gap-3 flex-wrap">
              <Link
                href="https://my.sealmetrics.com/register"
                className="inline-flex items-center justify-center bg-acid text-black px-8 py-4 rounded-pill shadow-acid text-small font-semibold no-underline hover:brightness-110"
              >
                Abrir mi cuenta gratis →
              </Link>
              <Link
                href="/es/demo"
                className="inline-flex items-center justify-center border border-warm-200 text-ink px-8 py-4 rounded-md text-small font-semibold no-underline hover:bg-paper"
              >
                Reserva una demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TldrBlock
        label="En breve"
        answer={CITABLE}
        bullets={[
          <>Servidor MCP alojado: una URL, sin instalar, 42 herramientas de solo lectura.</>,
          <>API REST: una clave de API en la cabecera X-API-Key, una clave para varios sitios.</>,
          <>Servidor MCP local: la única conexión MCP que puede redactar borradores de reglas de canal o registrar un sitio desde el chat.</>,
        ]}
      />

      <LogosStripEs />

      {/* CONNECT */}
      <section id="connect" className="border-t border-warm-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-12">
            <span className="eyebrow mb-5 block">Conéctalo</span>
            <h2 className={h2Class} style={h2Style}>
              ¿Cómo conectas tu agente?
            </h2>
            <p className="mt-6 text-body leading-[1.65] text-ink-soft">
              Lo habitual es empezar con el servidor MCP alojado. Estos son sus pasos; la clave de API y el servidor local
              están en la tabla de abajo. El dato que hay detrás de las tres vías es{" "}
              <Link href="/es/agentes-ia/datos-medidos" className={linkClass}>
                medido, no modelado
              </Link>
              , recogido{" "}
              <Link href="/es/cookieless-analytics/" className={linkClass}>
                sin cookies y sin guardar nada en el navegador
              </Link>
              ; el identificador de sesión se renueva con clave nueva cada día.
            </p>
            <p className="mt-4 text-body leading-[1.65] text-ink-soft">
              Los resultados de las consultas llegan al asistente que eliges y su proveedor los trata bajo sus propias
              condiciones. Revisa dónde trata los datos y sus condiciones de uso antes de conectarlo.
            </p>
          </div>
          <div className="max-w-mid">
            <HowToSteps steps={mcpSetupStepsEs} />
          </div>
        </div>
      </section>

      {/* THREE WAYS */}
      <section className="border-t border-warm-100 bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Tres formas de entrar</span>
            <h2 className={h2Class} style={h2Style}>
              ¿Qué vía te conviene?
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-warm-100 bg-white">
            <table className="w-full text-left min-w-[760px]">
              <thead className="bg-paper border-b border-warm-100">
                <tr>
                  {["Vía", "Para quién", "Qué necesitas", "Alcance"].map((h) => (
                    <th key={h} className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-ink-soft">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {connectWays.map((row, i) => (
                  <tr key={row.way} className={i !== connectWays.length - 1 ? "border-b border-warm-100" : ""}>
                    <td className="px-6 py-4 text-small text-ink font-semibold align-top">{row.way}</td>
                    <td className="px-6 py-4 text-small text-ink-soft align-top">{row.who}</td>
                    <td className="px-6 py-4 text-small text-ink-soft align-top">{row.need}</td>
                    <td className="px-6 py-4 text-small text-ink-soft align-top">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-small leading-[1.6] text-ink-soft max-w-text">
            Comprobado con la documentación el 10 de diciembre de 2026. La configuración cliente por cliente está en la{" "}
            <a href="/docs/integrations/mcp-server/" className={linkClass}>
              referencia del servidor MCP
            </a>
            ; la autorización, en{" "}
            <Link href="/docs/api/oauth/" className={linkClass}>
              OAuth 2.1
            </Link>{" "}
            y las claves, en{" "}
            <Link href="/docs/api/api-tokens/" className={linkClass}>
              tokens de API
            </Link>
            . Para tu propio agente, mira la página{" "}
            <Link href="/docs/api/for-agents/" className={linkClass}>
              para agentes de IA
            </Link>
            . Las preguntas listas para pegar están en la{" "}
            <Link href="/es/ai-analytics/prompts" className={linkClass}>
              biblioteca de prompts MCP
            </Link>
            .
          </p>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="border-t border-warm-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Cara a cara</span>
            <h2 className={h2Class} style={h2Style}>
              IA genérica sobre un almacén de datos frente a analítica nativa para IA.
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-warm-100 bg-white">
            <table className="w-full text-left min-w-[640px]">
              <thead className="bg-paper border-b border-warm-100">
                <tr>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-ink-soft">Propiedad</th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-ink-soft">
                    LLM + almacén de datos en bruto
                  </th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-brand">Sealmetrics</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={i !== comparisonRows.length - 1 ? "border-b border-warm-100" : ""}>
                    <td className="px-6 py-4 text-small text-ink font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-small text-ink-soft">{row.generic}</td>
                    <td className="px-6 py-4 text-small text-ink font-semibold">{row.native}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="border-t border-warm-100 bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Para quién es</span>
            <h2 className={h2Class} style={h2Style}>
              Una conexión, todos los roles.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((u) => (
              <div key={u.role} className="rounded-2xl border border-warm-100 bg-white p-8">
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {u.role}
                </span>
                <h3 className="mt-3 text-h3 font-semibold text-ink leading-[1.25]">{u.headline}</h3>
                <p className="mt-3 text-small leading-[1.6] text-ink-soft">{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOT THE RIGHT TOOL */}
      <section className="border-t border-warm-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <h2 className={h2Class} style={h2Style}>
            ¿Cuándo Sealmetrics no es la herramienta adecuada?
          </h2>
          <p className="mt-6 text-body leading-[1.65] text-ink-soft">
            Elige otra cosa si necesitas alguna de estas:
          </p>
          <ul className="mt-6 space-y-3">
            {notRight.map((line) => (
              <li key={line} className="flex gap-3 text-small leading-[1.55] text-ink-soft">
                <span className="text-brand font-bold mt-0.5" aria-hidden>
                  →
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-small leading-[1.6] text-ink-soft">
            Relacionado:{" "}
            <Link href="/es/agentes-ia/datos-en-tiempo-real" className={linkClass}>
              datos en tiempo real
            </Link>
            ,{" "}
            <Link href="/es/agentes-ia/datos-sin-ambiguedad" className={linkClass}>
              datos que se explican solos
            </Link>{" "}
            y la entrada del glosario sobre{" "}
            <Link href="/es/glossary/mcp" className={linkClass}>
              MCP
            </Link>
            .
          </p>
          <p className="mt-6 text-small leading-[1.6] text-ink-soft">
            <strong>Qué significa &laquo;verificada&raquo; aquí.</strong> {CAVEAT.es}
          </p>
          <p className="mt-3 text-small leading-[1.6] text-ink-soft">{OWNER.es}</p>
        </div>
      </section>

      <FaqAccordionV3
        locale="es"
        items={faqs}
        titleEs={
          <>
            Las <em>preguntas</em> que se hacen los equipos al conectar un agente.
          </>
        }
        ledeEs="Respuestas honestas sobre analítica con IA, MCP y qué puede leer y escribir cada conexión."
      />

      <FinalCtaSharedV3
        locale="es"
        titleEn={
          <>
            Give your agent measured data.{" "}
            <em className="not-italic font-medium text-acid">Then check what it tells you.</em>
          </>
        }
        titleEs={
          <>
            Dale a tu agente datos medidos.{" "}
            <em className="not-italic font-medium text-acid">Y comprueba lo que te diga.</em>
          </>
        }
        ledeEn="Open a free account (1 million human events in total, no card) and connect your assistant, or book a demo and ask a question about your own traffic."
        ledeEs="Abre una cuenta gratis (1 millón de eventos humanos en total, sin tarjeta) y conecta tu asistente, o reserva una demo y pregunta sobre tu propio tráfico."
        primaryHref="https://my.sealmetrics.com/register"
        primaryTextEn="Open my free account →"
        primaryTextEs="Abrir mi cuenta gratis →"
        secondaryHref="/es/demo"
        secondaryTextEn="Book a demo"
        secondaryTextEs="Reserva una demo"
      />
    </V5Page>
  );
}
