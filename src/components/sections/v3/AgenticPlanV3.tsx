import { Container, Eyebrow, H2, Section } from "@/components/v5";

type Locale = "en" | "es";

const SETUP_COPY = {
  en: {
    eyebrow: "Agentic setup",
    title: "Set up by your AI assistant, in three steps.",
    lede:
      "The Agentic Package is provisioned entirely from your LLM. No dashboard signup, no sales call — your AI agent creates the account and wires the pixel for you.",
    steps: [
      {
        n: "01",
        title: "Add the Sealmetrics MCP",
        p: "Install the Sealmetrics MCP server in Claude Desktop, Codex or any MCP-capable agent.",
      },
      {
        n: "02",
        title: "Ask it to create your account",
        p: "Your agent provisions a Sealmetrics account and generates your tracking pixel — all through the MCP.",
      },
      {
        n: "03",
        title: "Paste the pixel, see real data",
        p: "Drop the pixel on your site (or let your agent do it). Your dashboard fills with 100% cookieless data within minutes.",
      },
    ],
    note: "Self-serve · docs only · no card · free up to 1M human events in total",
  },
  es: {
    eyebrow: "Setup agentic",
    title: "Configurado por tu asistente de IA, en tres pasos.",
    lede:
      "El Agentic Package se aprovisiona por completo desde tu LLM. Sin registro en el dashboard, sin llamada de ventas — tu agente de IA crea la cuenta y deja el píxel listo por ti.",
    steps: [
      {
        n: "01",
        title: "Añade el MCP de Sealmetrics",
        p: "Instala el servidor MCP de Sealmetrics en Claude Desktop, Codex o cualquier agente compatible con MCP.",
      },
      {
        n: "02",
        title: "Pídele que cree tu cuenta",
        p: "Tu agente aprovisiona una cuenta de Sealmetrics y genera tu píxel de tracking — todo a través del MCP.",
      },
      {
        n: "03",
        title: "Pega el píxel y ve datos reales",
        p: "Coloca el píxel en tu web (o deja que lo haga tu agente). Tu dashboard se llena de datos 100% sin cookies en minutos.",
      },
    ],
    note: "Self-serve · solo docs · sin tarjeta · gratis hasta 1M de eventos humanos en total",
  },
} as const;

// On-page "how to set it up" section that the Agentic CTA anchors to.
export function AgenticSetupSteps({ locale = "en" }: { locale?: Locale }) {
  const t = SETUP_COPY[locale];

  return (
    <Section ground="paper-white" className="border-t border-v5-line-light">
      <Container>
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-12">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <H2>{t.title}</H2>
          </div>
          <p className="text-[18px] leading-[1.55] text-v5-muted-light max-w-[54ch]">
            {t.lede}
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {t.steps.map((s) => (
            <article
              key={s.n}
              className="bg-v5-paper border border-v5-line-light rounded-v5-lg p-8"
            >
              <span className="font-v5-mono text-[12px] font-medium uppercase tracking-[0.06em] text-v5-acid-ink">
                {s.n}
              </span>
              <h3
                className="font-semibold text-v5-ink tracking-[-0.015em] leading-[1.25] mt-3 mb-3"
                style={{ fontSize: "clamp(18px, 1.9vw, 22px)" }}
              >
                {s.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-v5-muted-light">{s.p}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 font-v5-mono text-[12px] text-v5-muted-light uppercase tracking-[0.06em]">
          {t.note}
        </p>
      </Container>
    </Section>
  );
}
