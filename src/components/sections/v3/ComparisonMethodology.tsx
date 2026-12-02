import type { ReactNode } from "react";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/v5";

const COPY = {
  en: {
    eyebrow: "How we compared",
    title: "Methodology + sources",
    items: [
      {
        h: "Sources",
        b: (competitor: string) => (
          <>
            Public vendor documentation for {competitor} (pricing, feature lists, EU
            data residency statements). G2 and Capterra reviews referenced where they
            illuminate workflow differences. Sealmetrics data points come from our own
            architecture and from named customer audits (
            <Link
              href="/case-studies/palladium-hotel-group"
              className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink"
            >
              Palladium Hotel Group
            </Link>
            ,{" "}
            <Link
              href="/case-studies/dreamplace-hotels"
              className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink"
            >
              Dreamplace Hotels
            </Link>
            ).
          </>
        ),
      },

      {
        h: "EU–US transfers (checked November 2026)",
        b: (competitor: string) => {
          const sources: Record<string, ReactNode> = {
            "Google Analytics": (
              <>
                Google states that information may be processed on servers outside the visitor&rsquo;s country and that it relies on Standard Contractual Clauses and the EU-US Data Privacy Framework (
                <a href="https://policies.google.com/privacy/frameworks" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  policies.google.com/privacy/frameworks
                </a>
                , page dated 23 August 2025, checked November 2026).
              </>
            ),
            GA360: (
              <>
                Same Google transfer frameworks as Google Analytics (
                <a href="https://policies.google.com/privacy/frameworks" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  policies.google.com/privacy/frameworks
                </a>
                , checked November 2026).
              </>
            ),
            "Adobe Analytics": (
              <>
                Adobe documents transfers of business-customer personal information to Adobe Inc. in the US under SCCs and adequacy decisions, and its EU-US DPF certification (
                <a href="https://www.adobe.com/privacy/eudatatransfers.html" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  adobe.com/privacy/eudatatransfers.html
                </a>
                , updated 17 November 2025, checked November 2026).
              </>
            ),
            Matomo: (
              <>
                Matomo states that Matomo Cloud data is stored in Frankfurt, with backups in Dublin (
                <a href="https://matomo.org/faq/new-to-piwik/data-sovereignty-where-your-analytics-data-is-stored/" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  matomo.org data-sovereignty FAQ
                </a>
                , checked November 2026).
              </>
            ),
            "Piwik PRO": (
              <>
                Piwik PRO documents customer-chosen cloud locations including Germany, the Netherlands, Sweden and the US (
                <a href="https://piwik.pro/privacy-security/" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  piwik.pro/privacy-security
                </a>
                , checked November 2026).
              </>
            ),
          };
          return (
            sources[competitor] ?? (
              <>
                Transfer and residency claims about {competitor} are taken from that vendor&rsquo;s public documentation, with the check date shown in the table cell.
              </>
            )
          );
        },
      },

      {
        h: "Pricing as of",
        b: (_c: string, dateModified: string) => (
          <>
            Pricing data is current as of <time dateTime={dateModified}>{dateModified}</time>.
            Vendor pricing changes; we review quarterly and re-anchor on every major
            competitor release. Sealmetrics pricing comes from{" "}
            <Link href="/pricing" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink">
              /pricing
            </Link>{" "}
            (single source of truth).
          </>
        ),
      },
      {
        h: "Disclosure",
        b: () => (
          <>
            Sealmetrics is our product. We built this comparison to be useful even if
            you don&rsquo;t choose us — every competitor mention is verifiable against
            its public documentation. If you find a fact that&rsquo;s wrong or has
            changed, write to us and we&rsquo;ll correct it within 48 hours.
          </>
        ),
      },
      {
        h: "Update cadence",
        b: () => (
          <>
            Reviewed quarterly. Flagged for immediate update when a competitor ships a
            major change (pricing, EU hosting, attribution model). The page
            &ldquo;updated&rdquo; date below the H1 reflects the most recent edit.
          </>
        ),
      },
    ],
  },
  es: {
    eyebrow: "Cómo comparamos",
    title: "Metodología + fuentes",
    items: [
      {
        h: "Fuentes",
        b: (competitor: string) => (
          <>
            Documentación pública de {competitor} (precio, features, residencia de
            datos UE). Reviews de G2 y Capterra referenciadas cuando aclaran
            diferencias de workflow. Los datos de Sealmetrics proceden de nuestra
            arquitectura y de auditorías con clientes nombrados (
            <Link
              href="/es/case-studies/palladium-hotel-group"
              className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink"
            >
              Palladium Hotel Group
            </Link>
            ,{" "}
            <Link
              href="/es/case-studies/dreamplace-hotels"
              className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink"
            >
              Dreamplace Hotels
            </Link>
            ).
          </>
        ),
      },

      {
        h: "Transferencias UE–EE. UU. (revisado en noviembre de 2026)",
        b: (competitor: string) => {
          const sources: Record<string, ReactNode> = {
            "Google Analytics": (
              <>
                Google indica que la información puede tratarse en servidores fuera del país del visitante y que se acoge a las cláusulas contractuales tipo y al EU-US Data Privacy Framework (
                <a href="https://policies.google.com/privacy/frameworks" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  policies.google.com/privacy/frameworks
                </a>
                , página del 23 de agosto de 2025, revisada en noviembre de 2026).
              </>
            ),
            GA360: (
              <>
                Los mismos marcos de transferencia de Google que en Google Analytics (
                <a href="https://policies.google.com/privacy/frameworks" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  policies.google.com/privacy/frameworks
                </a>
                , revisado en noviembre de 2026).
              </>
            ),
            "Adobe Analytics": (
              <>
                Adobe documenta transferencias de datos de clientes de negocio a Adobe Inc. en EE. UU. bajo CCT y decisiones de adecuación, y su certificación EU-US DPF (
                <a href="https://www.adobe.com/privacy/eudatatransfers.html" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  adobe.com/privacy/eudatatransfers.html
                </a>
                , actualizado el 17 de noviembre de 2025, revisado en noviembre de 2026).
              </>
            ),
            Matomo: (
              <>
                Matomo indica que los datos de Matomo Cloud se almacenan en Fráncfort, con copias en Dublín (
                <a href="https://matomo.org/faq/new-to-piwik/data-sovereignty-where-your-analytics-data-is-stored/" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  FAQ de soberanía de datos de Matomo
                </a>
                , revisado en noviembre de 2026).
              </>
            ),
            "Piwik PRO": (
              <>
                Piwik PRO documenta ubicaciones de cloud a elección del cliente, incluidas Alemania, Países Bajos, Suecia y EE. UU. (
                <a href="https://piwik.pro/privacy-security/" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink" target="_blank" rel="noopener noreferrer">
                  piwik.pro/privacy-security
                </a>
                , revisado en noviembre de 2026).
              </>
            ),
          };
          return (
            sources[competitor] ?? (
              <>
                Las afirmaciones de transferencia y residencia sobre {competitor} salen de su documentación pública, con la fecha de revisión en la celda de la tabla.
              </>
            )
          );
        },
      },

      {
        h: "Precio a fecha",
        b: (_c: string, dateModified: string) => (
          <>
            Datos de precio actualizados a <time dateTime={dateModified}>{dateModified}</time>.
            El precio de los vendors cambia; revisamos trimestralmente y reanclamos
            ante cada release competitiva mayor. El precio de Sealmetrics viene de{" "}
            <Link href="/es/pricing" className="text-v5-ink no-underline border-b border-v5-line-light-2 pb-px hover:border-v5-ink">
              /es/pricing
            </Link>{" "}
            (fuente única de verdad).
          </>
        ),
      },
      {
        h: "Conflicto de interés",
        b: () => (
          <>
            Sealmetrics es nuestro producto. Hemos construido esta comparativa para
            que te sea útil incluso si no nos eliges — cada mención del competidor es
            verificable contra su documentación pública. Si encuentras un dato
            incorrecto o desactualizado, escríbenos y lo corregimos en 48 horas.
          </>
        ),
      },
      {
        h: "Cadencia de actualización",
        b: () => (
          <>
            Revisado trimestralmente. Actualización inmediata cuando un competidor
            cambia algo material (precio, hosting UE, modelo de atribución). La fecha
            &ldquo;actualizado&rdquo; bajo el H1 refleja la última edición.
          </>
        ),
      },
    ],
  },
} as const;

/**
 * Trust-signal block rendered at the bottom of every /vs/* and /alternatives/*
 * page. Discloses sources, pricing date, conflict of interest, and update cadence —
 * the four signals Google's QRG and AI engines weigh when assessing comparison
 * page credibility.
 */
export function ComparisonMethodology({
  locale = "en",
  competitor,
  dateModified,
}: {
  locale?: "en" | "es";
  competitor: string;
  dateModified: string;
}) {
  const t = COPY[locale];
  return (
    <Section ground="paper" className="border-t border-v5-line-light">
      <Container narrow>
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h2 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-v5-ink mb-8 leading-[1.15]">
          {t.title}
        </h2>
        <dl className="space-y-6">
          {t.items.map((item) => (
            <div key={item.h} className="grid sm:grid-cols-[180px_1fr] gap-3 sm:gap-8">
              <dt className="font-v5-mono text-[11px] uppercase tracking-[0.1em] text-v5-ink font-semibold pt-1">
                {item.h}
              </dt>
              <dd className="text-[15px] leading-[1.6] text-v5-ink m-0">
                {item.b(competitor, dateModified)}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
