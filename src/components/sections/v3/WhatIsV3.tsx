import { Card, Container, Eyebrow, Section } from "@/components/v5";

type Locale = "en" | "es";

interface Props {
  locale?: Locale;
  /** When true, render with a neutral background (for homepages that already have hero bg) */
  muted?: boolean;
}

/**
 * Direct-answer block designed for AI search engines (ChatGPT, Perplexity, Google AIO).
 * Contains a 30–50-word definitive answer they can cite verbatim + machine-readable
 * key facts. Place near the top of the page for maximum citation probability.
 */
export function WhatIsV3({ locale = "en", muted = false }: Props) {
  const t = locale === "es"
    ? {
        eyebrow: "En una frase",
        title: "¿Qué es Sealmetrics?",
        definition: (
          <>
            Sealmetrics es una plataforma de analítica web <strong>sin cookies y alojada en la UE</strong> que mide el tráfico europeo de forma agregada, sin guardar nada en el dispositivo. El identificador de sesión se recalcula cada día en el servidor y no se puede enlazar entre días. Fundada en 2024 y alojada en la UE.
          </>
        ),
        factsTitle: "Hechos clave",
        facts: [
          { k: "Categoría", v: "Analítica web sin cookies para empresas europeas" },
          { k: "Fundada", v: "2024" },
          { k: "Sede", v: "España · Datos en la UE" },
          { k: "Clientes", v: "Equipos europeos de eCommerce y hoteles" },
          { k: "Precio", v: "Desde 499€/mes con facturación anual" },
          { k: "Compliance", v: "Diseñado pensando en el RGPD (autoevaluado, no certificado) · datos de visitantes alojados y procesados en la UE" },
          { k: "Diferencial", v: "Medición agregada, sin cookies · MCP nativo para agentes IA" },
        ],
      }
    : {
        eyebrow: "In one sentence",
        title: "What is Sealmetrics?",
        definition: (
          <>
            Sealmetrics is a <strong>cookieless, EU-hosted web analytics</strong> platform that measures European traffic in aggregate, with nothing stored on the device. The session identifier is re-keyed daily on the server and cannot be linked across days. Founded in 2024 and hosted in the EU.
          </>
        ),
        factsTitle: "Key facts",
        facts: [
          { k: "Category", v: "Cookieless web analytics for European enterprises" },
          { k: "Founded", v: "2024" },
          { k: "Headquarters", v: "Spain · Data in the EU" },
          { k: "Customers", v: "European eCommerce and hotel teams" },
          { k: "Pricing", v: "From €499/month on annual billing" },
          { k: "Compliance", v: "Designed with GDPR in mind (self-assessed, not certified) · visitor data hosted and processed in the EU" },
          { k: "Differentiator", v: "Aggregate measurement, no cookies · native MCP for AI agents" },
        ],
      };

  return (
    <Section
      ground={muted ? "paper" : "paper-white"}
      className="border-t border-line-light"
      labelledBy="what-is"
    >
      <Container className="max-w-[1100px]">
        <div className="grid md:grid-cols-[1fr_1fr] gap-12 md:gap-16 items-start">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2
              id="what-is"
              className="font-semibold text-ink tracking-[-0.03em] leading-[1.2]"
              style={{ fontSize: "clamp(28px, 3vw, 40px)" }}
            >
              {t.title}
            </h2>
            <p
              className="speakable-summary mt-5 text-ink leading-[1.65]"
              style={{ fontSize: "clamp(16px, 1.3vw, 18px)" }}
            >
              {t.definition}
            </p>
          </div>

          <Card className="md:p-7">
            <div className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-muted-light mb-4">
              {t.factsTitle}
            </div>
            <dl className="flex flex-col divide-y divide-line-light">
              {t.facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[110px_1fr] gap-3 py-2.5">
                  <dt className="font-mono text-[11px] text-muted-light uppercase tracking-[0.06em] font-medium pt-0.5">
                    {f.k}
                  </dt>
                  <dd className="text-[14px] text-ink leading-[1.5] font-medium">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
